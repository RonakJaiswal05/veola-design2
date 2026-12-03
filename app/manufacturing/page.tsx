import type { Metadata } from "next";
import Link from "next/link";
import ProcessLine from "@/components/ProcessLine";
import UnitStrip from "@/components/UnitStrip";
import { EnquiryBand, PageHead } from "@/components/ui";
import { photos } from "@/content/data";

export const metadata: Metadata = {
  title: "Manufacturing",
  description:
    "Veola and Indorama spun yarns are made in Indonesia, Uzbekistan and Turkey, under one quality system. See each unit.",
  alternates: { canonical: "/manufacturing" },
};

export default function ManufacturingPage() {
  return (
    <>
      <PageHead crumbs={[{ label: "Manufacturing" }]}
        chapter={{ n: 2, name: "Mill" }}
        title="Three units, one standard"
        intro="Veola and Indorama spun yarns are made in Indonesia, Uzbekistan and Turkey, under one quality system."
        photo={photos.ringFramesRow}
      />

      <section className="section" aria-labelledby="units-west-east">
        <div className="wrap">
          <h2 id="units-west-east" className="t-h1">
            West to east, from Thrace to Java
          </h2>
          <UnitStrip detail />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="system-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="system-title" className="t-h1">
              One quality system, bale to cone
            </h2>
            <Link href="/quality-traceability" className="text-link">
              Quality and traceability
            </Link>
          </div>
          <ProcessLine layout="row" />
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
