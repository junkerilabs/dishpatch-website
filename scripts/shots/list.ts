// Every product picture the site shows. `npm run shots` takes each one from
// the running storefront or its admin; a test fails when the site uses a
// picture that is not here, or when one of these is missing from public/shots.

export type Shot = {
  /** The file's name in public/shots, before its width: "store-home". */
  name: string;
  /** The restaurant whose site or admin it shows. */
  site: "namche-kitchen" | "tony-and-dees" | "ash-and-oak" | "saigon-steam";
  /** The page, and whether the owner is signed in for it. */
  path: string;
  admin?: boolean;
  /** A phone's screen, drawn at twice the size so it stays sharp when small. */
  phone?: boolean;
  /** Dishes put in the order before the picture. */
  withOrder?: boolean;
  width: number;
  height: number;
};

const SITE = "namche-kitchen";
const PHONE = { phone: true, width: 390, height: 800 };

export const SHOTS: Shot[] = [
  { name: "store-home", site: SITE, path: "/", width: 1280, height: 820 },
  {
    name: "store-menu",
    site: SITE,
    path: "/menu",
    withOrder: true,
    width: 1280,
    height: 900,
  },
  { name: "phone-home", site: SITE, path: "/", ...PHONE },
  {
    name: "phone-checkout",
    site: SITE,
    path: "/checkout",
    withOrder: true,
    ...PHONE,
  },
  {
    name: "admin-dashboard",
    site: SITE,
    path: "/admin",
    admin: true,
    width: 1280,
    height: 800,
  },
  {
    name: "admin-orders",
    site: SITE,
    path: "/admin/orders",
    admin: true,
    width: 1280,
    height: 830,
  },
  {
    name: "admin-menu",
    site: SITE,
    path: "/admin/menu",
    admin: true,
    width: 1280,
    height: 860,
  },
  {
    name: "admin-reports",
    site: SITE,
    path: "/admin/reports",
    admin: true,
    width: 1280,
    height: 900,
  },
  {
    name: "admin-payments",
    site: SITE,
    path: "/admin/payments",
    admin: true,
    width: 1280,
    height: 900,
  },
  {
    name: "admin-promos",
    site: SITE,
    path: "/admin/promos",
    admin: true,
    width: 1280,
    height: 860,
  },
  {
    name: "sample-corner",
    site: "tony-and-dees",
    path: "/",
    width: 1280,
    height: 800,
  },
  {
    name: "sample-smoke",
    site: "ash-and-oak",
    path: "/",
    width: 1280,
    height: 800,
  },
  {
    name: "sample-saigon",
    site: "saigon-steam",
    path: "/",
    width: 1280,
    height: 800,
  },
];

/** The widths each picture is saved in (src/lib/image-loader.ts). */
export const WIDTHS = [360, 720, 1080, 1280];

/** The files one picture makes in public/shots. */
export const filesOf = (name: string) =>
  WIDTHS.map((width) => `${name}-${width}.webp`);
