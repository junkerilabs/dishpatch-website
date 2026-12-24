// The site is static, so there is no server to resize pictures on request.
// Every picture in `public/shots` is saved in each width below by
// `scripts/make-shots.sh`, and this loader points next/image at the right file.
export const SHOT_WIDTHS = [320, 640, 1280] as const;

export default function shotLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}): string {
  const fit = SHOT_WIDTHS.find((w) => w >= width) ?? SHOT_WIDTHS.at(-1);
  return src.replace(/\.jpg$/, `-${fit}.jpg`);
}
