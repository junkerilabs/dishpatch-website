import Image from "next/image";
import type { ReactNode } from "react";

export type ShotProps = {
  /** A file in `public/shots`, without its folder: "store-home.webp". */
  file: string;
  /** What the picture shows. Empty only when the text beside it says the same. */
  alt: string;
  width: number;
  height: number;
  /** How wide the picture is drawn, for the browser to pick a file size. */
  sizes: string;
  /** The first picture on a page loads first. The others wait until needed. */
  first?: boolean;
  className?: string;
};

/** A real screenshot of the product, in its frame. Never a drawn mock-up. */
export function Shot({
  file,
  alt,
  width,
  height,
  sizes,
  first = false,
  className = "",
}: ShotProps) {
  return (
    <Image
      src={`/shots/${file}`}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={first}
      fetchPriority={first ? "high" : "auto"}
      loading={first ? "eager" : "lazy"}
      className={`shot ${className}`.trim()}
    />
  );
}

/** A screenshot with a caption under it, such as "a sample restaurant". */
export function CaptionedShot({
  caption,
  className = "",
  ...shot
}: ShotProps & { caption: ReactNode }) {
  return (
    <figure className={`m-0 min-w-0 ${className}`.trim()}>
      <Shot {...shot} />
      <figcaption className="m mt-2 text-[0.75rem] font-medium text-mut">
        {caption}
      </figcaption>
    </figure>
  );
}
