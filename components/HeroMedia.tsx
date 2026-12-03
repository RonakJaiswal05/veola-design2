import Image from "next/image";
import { heroVideo, photos } from "@/content/data";

/**
 * Full-bleed hero picture. When `heroVideo` is set in content/data.ts, a muted
 * loop plays over the same photograph (used as its poster). Visitors who ask
 * for reduced motion keep the still photograph (see .hero-b__video in CSS).
 */
export default function HeroMedia() {
  const poster = photos.millAisle;
  return (
    <>
      <Image
        className="hero-b__img"
        src={poster.src}
        alt={poster.alt}
        fill
        priority
        sizes="100vw"
        quality={85}
      />
      {heroVideo ? (
        <video
          className="hero-b__video"
          src={heroVideo}
          poster={poster.src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      ) : null}
    </>
  );
}
