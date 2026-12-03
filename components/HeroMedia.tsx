import Image from "next/image";
import HeroVideo from "@/components/HeroVideo";
import { heroPoster, heroVideo, heroVideoPortrait } from "@/content/data";

/**
 * Full-bleed hero: the loop’s first frame as a priority still, and the muted
 * field-to-mill loop over it once the page is interactive. Visitors who ask for
 * reduced motion, or for reduced data, keep the still.
 */
export default function HeroMedia() {
  return (
    <>
      <Image
        className="hero-b__img"
        src={heroPoster.src}
        alt={heroPoster.alt}
        fill
        priority
        sizes="100vw"
      />
      {heroVideo ? <HeroVideo src={heroVideo} srcPortrait={heroVideoPortrait ?? heroVideo} /> : null}
    </>
  );
}
