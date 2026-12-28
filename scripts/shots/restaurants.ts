// The made-up restaurants in the pictures. None of them exists: the names,
// people, addresses and menus are invented, the phone numbers are in the
// range kept for fiction (555-0100 to 555-0199), and every email address ends
// in .example, which no one can own.
import { type PhotoName, photo } from "./photos.ts";

export type Dish = {
  name: string;
  price: string;
  photo: PhotoName;
  description: string;
  /** Names of option groups from the restaurant's `options`. */
  options?: string[];
};

export type Restaurant = {
  slug: string;
  name: string;
  owner: { name: string; email: string };
  location: {
    slug: string;
    name: string;
    address: {
      line1: string;
      city: string;
      region: string;
      postalCode: string;
      countryCode: string;
    };
    phone: string;
    timeZone: string;
    currency: string;
    orderPrefix: string;
  };
  /** Picked by the operator, as for a real restaurant. */
  look: { theme: string; header: string; top: string; footer: string };
  options?: {
    name: string;
    minChoices: number;
    maxChoices: number;
    choices: { name: string; priceDelta?: string }[];
  }[];
  menu: { category: string; dishes: Dish[] }[];
  /** The home page, given the ids of the dishes by name. */
  home: (dish: (name: string) => string) => object;
};

export const NAMCHE: Restaurant = {
  slug: "namche-kitchen",
  name: "Namche Kitchen",
  owner: { name: "Pema Lhamo", email: "pema@namche-kitchen.example" },
  location: {
    slug: "downtown",
    name: "Downtown",
    address: {
      line1: "214 Alder Street",
      city: "Springfield",
      region: "IL",
      postalCode: "62701",
      countryCode: "US",
    },
    phone: "+12175550114",
    timeZone: "America/Chicago",
    currency: "USD",
    orderPrefix: "NK-",
  },
  look: {
    theme: "HIMAL",
    header: "FLOATING",
    top: "STILL_PHOTO",
    footer: "COLUMNS",
  },
  options: [
    {
      name: "Spice level",
      minChoices: 1,
      maxChoices: 1,
      choices: [{ name: "Mild" }, { name: "Medium" }, { name: "Hot" }],
    },
    {
      name: "Add to your plate",
      minChoices: 0,
      maxChoices: 3,
      choices: [
        { name: "Extra achar", priceDelta: "1.00" },
        { name: "Extra rice", priceDelta: "2.00" },
        { name: "Fried egg", priceDelta: "1.50" },
      ],
    },
  ],
  menu: [
    {
      category: "Momo and plates",
      dishes: [
        {
          name: "Momo and spring roll platter",
          price: "13.50",
          photo: "momoPlatter",
          description:
            "Fried momo and crisp vegetable rolls with tomato achar for dipping.",
          options: ["Spice level"],
        },
        {
          name: "Chicken sekuwa",
          price: "11.50",
          photo: "sekuwa",
          description:
            "Chargrilled chicken skewers with peppers, timur and lemon.",
          options: ["Spice level"],
        },
        {
          name: "Dal bhat",
          price: "14.00",
          photo: "dalBhat",
          description:
            "Steamed rice with lentil and vegetable curry, the meal Nepal runs on.",
          options: ["Spice level", "Add to your plate"],
        },
        {
          name: "Sekuwa mixed grill",
          price: "18.00",
          photo: "mixedGrill",
          description:
            "Lamb and vegetable skewers straight off the charcoal, to share.",
          options: ["Spice level"],
        },
      ],
    },
    {
      category: "Noodles",
      dishes: [
        {
          name: "Chicken chow mein",
          price: "12.50",
          photo: "chowMein",
          description:
            "Wok-fried noodles with chicken, spring onion and a soft chilli heat.",
          options: ["Spice level", "Add to your plate"],
        },
        {
          name: "Vegetable thukpa",
          price: "11.00",
          photo: "noodleBowls",
          description:
            "Noodles and greens in a warming broth, with herbs on top.",
          options: ["Spice level"],
        },
      ],
    },
    {
      category: "Drinks",
      dishes: [
        {
          name: "Fresh lemon soda",
          price: "3.50",
          photo: "lemonSoda",
          description: "Lemon squeezed to order, sweet or salted.",
        },
        {
          name: "Himalayan tea",
          price: "3.00",
          photo: "teaKettle",
          description: "A small pot of black tea, poured at the counter.",
        },
      ],
    },
  ],
  home: (dish) => ({
    top: {
      heading: "Dal bhat, momo and sekuwa, cooked fresh every day",
      text: "Nepali home cooking on Alder Street. Order ahead and pick up in 20 minutes.",
      imageUrls: [photo("dalBhat")],
    },
    sections: [
      {
        type: "FEATURED_DISHES",
        enabled: true,
        heading: "What people order most",
        items: [
          { menuItemId: dish("Dal bhat") },
          { menuItemId: dish("Momo and spring roll platter") },
          { menuItemId: dish("Chicken sekuwa") },
          { menuItemId: dish("Chicken chow mein") },
        ],
      },
      {
        type: "MOVING_STRIP",
        enabled: true,
        items: [
          { title: "Cooked to order" },
          { title: "Pickup in 20 minutes" },
          { title: "Points on every order" },
        ],
      },
      {
        type: "STORY",
        enabled: true,
        heading: "A kitchen named after a mountain town",
        text: "Namche Kitchen is a sample restaurant. Its menu is the kind a family from the Khumbu might cook: rice and lentils every day, momo on the weekend, tea all the time.",
        imageUrl: photo("teaTable"),
      },
      { type: "REWARDS", enabled: true },
      {
        type: "QUESTIONS",
        enabled: true,
        heading: "Good to know",
        items: [
          {
            title: "How spicy is the food?",
            text: "Mild unless you ask. Pick medium or hot when you order.",
          },
          {
            title: "Can I order ahead?",
            text: "Yes. Choose a pickup time up to a week ahead at checkout.",
          },
        ],
      },
      { type: "LOCATIONS", enabled: true, heading: "Find us" },
    ],
  }),
};

