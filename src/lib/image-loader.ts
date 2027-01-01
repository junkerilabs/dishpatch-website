// The site is static, so there is no server to resize pictures on request.
// Every picture in `public/shots` and `public/photos` is saved in each of its
// widths below (docs/shots.md, docs/photos.md), and this loader points
// next/image at the right file.
// A phone draws a full-width picture about 320 to 380 px wide, at 2 or 3 times
// that in real pixels. 720 and 1080 cover those two, with little to spare.
export const SHOT_WIDTHS = [360, 720, 1080, 1280] as const;
// A photo fills a phone from edge to edge. 828 is there so that a phone that
// needs just over 720 doesn't have to fetch 1080.
// 1900 is for the opening on a large screen.
export const PHOTO_WIDTHS = [360, 720, 828, 1080, 1280, 1900] as const;

export default function shotLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}): string {
  const widths: readonly number[] = src.startsWith("/photos/")
    ? PHOTO_WIDTHS
    : SHOT_WIDTHS;
  const fit = widths.find((w) => w >= width) ?? widths.at(-1);
  return src.replace(/\.webp$/, `-${fit}.webp`);
}
