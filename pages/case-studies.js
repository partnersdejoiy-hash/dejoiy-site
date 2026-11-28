import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CaseFile from "../components/CaseFile";
import CallToAction from "../components/CallToAction";
import Backdrop from "../components/Backdrop";

export default function CaseStudies() {
  return (
    <>
      <section className="stage-hero" data-stock="purple" data-cinema>
        <Backdrop photo="cases" priority />
        <div className="section-wrap">
          <h1>
            Case studies,
            <br />
            one file at a time.
          </h1>
          <p className="stage-sub">How we plan, run and measure a delivery.</p>
          <p className="lede">
            Verified client results will be published here only with each
            client’s approval. Until then, explore an illustrative scenario
            from the first challenge to the measures used to review it.
          </p>
        </div>
      </section>

      <section className="section-wrap" style={{ paddingTop: "clamp(64px, 8vw, 120px)" }} aria-label="Illustrative example">
        <CaseFile />
      </section>

      <section className="section-wrap section-space" aria-labelledby="file-title">
        <div className="capabilities-head">
          <h2 id="file-title" className="section-title">
            What every case file will show.
          </h2>
          <p className="section-copy">
            When client stories are approved for publication, each one will
            follow the same honest structure.
          </p>
        </div>
        <ul className="trio">
          <li>
            <p>The challenge, in the client’s words.</p>
            <small>What was not working for customers or the team, and why it mattered.</small>
          </li>
          <li>
            <p>The approach we agreed.</p>
            <small>Scope, playbooks, handoffs and the quality checks used along the way.</small>
          </li>
          <li>
            <p>The measured result.</p>
            <small>Compared against a baseline agreed before launch, with the client’s approval.</small>
          </li>
        </ul>
        <Link href="/insights" className="button-secondary mt-12">
          Read our insights <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>

      <CallToAction />
    </>
  );
}
