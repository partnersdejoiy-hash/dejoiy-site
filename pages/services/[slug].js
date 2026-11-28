import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import SEO, { breadcrumbs } from "../../components/SEO";
import ContactForm from "../../components/ContactForm";
import { services } from "../../data/services";
import { serviceDetails } from "../../data/service-details";
import Backdrop from "../../components/Backdrop";
import { photos } from "../../data/media";

// A people shot for the overview, so it never repeats the hero picture.
const teamShots = ["cases", "help", "careers", "trust", "meet", "insights", "cx", "sales"];

const sections = [
  ["overview", "Overview"],
  ["how", "How it works"],
  ["scope", "Scope"],
  ["quality", "Quality"],
  ["faqs", "FAQs"],
  ["enquire", "Enquire"],
];

export default function Service({ service, detail }) {
  const others = services.filter((s) => s.slug !== service.slug);
  const shot = teamShots[services.findIndex((s) => s.slug === service.slug)] || "cases";
  return (
    <>
      <SEO
        title={service.title}
        description={service.description}
        jsonLd={[
          {
            "@type": "Service",
            name: service.title,
            description: service.description,
            serviceType: service.title,
            url: `https://solutions.dejoiy.com/services/${service.slug}`,
            provider: { "@id": "https://solutions.dejoiy.com/#org" },
          },
          breadcrumbs([["Services", "/services"], [service.title, `/services/${service.slug}`]]),
        ]}
      />

      <section className="stage-hero" data-stock={service.stock} data-cinema>
        <Backdrop photo={service.photo} priority />
        <div className="section-wrap stage-hero-grid">
          <div>
            <Link href="/services" className="stage-kicker-link">
              <ArrowLeft size={16} aria-hidden="true" /> All services
            </Link>
            <h1>{service.title}</h1>
            <p className="stage-sub">{service.short}</p>
            <p className="lede">{service.description}</p>
            <div className="hero-actions">
              <a href="#enquire" className="button-primary">
                Discuss {service.title} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href="#how" className="button-secondary">
                See how it runs
              </a>
            </div>
          </div>
          <div aria-hidden="true">
            <div className="ticket">
              <div className="ticket-top">
                <div className="ticket-ref">
                  <span>Service ref</span>
                  <strong>DJS-{service.code}</strong>
                </div>
                <h2>{service.title}</h2>
                <dl className="ticket-rows">
                  <div>
                    <dt>Includes</dt>
                    <dd>{service.tags.join(" · ")}</dd>
                  </div>
                  <div>
                    <dt>Runs in</dt>
                    <dd>{detail.workflow.map(([s]) => s).join(" → ")}</dd>
                  </div>
                  <div>
                    <dt>Measured by</dt>
                    <dd>{service.measures.join(", ")}</dd>
                  </div>
                </dl>
              </div>
              <div className="ticket-bottom">
                <span className="ticket-status">Ready to scope</span>
                <span className="ticket-stamp">
                  DEJOIY
                  <br />
                  Solutions
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav className="local-nav" aria-label={`${service.title} sections`}>
        <div className="section-wrap local-nav-row">
          <strong>{service.title}</strong>
          <span className="local-nav-links">
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </span>
        </div>
      </nav>

      <section id="problems" className="section-wrap section-space" aria-labelledby="problems-title">
        <h2 id="problems-title" className="section-title mb-12">
          The problems it solves.
        </h2>
        <ul className="trio">
          {detail.problems.map(([title, text]) => (
            <li key={title}>
              <p>{title}</p>
              <small>{text}</small>
            </li>
          ))}
        </ul>
      </section>

      <section id="overview" className="section-wrap section-space scroll-mt-40" aria-labelledby="overview-title">
        <div className="why-grid">
          <figure className="why-photo m-0" style={{ aspectRatio: "5 / 4" }}>
            <Image src={photos[shot].src} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
            <figcaption>{service.tags[0]}</figcaption>
          </figure>
          <div>
            <h2 id="overview-title" className="section-title">
              How we run {service.title.toLowerCase()}.
            </h2>
            <p className="statement mt-8" style={{ fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)" }}>
              {detail.overview}
            </p>
          </div>
        </div>
      </section>

      <section id="how" className="section-wrap section-space scroll-mt-40" aria-labelledby="how-title">
        <div className="route-head">
          <h2 id="how-title" className="section-title">
            The delivery workflow.
          </h2>
          <p className="section-copy">
            Every stage has an owner and a written standard before the first
            item is handled.
          </p>
        </div>
        <ol className="route" style={{ "--n": detail.workflow.length }}>
          {detail.workflow.map(([stage, text]) => (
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

      <section id="scope" className="section-wrap section-space scroll-mt-40" aria-labelledby="scope-title">
        <div className="split">
          <div>
            <h2 id="scope-title" className="section-title">
              Scope of support.
            </h2>
            <p className="section-copy">
              What this service can cover. The exact scope is agreed with you
              and written into the playbook.
            </p>
          </div>
          <ul className="checklist">
            {detail.scope.map((s) => (
              <li key={s}>
                <Check size={20} aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="quality" className="measures ink-field on-ink scroll-mt-40" aria-labelledby="quality-title">
        <div className="section-wrap measures-grid">
          <div>
            <h2 id="quality-title" className="section-title">
              Quality you can see.
            </h2>
            <ul className="ink-list">
              {detail.quality.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
            <p className="measures-note">
              Scope, access controls, service levels and reporting are agreed
              before delivery. These are planning measures, not performance
              guarantees.
            </p>
          </div>
          <ul className="measure-list" aria-label="Measures we agree with you">
            {service.measures.map((m) => (
              <li key={m}>
                {m}
                <span>Agreed with you</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-wrap section-space" aria-labelledby="people-title">
        <div className="tri-panels">
          <div className="panel" data-stock="sky">
            <h2 id="tech-title" className="panel-title">
              Technology
            </h2>
            <ul className="panel-list">
              {detail.technology.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="panel" data-stock="yellow">
            <h2 id="people-title" className="panel-title">
              Human oversight
            </h2>
            <p>{detail.oversight}</p>
            <p className="mt-4">
              <Link href="/trust" className="text-link">
                How we protect access and data: Trust Centre
              </Link>
            </p>
          </div>
          <div className="panel" data-stock="mint">
            <h2 className="panel-title">Escalation</h2>
            <ol className="ladder">
              {detail.escalation.map(([who, what]) => (
                <li key={who}>
                  <strong>{who}</strong>
                  <span>{what}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section-wrap section-space" aria-labelledby="deliver-title">
        <div className="split">
          <div>
            <h2 id="deliver-title" className="section-title">
              What you receive.
            </h2>
            <p className="section-copy">Potential deliverables, confirmed during scoping.</p>
          </div>
          <ul className="deliverables">
            {detail.deliverables.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-wrap section-space" aria-labelledby="pilot-title">
        <div className="route-head">
          <h2 id="pilot-title" className="section-title">
            Start with a pilot.
          </h2>
          <p className="section-copy">
            Prove the approach on a small scope before it grows.
          </p>
        </div>
        <ol className="route" style={{ "--n": detail.pilot.length }}>
          {detail.pilot.map(([stage, text]) => (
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

      <section id="faqs" className="section-wrap section-space scroll-mt-40" aria-labelledby="faqs-title">
        <div className="split">
          <h2 id="faqs-title" className="section-title">
            Questions, answered.
          </h2>
          <div className="faqs">
            {detail.faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <ChevronDown size={20} aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="enquire" className="consult scroll-mt-20" aria-labelledby="enquire-title">
        <div className="section-wrap consult-grid">
          <div>
            <h2 id="enquire-title">Discuss {service.title}.</h2>
            <p className="lede">
              Tell us about your customers, volumes and goals. We’ll suggest a
              scope you can start small with.
            </p>
            <p className="consult-mail">
              Prefer email?{" "}
              <a className="text-link" href="mailto:hello@corp.dejoiy.com">
                hello@corp.dejoiy.com
              </a>
            </p>
          </div>
          <div className="consult-form">
            <div className="consult-form-head">
              <h3>{service.title} enquiry</h3>
            </div>
            <ContactForm service={service.slug} />
          </div>
        </div>
      </section>

      <section className="section-wrap section-space pb-24" aria-labelledby="more-title">
        <div className="rail-head">
          <h2 id="more-title" className="section-title">
            Pairs well with.
          </h2>
          <Link href="/services" className="button-secondary">
            All services
          </Link>
        </div>
        <ul className="rail">
          {others.map((s) => (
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
    </>
  );
}
export function getStaticPaths() {
  return {
    paths: services.map((s) => ({ params: { slug: s.slug } })),
    fallback: false,
  };
}
export function getStaticProps({ params }) {
  return {
    props: {
      service: services.find((s) => s.slug === params.slug),
      detail: serviceDetails[params.slug],
    },
  };
}
