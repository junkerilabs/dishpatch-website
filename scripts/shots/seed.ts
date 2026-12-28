// Builds the sample restaurants on the run's own backend, the way real ones
// are built: an operator creates the restaurant and picks its look, the owner
// accepts an invitation and sets up the location, the menu and the home page.
import { randomBytes } from "node:crypto";
import { emailToken, Session } from "./api.ts";
import { photo } from "./photos.ts";
import type { Restaurant } from "./restaurants.ts";

export type Built = {
  restaurant: Restaurant;
  tenantId: string;
  locationId: string;
  /** The owner, signed in. */
  owner: Session;
  ownerPassword: string;
  /** Menu item ids by dish name. */
  dishes: Map<string, string>;
  /** Choice ids by "group/choice" name. */
  choices: Map<string, string>;
};

const password = () => `Shots-${randomBytes(15).toString("base64url")}`;

const ALL_WEEK = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
  // 00:00 to 00:00 is open around the clock, so a picture taken at any hour
  // shows an open restaurant.
].map((day) => ({ day, opensAt: "00:00:00", closesAt: "00:00:00" }));

// What `PUT /admin/locations/{id}` takes besides its settings. It replaces the
// whole record, so everything the location already has is sent back.
const LOCATION_FIELDS = [
  "name",
  "address",
  "phone",
  "email",
  "timeZone",
  "taxRate",
  "restaurantFee",
  "deliveryFee",
  "minOrderAmount",
  "pickupMinOrderAmount",
  "deliveryMinOrderAmount",
  "preparationMinutes",
  "pickupPreparationMinutes",
  "deliveryPreparationMinutes",
  "lastOrderBufferMinutes",
  "acceptsPickup",
  "acceptsDelivery",
  "acceptingOrders",
  "autoAcceptOrders",
  "cateringInquiries",
];

/** Signs in with a password, as the admin's sign-in page does. */
export async function signIn(tenant: string, email: string, secret: string) {
  const session = new Session(tenant);
  const login = await session.expect<{ accessToken: string }>(
    200,
    "POST",
    "/api/v1/auth/login",
    { email, password: secret },
  );
  session.withToken(login.body.accessToken);
  return session;
}

/** Sets the password from an invitation email and signs in. */
export async function acceptInvitation(tenant: string, email: string) {
  const secret = password();
  const token = await emailToken(email);
  await new Session(tenant).expect(204, "POST", "/api/v1/auth/password/reset", {
    token,
    password: secret,
  });
  return { session: await signIn(tenant, email, secret), password: secret };
}

export async function buildRestaurant(
  operator: Session,
  restaurant: Restaurant,
  settings: Record<string, unknown> = {},
): Promise<Built> {
  const { slug, name, owner, location, look } = restaurant;
  const tenant = await operator.expect<{ id: string }>(
    201,
    "POST",
    "/api/v1/platform/tenants",
    { slug, name },
  );
  const tenantPath = `/api/v1/platform/tenants/${tenant.body.id}`;
  await operator.expect(201, "POST", `${tenantPath}/members/invitations`, {
    email: owner.email,
    name: owner.name,
    role: "OWNER",
  });
  const made = await operator.expect<{ id: string }>(
    201,
    "POST",
    `${tenantPath}/locations`,
    location,
  );
  const locationId = made.body.id;
  await operator.change(
    `${tenantPath}/site-design`,
    "PUT",
    `${tenantPath}/site-design/look`,
    look,
  );

  const { session, password: ownerPassword } = await acceptInvitation(
    slug,
    owner.email,
  );
  const locationPath = `/api/v1/admin/locations/${locationId}`;
  await session.change(locationPath, "PUT", `${locationPath}/hours`, {
    windows: ALL_WEEK,
  });
  // The whole record is replaced, so what the location has is sent back.
  const now = await session.expect<Record<string, unknown>>(
    200,
    "GET",
    locationPath,
  );
  const current = now.body;
  const kept = current.settings as Record<string, unknown>;
  const sent: Record<string, unknown> = {};
  for (const field of LOCATION_FIELDS)
    if (current[field] !== undefined) sent[field] = current[field];
  await session.expect(
    200,
    "PUT",
    locationPath,
    {
      ...sent,
      socialLinks: kept.socialLinks,
      sendOrderEmails: kept.sendOrderEmails,
      scheduledOrders: { enabled: true, daysAhead: 7 },
      taxRate: "0.0800",
      preparationMinutes: 20,
      acceptsPickup: true,
      acceptingOrders: true,
      description: `${name} is a sample restaurant.`,
      paymentMethods: {
        online: true,
        cashOnPickup: true,
        cashOnDelivery: false,
      },
      tips: { enabled: true, percentages: [10, 15, 20] },
      ...settings,
    },
    { "If-Match": now.etag },
  );

  const choices = new Map<string, string>();
  const groups = new Map<string, string>();
  for (const group of restaurant.options ?? []) {
    const saved = await session.expect<{
      id: string;
      choices: { id: string; name: string }[];
    }>(201, "POST", "/api/v1/menu/modifier-groups", group);
    groups.set(group.name, saved.body.id);
    for (const choice of saved.body.choices)
      choices.set(`${group.name}/${choice.name}`, choice.id);
  }
  const dishes = new Map<string, string>();
  for (const { category, dishes: list } of restaurant.menu) {
    const savedCategory = await session.expect<{ id: string }>(
      201,
      "POST",
      "/api/v1/menu/categories",
      // No location: the menu every location shows, which the editor opens on.
      { name: category },
    );
    for (const dish of list) {
      const saved = await session.expect<{ id: string; version: number }>(
        201,
        "POST",
        "/api/v1/menu/items",
        {
          categoryId: savedCategory.body.id,
          name: dish.name,
          price: dish.price,
          description: dish.description,
          imageUrl: photo(dish.photo),
        },
      );
      dishes.set(dish.name, saved.body.id);
      if (dish.options?.length)
        await session.expect(
          200,
          "PUT",
          `/api/v1/menu/items/${saved.body.id}/modifier-groups`,
          { groupIds: dish.options.map((option) => groups.get(option)) },
          { "If-Match": saved.etag || `"${saved.body.version}"` },
        );
    }
  }
  return {
    restaurant,
    tenantId: tenant.body.id,
    locationId,
    owner: session,
    ownerPassword,
    dishes,
    choices,
  };
}

/** Saves the home page as a draft and publishes it, as the Website screen does. */
export async function publishHome(built: Built) {
  const { owner, restaurant, dishes } = built;
  const content = restaurant.home((name) => {
    const id = dishes.get(name);
    if (!id) throw new Error(`${restaurant.name} has no dish named ${name}`);
    return id;
  });
  const draft = await owner.change(
    "/api/v1/admin/site-design",
    "PUT",
    "/api/v1/admin/site-design/draft",
    content,
  );
  await owner.expect(
    200,
    "POST",
    "/api/v1/admin/site-design/publish",
    undefined,
    {
      "If-Match": draft.etag,
    },
  );
}
