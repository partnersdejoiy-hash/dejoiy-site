import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, Lock, UserCheck, KeyRound, MapPin } from "lucide-react";
import JoyOrbit from "../components/JoyOrbit";
import Backdrop from "../components/Backdrop";
import MotionToggle from "../components/MotionToggle";
import WorkflowStory from "../components/WorkflowStory";
import ContactForm from "../components/ContactForm";
import CaseFile from "../components/CaseFile";
import HelloFilm from "../components/HelloFilm";
import { services } from "../data/services";
import { industries } from "../data/industries";
import { insights } from "../data/insights";
import { photos } from "../data/media";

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

// Owner-confirmed commitments (see /trust). Never add claims here that are not in place.
const commitments = [
  [Lock, "NDA with every client"],
  [UserCheck, "Background-checked team"],
  [KeyRound, "Least-privilege access"],
  [MapPin, "Delivered from India"],
];
const rotating = ["customers", "policies", "orders", "tickets", "data", "content"];

export default function Home() {
  const example = insights.find((a) => a.illustrative);
  return (
    <>
      <section className="cine-hero" aria-labelledby="home-title">
        <Backdrop video="floor" priority position="60% center" />
        <div className="section-wrap cine-hero-inner">
          <h1 id="home-title">
            <span className="cine-line">Good business.</span>
            <span className="cine-line">
              Great <span className="joy">humans.</span>
            </span>
          </h1>
          <p className="cine-rotator">
            We look after your{" "}
            <span className="rotator" aria-hidden="true">
              <span className="rotator-track">
                {[...rotating, rotating[0]].map((w, i) => (
                  <span key={i}>{w}</span>
                ))}
              </span>
            </span>
            <span className="sr-only">{rotating.join(", ")}</span>
            <span className="cine-rotator-tail"> with care.</span>
          </p>
          <p className="cine-lede">
            People-led, technology-enabled operations for customer experience,
            back office, trust and AI work. Delivered from India.
          </p>
          <div className="hero-actions">
            <Link href="#consultation" className="button-primary">
              Discuss your business needs <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link href="#capabilities" className="button-ghost">
              Explore our services
            </Link>
          </div>
        </div>
        <MotionToggle />
        <div className="cine-proof">
          <ul className="section-wrap" aria-label="In place today">
            {commitments.map(([Icon, label]) => (
              <li key={label}>
                <Icon size={18} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {services.map((s) => (
                <span key={s.slug}>{s.title}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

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
        <ul className="svc-tiles">
          {services.map((s, i) => (
            <li key={s.slug} className={i === 0 ? "svc-tile is-wide" : "svc-tile"}>
              <Link href={`/services/${s.slug}`}>
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes={i === 0 ? "(max-width: 700px) 100vw, 50vw" : "(max-width: 700px) 100vw, 25vw"}
                />
                <span className="svc-tile-body">
                  <span className="svc-tile-code">DJS-{s.code}</span>
                  <strong>{s.title}</strong>
                  <span className="svc-tile-short">{s.short}</span>
                  <span className="svc-tile-go">
                    Explore <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="video-band" aria-labelledby="band-title">
        <Backdrop video="office" />
        <div className="section-wrap video-band-inner">
          <h2 id="band-title">
            Your customers won’t see us.
            <br />
            <span className="joy">They’ll feel the difference.</span>
          </h2>
          <p>
            Trained teams, documented processes and quality reviews you can
            read. The work stays quiet; the results don’t.
          </p>
          <div className="hero-actions">
            <Link href="/trust" className="button-primary">
              Visit the Trust Centre <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/about" className="button-ghost">
              About DEJOIY Solutions
            </Link>
          </div>
        </div>
      </section>

      <section className="orbit-section section-space" aria-labelledby="orbit-title">
        <div className="section-wrap orbit-grid">
          <div>
            <h2 id="orbit-title" className="section-title">
              Seven parts.
              <br />
              One orbit.
            </h2>
            <p className="section-copy">
              People, customers, operations, technology, AI, quality and growth
              move together around your business. Turn the orbit and pick a
              part to see how we connect it.
            </p>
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

      <HelloFilm />

      <section className="ind-rail-section" aria-labelledby="industries-title">
        <div className="section-wrap ind-rail-head">
          <h2 id="industries-title" className="section-title">
            Support shaped by your industry.
          </h2>
          <p className="section-copy">
            Every sector has its own policies, peaks and sensitive moments. We
            build the workflow around yours.{" "}
            <Link href="/industries" className="text-link">
              See all industries
            </Link>
          </p>
        </div>
        <ul className="ind-rail">
          {industries.map((ind) => (
            <li key={ind.slug}>
              <Link href={`/industries/${ind.slug}`}>
                <Image src={ind.image} alt="" fill sizes="(max-width: 700px) 78vw, 340px" />
                <span className="ind-card-body">
                  {ind.current && <span className="ind-live">Running today</span>}
                  <strong>{ind.title}</strong>
                  <small>{ind.short}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <WorkflowStory />

      <section className="section-wrap section-space" aria-labelledby="why-title">
        <div className="why-grid">
          <figure className="why-photo m-0">
            <Image
              src={photos.meet.src}
              alt={photos.meet.alt}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <figcaption>Every process has an owner and a review</figcaption>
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
          <CaseFile />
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
