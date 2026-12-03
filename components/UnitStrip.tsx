import Image from "next/image";
import Link from "next/link";
import { units } from "@/content/data";
import { PhotoToCome, Value } from "@/components/ui";

/**
 * The three units, west to east. Three columns on desktop; a horizontal,
 * swipeable strip on mobile (native scroll with snap points, no carousel script).
 */
export default function UnitStrip({ detail = false, headingLevel = 3 }: { detail?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ol className="unit-strip" aria-label="Units, west to east">
      {units.map((u) => (
        <li key={u.slug} className="unit-strip__item">
          <div className="unit-strip__photo">
            {u.photo ? (
              <Image
                src={u.photo.src}
                alt={u.photo.alt}
                width={u.photo.width}
                height={u.photo.height}
                sizes="(min-width: 1200px) 384px, (min-width: 768px) 31vw, 82vw"
              />
            ) : (
              <PhotoToCome />
            )}
          </div>
          <H className="unit-strip__country">{u.country}</H>
          <p className="unit-strip__city">{u.city}</p>
          {detail ? (
            <dl className="unit-strip__dl">
              <div>
                <dt>Unit</dt>
                <dd>{u.entity}</dd>
              </div>
              <div>
                <dt>Products</dt>
                <dd>
                  <Value v={u.facts.products} />
                </dd>
              </div>
            </dl>
          ) : (
            <p className="unit-strip__entity">{u.entity}</p>
          )}
          <p className="unit-strip__links">
            <Link href={`/manufacturing/${u.slug}`} className="text-link">
              Visit the {u.country} unit
            </Link>
            {detail ? (
              <Link href={`/enquire?unit=${u.slug}`} className="text-link">
                Enquire with this unit
              </Link>
            ) : null}
          </p>
        </li>
      ))}
    </ol>
  );
}