/** The three sample sites in "We build the website", one look each. */
export const SAMPLE_SITES: Restaurant[] = [
  {
    slug: "tony-and-dees",
    name: "Tony & Dee’s",
    owner: { name: "Dee Marlow", email: "dee@tony-and-dees.example" },
    location: {
      slug: "main",
      name: "Tony & Dee’s",
      address: {
        line1: "58 Corner Row",
        city: "Philadelphia",
        region: "PA",
        postalCode: "19103",
        countryCode: "US",
      },
      phone: "+12155550153",
      timeZone: "America/New_York",
      currency: "USD",
      orderPrefix: "TD-",
    },
    look: {
      theme: "CORNER",
      header: "INFO_STRIP",
      top: "STILL_PHOTO",
      footer: "COLUMNS",
    },
    menu: [
      {
        category: "Pizza",
        dishes: [
          {
            name: "Rocket and tomato pizza",
            price: "16.00",
            photo: "rocketPizza",
            description:
              "Thin crust, tomato, mozzarella and a handful of rocket.",
          },
          {
            name: "Corner special pizza",
            price: "17.50",
            photo: "cornPizza",
            description: "Tomato, sweetcorn, olives and plenty of cheese.",
          },
        ],
      },
      {
        category: "Burgers and sandwiches",
        dishes: [
          {
            name: "Bacon cheeseburger and fries",
            price: "14.50",
            photo: "baconBurger",
            description:
              "A quarter-pound patty, bacon, cheddar and steak fries.",
          },
          {
            name: "Fried chicken sandwich",
            price: "12.00",
            photo: "chickenSandwich",
            description: "Crisp chicken, slaw and pickles on a soft roll.",
          },
          {
            name: "Club sandwich",
            price: "11.50",
            photo: "clubSandwich",
            description: "Three layers, toasted, with sweet potato fries.",
          },
        ],
      },
    ],
    home: (dish) => ({
      top: {
        heading: "Pizza, burgers and sandwiches on the corner",
        text: "Made to order since the first oven went in. Pick up in 15 minutes.",
        imageUrls: [photo("cheeseburger")],
      },
      sections: [
        {
          type: "FEATURED_DISHES",
          enabled: true,
          heading: "Corner classics",
          items: [
            { menuItemId: dish("Rocket and tomato pizza") },
            { menuItemId: dish("Bacon cheeseburger and fries") },
            { menuItemId: dish("Fried chicken sandwich") },
            { menuItemId: dish("Club sandwich") },
          ],
        },
        {
          type: "STORY",
          enabled: true,
          heading: "Two names over one door",
          text: "Tony & Dee’s is a sample restaurant: a corner shop with a pizza oven, a flat-top and a queue at lunch.",
          imageUrl: photo("fries"),
        },
        { type: "LOCATIONS", enabled: true, heading: "On the corner" },
      ],
    }),
  },
  {
    slug: "ash-and-oak",
    name: "Ash & Oak",
    owner: { name: "Ruth Calder", email: "ruth@ash-and-oak.example" },
    location: {
      slug: "main",
      name: "Ash & Oak",
      address: {
        line1: "1200 Crossroads Lane",
        city: "Kansas City",
        region: "MO",
        postalCode: "64105",
        countryCode: "US",
      },
      phone: "+18165550156",
      timeZone: "America/Chicago",
      currency: "USD",
      orderPrefix: "AO-",
    },
    look: {
      theme: "SMOKE",
      header: "FLOATING",
      top: "STILL_PHOTO",
      footer: "BIG_NAME",
    },
    menu: [
      {
        category: "From the pit",
        dishes: [
          {
            name: "Smoked ribs",
            price: "22.00",
            photo: "ribs",
            description: "A full rack with our dry rub, smoked over oak.",
          },
          {
            name: "Pit chicken",
            price: "15.00",
            photo: "grilledChicken",
            description: "Smoked, glazed and finished over the coals.",
          },
          {
            name: "Smoked sausage",
            price: "12.00",
            photo: "sausages",
            description: "Pork and beef links with pickles and bread.",
          },
          {
            name: "Grill skewers",
            price: "13.00",
            photo: "skewers",
            description: "Beef, peppers and courgette, charred at the edges.",
          },
        ],
      },
    ],
    home: (dish) => ({
      top: {
        heading: "Low and slow",
        text: "Ribs, chicken and sausage smoked over oak. When it’s gone, it’s gone.",
        imageUrls: [photo("charcoalGrill")],
      },
      sections: [
        {
          type: "FEATURED_DISHES",
          enabled: true,
          heading: "From the pit",
          items: [
            { menuItemId: dish("Smoked ribs") },
            { menuItemId: dish("Pit chicken") },
            { menuItemId: dish("Smoked sausage") },
            { menuItemId: dish("Grill skewers") },
          ],
        },
        {
          type: "STORY",
          enabled: true,
          heading: "The fire is lit at midnight",
          text: "Ash & Oak is a sample restaurant: a smokehouse that sells out most days by three.",
          imageUrl: photo("spitRoast"),
        },
        { type: "LOCATIONS", enabled: true, heading: "Follow the smoke" },
      ],
    }),
  },
  {
    slug: "saigon-steam",
    name: "Saigon Steam",
    owner: { name: "Linh Tran", email: "linh@saigon-steam.example" },
    location: {
      slug: "main",
      name: "Saigon Steam",
      address: {
        line1: "77 Midtown Arcade",
        city: "Houston",
        region: "TX",
        postalCode: "77002",
        countryCode: "US",
      },
      phone: "+17135550157",
      timeZone: "America/Chicago",
      currency: "USD",
      orderPrefix: "SS-",
    },
    look: {
      theme: "SAIGON",
      header: "CLASSIC",
      top: "STILL_PHOTO",
      footer: "SIMPLE",
    },
    menu: [
      {
        category: "Noodle bar",
        dishes: [
          {
            name: "Vegetable pho",
            price: "13.00",
            photo: "pho",
            description: "Star anise broth, rice noodles, squash and greens.",
          },
          {
            name: "Herb rice rolls",
            price: "7.00",
            photo: "riceRolls",
            description: "Sticky rice rolled with herbs, with soy for dipping.",
          },
          {
            name: "Lemongrass pork",
            price: "14.00",
            photo: "grilledPork",
            description: "Grilled with lemongrass and lime, served with rice.",
          },
          {
            name: "Chicken and broccoli rice",
            price: "13.50",
            photo: "chickenRice",
            description: "Caramelised chicken, broccoli and rice from the pan.",
          },
        ],
      },
    ],
    home: (dish) => ({
      top: {
        heading: "Noodles, broth and steam",
        text: "A noodle bar with the pot on since dawn. Order ahead and skip the queue.",
        imageUrls: [photo("pho")],
      },
      sections: [
        {
          type: "FEATURED_DISHES",
          enabled: true,
          heading: "Kitchen favourites",
          items: [
            { menuItemId: dish("Vegetable pho") },
            { menuItemId: dish("Herb rice rolls") },
            { menuItemId: dish("Lemongrass pork") },
            { menuItemId: dish("Chicken and broccoli rice") },
          ],
        },
        {
          type: "STORY",
          enabled: true,
          heading: "Broth since dawn",
          text: "Saigon Steam is a sample restaurant: a noodle bar where the broth simmers for twelve hours.",
          imageUrl: photo("hotPot"),
        },
        { type: "LOCATIONS", enabled: true, heading: "Come eat" },
      ],
    }),
  },
];

export const RESTAURANTS = [NAMCHE, ...SAMPLE_SITES];
