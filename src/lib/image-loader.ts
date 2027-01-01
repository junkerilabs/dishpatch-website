// The site is static, so there is no server to resize pictures on request.
// Every picture in `public/shots` and `public/photos` is saved in each width
// below (docs/shots.md, docs/photos.md), and this loader points next/image at the right file.
// A phone draws a full-width picture about 320 to 380 px wide, at 2 or 3 times
// that in real pixels. 720 and 1080 cover those two, with little to spare.
export const SHOT_WIDTHS = [360, 720, 1080, 1280] as const;

export default function shotLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}): string {
  const fit = SHOT_WIDTHS.find((w) => w >= width) ?? SHOT_WIDTHS.at(-1);
  return src.replace(/\.webp$/, `-${fit}.webp`);
}
