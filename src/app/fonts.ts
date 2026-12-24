// Red Hat Text and Red Hat Display, from the @fontsource-variable packages.
// They are loaded through next/font so the files are preloaded and the system
// font shown first is resized to match: text does not jump when the font arrives.
import localFont from "next/font/local";

export const redHatText = localFont({
  src: "../../node_modules/@fontsource-variable/red-hat-text/files/red-hat-text-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-red-hat-text",
  display: "swap",
});

export const redHatDisplay = localFont({
  src: "../../node_modules/@fontsource-variable/red-hat-display/files/red-hat-display-latin-wght-normal.woff2",
  weight: "300 900",
  variable: "--font-red-hat-display",
  display: "swap",
});
