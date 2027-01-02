import type { HelpArticle } from "./types";

export const MENU: HelpArticle[] = [
  {
    slug: "sold-out-in-admin",
    title: "How do I mark an item sold out in the admin?",
    topic: "menu",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Menu** and turn off the switch beside the item. It's sold out until you next open, on the website and the POS.",
    needs: ["You are an owner or a manager."],
    parts: [
      {
        heading: "One item",
        steps: [
          "In the admin, open **Menu**.",
          "More than one location? Press the restaurant's name at the top of the side menu and choose the location.",
          "Find the item, or type its name in **Search menu**.",
          "Turn off the switch on the item's row. A red mark says how long it's sold out.",
        ],
      },
      {
        heading: "Several items",
        steps: [
          "Check the box at the start of each item's row.",
          "Press **Sold out today** in the bar that appears.",
        ],
      },
      {
        heading: "Put an item back",
        steps: [
          "Press **Sold out** in the list of categories. It shows only while something is sold out.",
          "Turn on the switch on the item's row.",
        ],
      },
      {
        heading: "Until you say so",
        text: "To keep an item off for longer than today, use the item's own page.",
        steps: [
          "Press the item's name.",
          "Under **Availability**, find your location.",
          "Choose **Sold out indefinitely**, or **Hidden** to take it off the website. Staff can still sell a hidden item on the POS.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "The switch changes one location only. Your other locations keep selling the item.",
          "**Sold out today** ends by itself when that location next opens, so there's nothing to turn back on.",
          "Staff can do this on the POS or the KDS, without the admin.",
        ],
      },
    ],
    words: [
      "86",
      "out of stock",
      "run out",
      "unavailable",
      "soldout",
      "ran out of food",
      "hide item",
      "back in stock",
    ],
    related: ["mark-item-sold-out", "item-availability", "archive-an-item"],
  },
  {
    slug: "change-a-price",
    title: "How do I change a price?",
    topic: "menu",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Menu**, press the item's name, type the new **Price** and press **Save item**.",
    needs: [
      "You are an owner. A manager can set a price for their own location.",
    ],
    parts: [
      {
        heading: "At all locations",
        steps: [
          "In the admin, open **Menu**.",
          "Find the item and press its name.",
          "Type the new amount in **Price**, such as 12.50.",
          "Press **Save item**. **Saved.** shows at the top.",
        ],
      },
      {
        heading: "At one location only",
        text: "A manager can do this too.",
        steps: [
          "Open **Menu** and press the item's name.",
          "Under **Availability**, find the location.",
          "Type the amount in **Location price** and press **Set price**.",
          "To go back to the normal price, press **Use menu price**.",
        ],
      },
      {
        heading: "The price of a modifier",
        steps: [
          "Open **Menu** and press **Modifiers**.",
          "Find the modifier and press **Edit**.",
          "Change **Extra price** and press **Save modifier**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "The website and the POS show the new price within about a minute.",
          "Orders that were already placed keep their old price.",
          "A location price stays as it is when you change the menu price.",
        ],
      },
    ],
    words: [
      "raise",
      "increase",
      "cost",
      "edit item",
      "update menu",
      "different price per location",
      "upcharge",
      "pricing",
    ],
    related: ["add-a-menu-item", "create-modifiers", "automatic-discounts"],
  },
  {
    slug: "add-a-menu-item",
    title: "How do I add an item to the menu?",
    topic: "menu",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Menu**, press **Create item**, fill in the name, price and category, and press **Save item**.",
    needs: [
      "You are an owner. A manager can add items to their own location's menu.",
      "There is at least one category.",
    ],
    parts: [
      {
        steps: [
          "In the admin, open **Menu**. At the top, leave **All locations** chosen.",
          "Press the category the item belongs in.",
          "Press **Create item**.",
          "Type the **Name** and the **Price**. Add a **Description** if guests need one.",
          "Check the **Category**. You can't change it after the item is saved.",
          "Under **Modifiers**, check the sets guests can choose from, such as sizes or spice.",
          "Press **Save item**. The item is now on the website and the POS.",
        ],
      },
      {
        heading: "For one location only",
        steps: [
          "In **Menu**, choose your location's button, beside **All locations**.",
          "Create a category there first if there is none.",
          "Press **Create item** and fill it in as above.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "**Labels** show on the website, such as Vegan or Contains nuts. Type one and press **Add label**.",
          "**Preview** on the right shows the item as guests see it.",
          "In the wrong category? Archive the item and create it again in the right one.",
        ],
      },
    ],
    words: [
      "new dish",
      "create product",
      "food",
      "add food",
      "new item",
      "allergen",
      "vegan label",
      "menue",
    ],
    related: [
      "item-photo",
      "create-modifiers",
      "categories-and-order",
      "change-a-price",
    ],
  },
  {
    slug: "create-modifiers",
    title: "How do I add sizes, spice levels or extras?",
    topic: "menu",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Create a modifier set under **Menu**, **Modifiers**. Then check it on each item that offers it.",
    needs: [
      "You are an owner. A manager can do this for their own location's menu.",
    ],
    parts: [
      {
        heading: "Create the set",
        steps: [
          "In the admin, open **Menu** and press **Modifiers**.",
          "Press **Create modifier set**.",
          "Type a **Name** that guests will read, such as Choose your size.",
          "Set **Minimum modifiers**. Use 1 if guests must choose, or 0 if they may skip it.",
          "Set **Maximum modifiers**. Leave it blank for no limit.",
          "Under **Modifiers**, type each choice and its **Extra price**. Leave the price blank if it's free.",
          "Press **Create modifier set**.",
        ],
      },
      {
        heading: "Put the set on an item",
        steps: [
          "Press **Items**, then the item's name.",
          "Under **Modifiers**, check the set.",
          "Press **Save item**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "One set can be on many items. A change to the set changes all of them.",
          "**Allow multiple quantities** lets staff add the same modifier twice on the POS. Guests on the website can't.",
          "If one choice runs out, turn off its switch, or press **Mark as sold out** for your location.",
          "To add a choice later, press **Add modifier** under the set.",
        ],
      },
    ],
    words: [
      "option",
      "topping",
      "add on",
      "addon",
      "side",
      "choice",
      "protein",
      "small medium large",
      "modifer",
      "option group",
    ],
    related: [
      "add-a-menu-item",
      "spice-and-kitchen-marks",
      "add-options-or-note",
    ],
  },
  {
    slug: "categories-and-order",
    title: "How do I add a category or change the order of the menu?",
    topic: "menu",
    readers: ["manager"],
    place: "Admin",
    answer:
      "In **Menu**, press **Create category** to add one. Press **Reorder** to drag categories and items into place.",
    needs: [
      "You are an owner. A manager can do this for their own location's menu.",
    ],
    parts: [
      {
        heading: "Add a category",
        steps: [
          "In the admin, open **Menu**.",
          "Press **Create category**, under the list of categories.",
          "Type a **Name**, such as Appetizers.",
          "Press **Create category**. Then add items to it.",
        ],
      },
      {
        heading: "Change the order",
        steps: [
          "Press the category you want to work on.",
          "Press **Reorder**. On a phone it's in the menu with three dots.",
          "Drag the handles to move categories or items. The new order is saved by itself.",
          "Press **Done**.",
        ],
      },
      {
        heading: "Rename or remove a category",
        steps: [
          "Press the category, then **Edit category**.",
          "Change the name and press **Save category**.",
          "To remove it, open the menu with three dots and press **Archive category**. Its items leave the menu too.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "An item can't move to another category. Archive it and create it again in the new one.",
        ],
      },
    ],
    words: [
      "section",
      "sort",
      "move item",
      "rearrange",
      "menu group",
      "catagory",
      "rename",
    ],
    related: ["add-a-menu-item", "archive-an-item", "item-availability"],
  },
  {
    slug: "item-photo",
    title: "How do I add a photo to a menu item?",
    topic: "menu",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Menu**, press the item's name, then **Add photo**, and choose a picture from your device.",
    needs: [
      "You are an owner. A manager can do this for their own location's items.",
      "The picture is a JPG, PNG or WebP, up to 10 MB.",
    ],
    parts: [
      {
        steps: [
          "In the admin, open **Menu** and press the item's name.",
          "Press **Add photo**, or **Change photo** if there is one.",
          "Choose the picture. It's on the website once it has uploaded. For a new item, press **Save item**.",
        ],
      },
      {
        heading: "For a picture that looks good",
        points: [
          "Take it in daylight, near a window, from above or from the side.",
          "Keep the food in the middle. The sides can be cut off.",
          "Use your own photos, not ones from the internet.",
        ],
      },
      {
        heading: "If the photo isn't accepted",
        points: [
          "**Use a JPG, PNG, or WebP image.** iPhone photos can be HEIC. Share or export the photo as a JPG first.",
          "**Use an image up to 10 MB.** Make the picture smaller and try again.",
        ],
      },
    ],
    words: ["image", "upload", "heic", "food photo", "foto", "blurry"],
    related: ["add-a-menu-item", "website-colors-and-photos", "edit-website"],
  },
  {
    slug: "item-availability",
    title: "How do I sell an item at one location only, or hide it?",
    topic: "menu",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open the item under **Menu**. Under **Availability**, choose **In stock**, sold out or **Hidden** for each location.",
    needs: [
      "You are an owner or a manager. A manager can only change their own locations.",
    ],
    parts: [
      {
        steps: [
          "In the admin, open **Menu** and press the item's name.",
          "Go to **Availability**.",
          "Beside a location, open the list and choose. It's saved right away.",
        ],
      },
      {
        heading: "What each choice does",
        points: [
          "**In stock**: guests and staff can order it.",
          "**Sold out until next opening**: it can't be ordered until that location opens again. Then it's back by itself.",
          "**Sold out indefinitely**: it stays sold out until you change it.",
          "**Hidden**: guests don't see it on the website. Staff can still sell it on the POS.",
          "**Same as all locations**: the location follows the row **All locations**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "To sell an item at one location only, an owner sets **All locations** to **Hidden** and that location to **In stock**.",
          "An item can't be set to show only at certain hours, such as lunch. Put the hours in its description, or hide it after lunch.",
        ],
      },
    ],
    words: [
      "secret menu",
      "seasonal",
      "lunch menu",
      "turn off item",
      "not on website",
      "pos only item",
      "availabilty",
      "one store",
    ],
    related: ["sold-out-in-admin", "archive-an-item", "change-a-price"],
  },
  {
    slug: "spice-and-kitchen-marks",
    title: "How do I make items stand out on kitchen tickets?",
    topic: "menu",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Give an item or a whole category an icon, a color or a longer prep time under **Kitchen tickets**. The KDS shows it.",
    needs: [
      "You are an owner. A manager can do this for their own location's menu.",
    ],
    parts: [
      {
        heading: "A whole category",
        steps: [
          "In the admin, open **Menu** and press the category.",
          "Press **Edit category**.",
          "Under **Kitchen tickets**, choose an **Icon** and a **Color**.",
          "For food that should be started first, set **Prep time** to **Longer**. Its tickets get a flame and an orange edge.",
          "Press **Save category**.",
        ],
      },
      {
        heading: "One item",
        text: "An item follows its category until you choose something else.",
        steps: [
          "Press the item's name.",
          "Under **Kitchen tickets**, choose the icon, color or prep time.",
          "Press **Save item**.",
        ],
      },
      {
        heading: "Chilis for spice levels",
        steps: [
          "In **Menu**, press **Modifiers**.",
          "Find a spice level, such as Hot, and press **Edit**.",
          "Under **Chilis on KDS**, choose 1, 2 or 3 chilis.",
          "Press **Save modifier**.",
        ],
      },
      {
        heading: "Colors for notes",
        text: "Words that staff or guests type, such as spicy, can have a color too. Set it under **Settings**, **Stations**, **Comment colors**. Allergies are always yellow.",
      },
    ],
    words: [
      "chili",
      "spicy",
      "mild",
      "kds color",
      "ticket icon",
      "flame",
      "heat level",
      "highlight",
      "priority dish",
    ],
    related: ["create-modifiers", "set-up-stations", "kds-put-first-or-print"],
  },
  {
    slug: "archive-an-item",
    title: "How do I remove an item from the menu?",
    topic: "menu",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open the item under **Menu** and press **Archive item**. It leaves the website and the POS. You can restore it later.",
    needs: [
      "You are an owner. A manager can do this for their own location's items.",
    ],
    parts: [
      {
        steps: [
          "In the admin, open **Menu** and press the item's name.",
          "Under **Remove from menu**, press **Archive item**.",
          "Press **Archive item** again to confirm.",
        ],
      },
      {
        heading: "Put it back",
        steps: [
          "In **Menu**, press **Archived**.",
          "Find the item and press **Restore**.",
          "If you can't press it, its category is archived too. Restore the category first.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Only out for today? Mark it sold out instead.",
          "Archived items stay in your reports and in old orders.",
          "A modifier set that you archive and restore has to be checked on its items again.",
        ],
      },
    ],
    words: [
      "delete",
      "take off",
      "discontinue",
      "erase",
      "undo",
      "bring back",
      "deleted by mistake",
      "no longer sell",
    ],
    related: ["sold-out-in-admin", "item-availability", "categories-and-order"],
  },
];
