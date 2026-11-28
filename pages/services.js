import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import CallToAction from "../components/CallToAction";
import { services } from "../data/services";
import Backdrop from "../components/Backdrop";

const groups = [
  ["Customer operations", ["customer-experience", "sales-support"]],
  ["Business operations", ["back-office", "financial-compliance"]],
  ["Trust & safety", ["trust-safety", "content-moderation"]],
  ["AI operations", ["ai-data-operations", "ai-model-training"]],
];

export default function Services() {
  return (
    <>
      <section className="stage-hero" data-stock="sky" data-cinema>
        <Backdrop video="office" priority />
        <div className="section-wrap">
          <h1>
            Every request,
            <br />
            owned and reviewed.
          </h1>
          <p className="stage-sub">
            Eight services for customer, business, trust and AI operations.
          </p>
          <p className="lede">
            Each one runs with a clear owner, an agreed playbook and a quality
            review you can see. Start with the one you need today.
          </p>
          <nav aria-label="Service groups" className="filters mt-10">
            {groups.map(([label, slugs]) => (
              <a key={label} href={`#${slugs[0]}`} className="button-secondary">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {groups.map(([label, slugs], gi) => (
        <section
          key={label}
          className="section-wrap"
          style={{ paddingTop: gi === 0 ? "clamp(64px, 8vw, 120px)" : "clamp(56px, 7vw, 104px)" }}
          aria-labelledby={`group-${gi}`}
        >
          <h2 id={`group-${gi}`} className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
            {label}
          </h2>
          <ul className="docket-rack">
            {slugs.map((slug) => (
              <li key={slug} id={slug} className="scroll-mt-28">
                <ServiceCard slug={slug} />
              </li>
            ))}
          </ul>
          <div className="docket-rack-end" aria-hidden="true" />
        </section>
      ))}

      <section className="section-wrap section-space" aria-labelledby="start-title">
        <div className="capabilities-head">
          <h2 id="start-title" className="section-title">
            Start small. Grow with proof.
          </h2>
          <p className="section-copy">
            Most engagements begin with one process or channel. We agree the
            measures first, then extend only when the work is running well.
          </p>
        </div>
        <ul className="trio">
          <li>
            <p>Scope one process together.</p>
            <small>Contact reasons, volumes, tools and the handoffs that matter.</small>
          </li>
          <li>
            <p>Pilot with a small team.</p>
            <small>Playbooks, training and a shared quality scorecard from day one.</small>
          </li>
          <li>
            <p>Review, then extend.</p>
            <small>Compare against the agreed baseline before adding channels or services.</small>
          </li>
        </ul>
        <Link href="/contact" className="button-primary mt-12">
          Scope your first process <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </section>

      <CallToAction />
    </>
  );
}
