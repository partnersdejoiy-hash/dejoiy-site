import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import SEO, { breadcrumbs } from "../../components/SEO";
import ContactForm from "../../components/ContactForm";
import { industries } from "../../data/industries";
import { services } from "../../data/services";
import Backdrop from "../../components/Backdrop";

export default function Industry({ industry }) {
  const related = industry.services.map((s) => services.find((x) => x.slug === s)).filter(Boolean);
  const others = industries.filter((i) => i.slug !== industry.slug);
  return (
    <>
      <SEO
        title={`${industry.title} — Industries`}
        description={industry.description}
        jsonLd={[breadcrumbs([["Industries", "/industries"], [industry.title, `/industries/${industry.slug}`]])]}
      />

      <section className="stage-hero" data-stock={industry.stock} data-cinema>
        <Backdrop photo={industry.photo} priority />
        <div className="section-wrap stage-hero-grid">
          <div>
            <Link href="/industries" className="stage-kicker-link">
              <ArrowLeft size={16} aria-hidden="true" /> All industries
            </Link>
            <h1>{industry.title}</h1>
            <p className="stage-sub">{industry.short}.</p>
            <p className="lede">{industry.description}</p>
            <div className="hero-actions">
              <a href="#enquire" className="button-primary">
                Discuss your {industry.title.toLowerCase()} needs{" "}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href="#workflows" className="button-secondary">
                Supported workflows
              </a>
            </div>
          </div>
            <div className="ticket" aria-hidden="true" style={{ "--tear": "74%" }}>
              <div className="ticket-top">
                <div className="ticket-ref">
                  <span>Industry</span>
                  <strong>{industry.title}</strong>
                </div>
                <dl className="ticket-rows">
                  {industry.workflows.slice(0, 3).map((w, i) => (
                    <div key={w}>
                      <dt>{i === 0 ? "Today" : "Can support"}</dt>
                      <dd>{w}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="ticket-bottom">
                <span className="ticket-status">Running now</span>
                <span className="ticket-stamp">
                  DEJOIY
                  <br />
                  Solutions
                </span>
              </div>
            </div>
        </div>
      </section>

      {industry.current && (
        <section className="section-wrap" style={{ paddingTop: "clamp(48px, 6vw, 80px)" }}>
          <p className="notice flex gap-3 items-start" style={{ background: "var(--mint-soft)", fontSize: "1.1rem" }}>
            <ShieldCheck size={22} className="shrink-0 mt-0.5" aria-hidden="true" />
            <span>{industry.current}</span>
          </p>
        </section>
      )}

      <section className="section-wrap section-space" aria-labelledby="challenges-title">
        <h2 id="challenges-title" className="section-title mb-12">
          What makes {industry.title.toLowerCase()} different.
        </h2>
        <ul className="trio">
          {industry.challenges.map(([title, text]) => (
            <li key={title}>
              <p>{title}</p>
              <small>{text}</small>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-wrap section-space" aria-labelledby="capabilities-title">
        <div className="rail-head">
          <h2 id="capabilities-title" className="section-title">
            Relevant DEJOIY services.
          </h2>
          <Link href="/services" className="button-secondary">
            All services
          </Link>
        </div>
        <ul className="grid gap-5 md:grid-cols-3 list-none p-0 m-0">
          {related.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="mini-docket" data-stock={s.stock}>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.short}</p>
                </div>
                <span>
                  DJS-{s.code}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="workflows" className="section-wrap section-space scroll-mt-28" aria-labelledby="workflows-title">
        <div className="split">
          <div>
            <h2 id="workflows-title" className="section-title">
              Supported workflows.
            </h2>
            <p className="section-copy">
              Work we can run for {industry.title.toLowerCase()} teams. Scope is
              always agreed with you first.
            </p>
          </div>
          <ul className="checklist">
            {industry.workflows.map((w) => (
              <li key={w}>
                <Check size={20} aria-hidden="true" />
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="measures ink-field on-ink" aria-labelledby="governance-title">
        <div className="section-wrap measures-grid">
          <div>
            <h2 id="governance-title" className="section-title">
              Quality and governance.
            </h2>
            <p className="section-copy">
              How we keep the work careful in a sector where mistakes matter.
            </p>
            <p className="industries-note">
              <Link href="/trust" className="text-link">
                Visit the Trust Centre
              </Link>
            </p>
          </div>
          <ul className="ink-list" style={{ marginTop: 0 }}>
            {industry.governance.map((g) => (
              <li key={g} style={{ fontSize: "1.25rem" }}>
                {g}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-wrap section-space" aria-labelledby="begin-title">
        <div className="route-head">
          <h2 id="begin-title" className="section-title">
            How an engagement could begin.
          </h2>
          <p className="section-copy">{industry.start}</p>
        </div>
        <ol className="route" style={{ "--n": 3 }}>
          {[
            ["Scope", "Agree the workflow, rules, tools and measures together."],
            ["Pilot", "Run a small, trained team against an agreed baseline."],
            ["Extend", "Add volume, channels or workflows once results are reviewed."],
          ].map(([stage, text]) => (
            <li key={stage} className="route-stage">
              <span className="route-stamp" aria-hidden="true">
                {stage}
              </span>
              <h3>
                <span className="sr-only">{stage}: </span>
                {text}
              </h3>
            </li>
          ))}
        </ol>
      </section>

      <section id="enquire" className="consult scroll-mt-20" aria-labelledby="enquire-title">
        <div className="section-wrap consult-grid">
          <div>
            <h2 id="enquire-title">Talk to us about {industry.title}.</h2>
            <p className="lede">
              Tell us which workflow you want to improve. We’ll suggest a small
              first scope and how we would measure it.
            </p>
          </div>
          <div className="consult-form">
            <div className="consult-form-head">
              <h3>Business enquiry</h3>
            </div>
            <ContactForm industry={industry.slug} />
          </div>
        </div>
      </section>

      <section className="section-wrap section-space pb-24" aria-labelledby="other-title">
        <h2 id="other-title" className="section-title mb-10">
          Other industries.
        </h2>
        <ul className="rail">
          {others.map((i) => (
            <li key={i.slug}>
              <Link href={`/industries/${i.slug}`} className="mini-docket" data-stock={i.stock}>
                <div>
                  <h3>{i.title}</h3>
                  <p>{i.short}</p>
                </div>
                <span>
                  Explore
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
export function getStaticPaths() {
  return { paths: industries.map((i) => ({ params: { slug: i.slug } })), fallback: false };
}
export function getStaticProps({ params }) {
  return { props: { industry: industries.find((i) => i.slug === params.slug) } };
}
