import Link from "next/link";
import Strand from "@/components/Strand";

export default function NotFound() {
  return (
    <section className="nf-b on-dark" aria-labelledby="nf-h">
      <div className="wrap nf-b__inner">
        <div className="nf-b__strand" aria-hidden="true">
          <Strand variant="loose" coreEnd={0.62} vertical />
        </div>
        <div className="nf-b__text">
          <h1 id="nf-h" className="t-display">
            This page has come loose.
          </h1>
          <p className="t-lead mt-16 measure">
            The link may be old: veola.co has been rebuilt. Try the yarns or send us an enquiry.
          </p>
          <div className="btn-row btn-row--stack mt-32">
            <Link href="/yarns" className="btn btn--inverse">
              Explore the yarns
            </Link>
            <Link href="/enquire" className="btn btn--outline-light">
              Send an enquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
