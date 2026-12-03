import type { Metadata } from "next";
import { Suspense } from "react";
import YarnList, { YarnListView } from "@/components/YarnList";
import { EnquiryBand, PageHead } from "@/components/ui";
import { photos } from "@/content/data";

export const metadata: Metadata = {
  title: "Veola yarns",
  description:
    "Veola combed compact cotton yarns for knitting (waxed) and weaving (unwaxed). Filter by end use or by the Indorama unit that makes them.",
  alternates: { canonical: "/yarns" },
};

export default function YarnsPage() {
  return (
    <>
      <PageHead crumbs={[{ label: "Yarns" }]}
        chapter={{ n: 3, name: "Yarn" }}
        title="Veola yarns"
        intro="Combed compact cotton, spun for knitting and weaving. Filter by end use or by the unit that makes it."
        photo={photos.conesRows}
      />
      <section className="wrap" style={{ paddingBottom: "var(--section-pad)" }} aria-label="Yarn list">
        <Suspense fallback={<YarnListView filters={{ use: "all", unit: "all" }} />}>
          <YarnList />
        </Suspense>
      </section>
      <EnquiryBand />
    </>
  );
}
