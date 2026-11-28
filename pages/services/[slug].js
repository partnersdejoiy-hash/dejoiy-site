import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SEO from "../../components/SEO";
import WorkflowStory from "../../components/WorkflowStory";
import CallToAction from "../../components/CallToAction";
import { services } from "../../data/services";

export default function Service({ service }) {
  const others = services.filter((s) => s.slug !== service.slug);
  const contact = { pathname: "/contact", query: { service: service.slug } };
  return (
    <>
      <SEO title={service.title} description={service.description} />

      <section className="stage-hero" data-stock={service.stock}>
        <div className="section-wrap stage-hero-grid">
          <div>
            <Link href="/services" className="stage-kicker-link">
              <ArrowLeft size={16} aria-hidden="true" /> All services
            </Link>
            <h1>{service.title}</h1>
            <p className="stage-sub">{service.short}</p>
            <p className="lede">{service.description}</p>
            <div className="hero-actions">
              <Link href={contact} className="button-primary">
                Discuss {service.title} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link href="#how" className="button-secondary">
                See how it runs
              </Link>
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
                    <dt>Measured by</dt>
                    <dd>{service.measures[0]}</dd>
                  </div>
                  <div>
                    <dt>Reviewed</dt>
                    <dd>Against an agreed scorecard</dd>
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

      <section className="section-wrap" style={{ paddingTop: "var(--section)" }}>
        <figure className="wide-photo">
          <Image
            src={service.image}
            alt=""
            fill
            priority
            sizes="(max-width: 1320px) 100vw, 1240px"
          />
          <figcaption>{service.tags[0]}</figcaption>
        </figure>
      </section>

      <section id="how" className="section-wrap section-space scroll-mt-28" aria-labelledby="work-title">
        <div className="capabilities-head">
          <h2 id="work-title" className="section-title">
            What we work through with you.
          </h2>
          <p className="section-copy">
            Before the first contact is handled, we agree how the work runs,
            who owns each step and how quality is checked.
          </p>
        </div>
        <ul className="trio">
          {service.tasks.map((t) => (
            <li key={t}>
              <p>{t}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="measures ink-field on-ink" aria-labelledby="measures-title">
        <div className="section-wrap measures-grid">
          <div>
            <h2 id="measures-title" className="section-title">
              Measured, not promised.
            </h2>
            <p className="section-copy">
              We agree the measures that matter before delivery starts, then
              review them with you on a regular rhythm.
            </p>
            <p className="measures-note">
              Scope, access controls, service levels and reporting are agreed
              before delivery. These are planning measures, not performance
              guarantees.
            </p>
          </div>
          <ul className="measure-list">
            {service.measures.map((m) => (
              <li key={m}>
                {m}
                <span>Agreed with you</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WorkflowStory id="route" />

      <section className="section-wrap section-space" aria-labelledby="more-title">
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

      <CallToAction />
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
  return { props: { service: services.find((s) => s.slug === params.slug) } };
}
