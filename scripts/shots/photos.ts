// The food photos in the sample restaurants, each with where it came from and
// its licence. They are loaded from the public repository
// github.com/feedmejefferson/images, pinned to one commit so they never change.
// That repository records each one as Public Domain, with its page on Pexels.
// On 2026-12-27 each Pexels page below was opened and showed the photo under
// the Pexels licence ("Free"), which allows use on a commercial website
// without asking or naming the photographer: https://www.pexels.com/license/
//
// A photo whose Pexels page no longer exists is not in this list, however the
// repository records it. docs/shots.md has the same list for people.
const REPOSITORY =
  "https://raw.githubusercontent.com/feedmejefferson/images/cedc596c3c67957da9fee70d96e3c004b71e8240";

export const LICENCE =
  "Pexels licence, free for commercial use (https://www.pexels.com/license/). Recorded as Public Domain in feedmejefferson/images.";

/** name: [file in the repository, photo number on Pexels, when Pexels got it]. */
const SOURCES = {
  momoPlatter: ["0000781", 218769, "2016-11-04"],
  dalBhat: ["0001758", 674574, "2017-11-06"],
  sekuwa: ["0000079", 72160, "2016-04-12"],
  mixedGrill: ["0001886", 604660, "2017-10-05"],
  chowMein: ["0000406", 37352, "2016-01-22"],
  noodleBowls: ["0000276", 286283, "2017-01-03"],
  lemonSoda: ["0000441", 96620, "2016-05-11"],
  teaKettle: ["0000472", 230477, "2016-11-14"],
  teaTable: ["0000806", 229493, "2016-11-12"],
  rocketPizza: ["0000476", 263041, "2016-12-21"],
  cornPizza: ["0000127", 7658, "2015-08-11"],
  baconBurger: ["0000008", 70497, "2016-04-10"],
  cheeseburger: ["0000565", 552056, "2017-08-08"],
  chickenSandwich: ["0000968", 214162, "2016-10-28"],
  clubSandwich: ["0000662", 166676, "2016-09-04"],
  fries: ["0000294", 115740, "2016-06-30"],
  friedChicken: ["0000249", 60616, "2016-03-15"],
  ribs: ["0000047", 410648, "2017-05-15"],
  grilledChicken: ["0000022", 106343, "2016-06-03"],
  sausages: ["0000823", 96619, "2016-05-11"],
  skewers: ["0000271", 53148, "2016-02-28"],
  spitRoast: ["0000234", 236887, "2016-11-20"],
  charcoalGrill: ["0000290", 533325, "2017-07-20"],
  riceRolls: ["0000529", 47546, "2016-02-16"],
  pho: ["0000629", 98874, "2016-05-16"],
  grilledPork: ["0000434", 262945, "2016-12-21"],
  chickenRice: ["0000457", 105588, "2016-06-01"],
  vegetableRice: ["0000593", 76571, "2016-04-14"],
  hotPot: ["0001940", 75117, "2016-04-14"],
} as const;

export type PhotoName = keyof typeof SOURCES;

export type Photo = {
  name: PhotoName;
  /** The address the storefront loads it from. */
  url: string;
  /** Its page on Pexels. */
  source: string;
  /** The day Pexels published it. */
  published: string;
  licence: string;
};

export const PHOTOS = Object.fromEntries(
  Object.entries(SOURCES).map(([name, [file, pexels, published]]) => [
    name,
    {
      name,
      url: `${REPOSITORY}/images/${file}.jpg`,
      source: `https://www.pexels.com/photo/${pexels}`,
      published,
      licence: LICENCE,
    },
  ]),
) as Record<PhotoName, Photo>;

export const photo = (name: PhotoName) => PHOTOS[name].url;
