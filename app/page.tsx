import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import HeroMedia from "@/components/HeroMedia";
import Swatch from "@/components/Swatch";
import Thread from "@/components/Thread";
import UnitStrip from "@/components/UnitStrip";
import { ChapterTitle, EnquiryBand, Tbc } from "@/components/ui";
import {
  benefits,
  chapters,
  fabrics,
  photos,
  processStages,
  site,
  stagePhotos,
  swatches,
  yarns,
} from "@/content/data";

export const metadata: Metadata = {
  title: { absolute: site.homeTitle },
  description: site.homeDescription,
  alternates: { canonical: "/" },
};

const millStages = processStages.filter((s) => s.n > 1);

export default function Home() {
  return (
    <div className="journey">
      <Thread />

      {/* Hero: one fibre, field to fabric */}
      <section className="hero-b on-dark" aria-labelledby="hero-title">
        <HeroMedia />
        <div className="wrap hero-b__inner">
          <h1 id="hero-title" className="t-hero">
            From field to fabric, one fibre at a time.
          </h1>
          <p className="hero-b__lead">
            Veola is Indorama’s combed compact cotton yarn. We follow every fibre from documented
            origin to the cone, so your fabric starts clean.
          </p>
          <div className="btn-row btn-row--stack">
            <Link href="/enquire" className="btn btn--inverse">
              {site.primaryCta}
            </Link>
            <Link href="/yarns" className="btn btn--outline-light">
              {site.secondaryCta}
            </Link>
          </div>
        </div>
        <nav className="wrap hero-b__index" aria-label="Chapters">
          <ol>
            {chapters.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>
                  <span className="hero-b__n">{c.n}</span>
                  {c.name}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {/* 1. Field */}
      <section id="field" data-chapter="field" className="chapter" aria-labelledby="field-title">
        <div className="wrap">
          <ChapterTitle n={1} name="Field" id="field-title" />
          <div className="chapter-split">
            <div className="chapter-split__text">
              <p className="chapter-lead">
                Raw cotton origin is documented and can be shared with your sourcing and compliance
                teams.
              </p>
              <dl className="def-rows mt-32">
                <div className="def-row">
                  <dt>What is documented</dt>
                  <dd>
                    <Tbc />
                  </dd>
                </div>
                <div className="def-row">
                  <dt>How documents are supplied</dt>
                  <dd>
                    <Tbc />
                  </dd>
                </div>
              </dl>
              <p className="mt-24">
                <Link href="/quality-traceability#cotton-origin" className="text-link">
                  How cotton origin is documented
                </Link>
              </p>
            </div>
            <figure className="chapter-photo">
              <Image
                src={photos.fieldCotton.src}
                alt={photos.fieldCotton.alt}
                width={photos.fieldCotton.width}
                height={photos.fieldCotton.height}
                sizes="(min-width: 1200px) 680px, (min-width: 900px) 56vw, 100vw"
              />
              <figcaption>
                <span className="chapter-photo__stage">Cotton at harvest.</span> The fibre’s
                journey starts in the field.
              </figcaption>
            </figure>
          </div>
          <ul className="field-strip" aria-label="From the field">
            {[
              { p: photos.fieldAerial, c: "Picking, seen from the air" },
              { p: photos.fieldBale, c: "A round bale leaves the picker" },
              { p: photos.fieldBalesDusk, c: "Bales waiting at dusk" },
            ].map(({ p, c }) => (
              <li key={p.src}>
                <figure>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    sizes="(min-width: 1200px) 384px, (min-width: 768px) 31vw, 100vw"
                  />
                  <figcaption>{c}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="t-small t-slate mt-16">
            Harvest photographs from Indorama Kokand Textile’s film, Uzbekistan.
          </p>
        </div>
      </section>

      {/* 2. Mill */}
      <section
        id="mill"
        data-chapter="mill"
        className="chapter chapter--ink on-dark"
        aria-labelledby="mill-title"
      >
        <div className="wrap">
          <ChapterTitle n={2} name="Mill" id="mill-title" />
          <p className="chapter-lead chapter-lead--wide">
            Coloured contamination is detected optically and colourless contamination
            ultrasonically, in the blowroom, before carding.
          </p>
          <ol className="stages" aria-label="From blowroom to cone">
            {millStages.map((s) => {
              const p = stagePhotos[s.n];
              return (
                <li key={s.n} className="stage">
                  <div className="stage__photo">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      width={p.width}
                      height={p.height}
                      sizes="(min-width: 1200px) 224px, (min-width: 1024px) 19vw, 40vw"
                    />
                  </div>
                  <div className="stage__body">
                    <span className="stage__n" aria-hidden="true">
                      {s.n}
                    </span>
                    <h3 className="stage__name">
                      <span className="sr-only">Stage {s.n}: </span>
                      {s.name}
                    </h3>
                    <p className="stage__text">{s.controls}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="compact-note">
            <p>
              In conventional ring spinning, the edge fibres escape the twist and stick out of the
              yarn. Compact spinning condenses the fibres before they are twisted, so they are bound
              into the core.
            </p>
            <Link href="/why-veola" className="text-link">
              Why compact yarn runs better
            </Link>
          </div>
        </div>

        <figure className="band-photo">
          <Image
            src={photos.millAisle.src}
            alt={photos.millAisle.alt}
            width={photos.millAisle.width}
            height={photos.millAisle.height}
            sizes="100vw"
          />
        </figure>

        <div className="wrap mill-units">
          <div className="section-head">
            <div>
              <h3 className="t-h1">Three units, one standard</h3>
              <p className="mt-8 muted">West to east, from Thrace to Java.</p>
            </div>
            <Link href="/manufacturing" className="text-link">
              All units
            </Link>
          </div>
          <UnitStrip />
          <div className="cert-line">
            <p>
              <strong>Certificates.</strong> Held by each unit, with validity dates.
            </p>
            <Link href="/resources" className="text-link">
              Certificate library
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Yarn */}
      <section id="yarn" data-chapter="yarn" className="chapter" aria-labelledby="yarn-title">
        <div className="wrap">
          <ChapterTitle n={3} name="Yarn" id="yarn-title" />
          <p className="chapter-lead">Combed compact cotton, spun for knitting and weaving.</p>
          <figure className="yarn-photo">
            <Image
              src={photos.conesStack.src}
              alt={photos.conesStack.alt}
              width={photos.conesStack.width}
              height={photos.conesStack.height}
              sizes="(min-width: 1200px) 1200px, 100vw"
            />
          </figure>
          <ul className="yarn-pair">
            {yarns.map((y) => (
              <li key={y.slug} className="yarn-pair__item">
                <div className="tags">
                  <span className="tag">{y.endUse === "knitting" ? "Knitting" : "Weaving"}</span>
                  <span className="tag">{y.finish}</span>
                </div>
                <h3 className="yarn-pair__name">
                  <Link href={`/yarns/${y.slug}`}>{y.name}</Link>
                </h3>
                <p className="yarn-pair__line">{y.line}</p>
                <p className="yarn-pair__for">
                  For {y.fabrics.map((f, i) => (i ? f.toLowerCase() : f)).join(", ")}
                </p>
              </li>
            ))}
          </ul>
          <dl className="benefit-cols">
            {benefits.map((b) => (
              <div key={b.heading}>
                <dt>{b.heading}</dt>
                <dd>{b.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-16">
            <Tbc label="Measured outcomes to come from Indorama’s test data" />
          </p>
        </div>
      </section>

      {/* 4. Fabric */}
      <section
        id="fabric"
        data-chapter="fabric"
        className="chapter chapter--alt"
        aria-labelledby="fabric-title"
      >
        <div className="wrap">
          <ChapterTitle n={4} name="Fabric" id="fabric-title" />
          <p className="chapter-lead">Made for what you make</p>
          {[fabrics.knitting, fabrics.weaving].map((g) => (
            <div key={g.label} className="swatch-group">
              <div className="swatch-group__head">
                <h3 className="t-h2">{g.label}</h3>
                <Link href={g.href} className="text-link">
                  {g.linkLabel}
                </Link>
              </div>
              <ul className="swatch-grid">
                {swatches
                  .filter((s) => (g.items as readonly string[]).includes(s.name))
                  .map((s) => (
                    <li key={s.kind}>
                      <Link href={`/yarns/${s.yarn}`} className="swatch-card">
                        <Swatch kind={s.kind} />
                        <span className="swatch-card__name">{s.name}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
          <p className="t-small t-slate mt-16">
            Drawn swatches. Fabric photography to be supplied by Indorama.
          </p>
        </div>
      </section>

      <EnquiryBand />
    </div>
  );
}
