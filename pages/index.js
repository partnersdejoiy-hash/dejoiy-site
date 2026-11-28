import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import JoyOrbit from "../components/JoyOrbit";
import ServiceCard from "../components/ServiceCard";
import WorkflowStory from "../components/WorkflowStory";
import ContactForm from "../components/ContactForm";
import { services } from "../data/services";
import { industries } from "../data/industries";
import { insights } from "../data/insights";

const reasons = [
  [
    "Human-first service",
    "Trained people handle the moments that need empathy and judgment, with clear ownership of every request.",
  ],
  [
    "Operational discipline",
    "Documented processes, agreed handoffs and escalation paths, so work does not fall between teams.",
  ],
  [
    "Technology where it helps",
    "Automation and AI support the work; human review stays in the plan wherever context matters.",
  ],
  [
    "Quality you can review",
    "Shared scorecards, sampling and regular calibration, reported in terms you agree up front.",
  ],
  [
    "Room to grow",
    "Start with one process or channel, prove it, then extend the operation as your needs change.",
  ],
  [
    "Built around your customers",
    "Your policies, tone and customer journeys shape the delivery, not a generic script.",
  ],
];

export default function Home() {
  const example = insights.find((a) => a.illustrative);
  return (
    <>
      <section className="home-hero">
        <div className="section-wrap home-hero-grid">
          <div>
            <h1>
              <span>Good business.</span>
              <span>
                Great <span className="joy">humans.</span>
              </span>
            </h1>
            <p className="hero-sub">Your business deserves better operations.</p>
            <p className="lede">
              People-led. Technology-enabled. DEJOIY Solutions helps businesses
              deliver exceptional customer experiences and smarter operational
              outcomes.
            </p>
            <div className="hero-actions">
              <Link href="#consultation" className="button-primary">
                Talk to DEJOIY <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link href="#capabilities" className="button-secondary">
                Explore our capabilities
              </Link>
            </div>
            <ul className="hero-values" aria-label="How we work">
              <li>Human-first</li>
              <li>Clear ownership</li>
              <li>Quality reviewed</li>
              <li>AI with human judgment</li>
            </ul>
          </div>
          <JoyOrbit />
        </div>
      </section>

      <section id="capabilities" className="section-wrap section-space scroll-mt-28">
        <div className="capabilities-head">
          <h2 className="section-title">
            Eight services.
            <br />
            One accountable partner.
          </h2>
          <p className="section-copy">
            From the first customer conversation to the back-office work behind
            it, every service runs with an owner, a playbook and a quality
            review.
          </p>
        </div>
        <ul className="docket-rack">
          {services.map((s) => (
            <li key={s.slug}>
              <ServiceCard slug={s.slug} />
            </li>
          ))}
        </ul>
        <div className="docket-rack-end" aria-hidden="true" />
      </section>

      <section className="industries ink-field on-ink" aria-labelledby="industries-title">
        <div className="section-wrap industries-grid">
          <div>
            <h2 id="industries-title" className="section-title">
              Support shaped by your industry.
            </h2>
            <p className="section-copy">
              Every sector has its own policies, peaks and sensitive moments.
              We build the workflow around yours.
            </p>
            <p className="industries-note">
              <Link href="/industries" className="text-link">
                See how we work by industry
              </Link>
            </p>
          </div>
          <ul className="industry-list">
            {industries.map((ind) => (
              <li key={ind.title}>
                <Link href="/industries">
                  <span className="industry-thumb">
                    <Image src={ind.image} alt="" fill sizes="68px" />
                  </span>
                  <span>
                    <strong>{ind.title}</strong>
                    <small>{ind.short}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WorkflowStory />

      <section className="section-wrap section-space" aria-labelledby="why-title">
        <div className="why-grid">
          <figure className="why-photo m-0">
            <Image
              src="/services/back-office.jpg"
              alt="An operations specialist reviewing records across two screens"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <figcaption>Careful work, reviewed twice</figcaption>
          </figure>
          <div>
            <h2 id="why-title" className="section-title">
              Why businesses choose DEJOIY.
            </h2>
            <p className="section-copy">
              Good operations are mostly invisible: the right person, the right
              information and a clear next step, every time.
            </p>
            <ul className="why-list">
              {reasons.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {example && (
        <section className="section-wrap section-space" aria-labelledby="case-title">
          <div className="section-heading-row">
            <h2 id="case-title" className="section-title">
              Case studies, one file at a time.
            </h2>
            <p className="section-copy">
              Verified client results will be published here only with
              approval. Until then, this example shows how we plan and measure
              a delivery.
            </p>
          </div>
          <article className="case-file">
            <div className="case-file-media">
              <Image
                src={example.image}
                alt="A warehouse team sorting orders and returns"
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
              />
            </div>
            <div className="case-file-body">
              <span className="case-flag">Illustrative example, not a client engagement</span>
              <h3>{example.title}</h3>
              <dl className="case-fields">
                <div>
                  <dt>Challenge</dt>
                  <dd>
                    Order-status, return and refund queries arrive through
                    separate channels and customers repeat themselves.
                  </dd>
                </div>
                <div>
                  <dt>Approach</dt>
                  <dd>
                    Group contacts by reason, map order and return policies,
                    agree handoffs, then pilot with a small team.
                  </dd>
                </div>
                <div>
                  <dt>What we measure</dt>
                  <dd>
                    Repeat contacts, resolution time and quality against a
                    baseline agreed before launch.
                  </dd>
                </div>
              </dl>
              <Link href={`/insights/${example.slug}`} className="button-secondary">
                Read the full example <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </section>
      )}

      <section id="consultation" className="consult scroll-mt-20" aria-labelledby="consult-title">
        <div className="section-wrap consult-grid">
          <div>
            <h2 id="consult-title">Talk to DEJOIY.</h2>
            <p className="lede">
              Tell us about the customers you serve and the work you want to
              improve. A member of our team will reply to discuss the right
              approach.
            </p>
            <ul className="consult-points">
              {[
                "A conversation about your goals, not a sales script",
                "A suggested scope you can start small with",
                "Clear next steps, owners and measures",
              ].map((p) => (
                <li key={p}>
                  <Check size={20} aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="consult-mail">
              Prefer email?{" "}
              <a className="text-link" href="mailto:hello@corp.dejoiy.com">
                hello@corp.dejoiy.com
              </a>
            </p>
          </div>
          <div className="consult-form">
            <div className="consult-form-head">
              <h3>Business enquiry</h3>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="also" aria-labelledby="also-title">
        <div className="section-wrap also-grid">
          <h2 id="also-title">Here for something else?</h2>
          <ul className="also-links">
            {[
              ["Careers", "Explore roles and apply", "/careers"],
              ["Employee documents", "Letters and records", "/employee-documents"],
              ["Verification", "Confirm employment", "/employee-verification"],
              ["Help & Docs", "Answers and guides", "/help"],
            ].map(([t, d, href]) => (
              <li key={href}>
                <Link href={href}>
                  <strong>{t}</strong>
                  <span>{d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
