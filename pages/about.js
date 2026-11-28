import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import WorkflowStory from "../components/WorkflowStory";
import CallToAction from "../components/CallToAction";

const principles = [
  [
    "People",
    "yellow",
    "Empathy and judgment matter.",
    "We build workflows around the people delivering the service and the people receiving it.",
  ],
  [
    "Process",
    "sky",
    "Clarity makes good work repeatable.",
    "Clear roles, documented decisions and thoughtful handoffs make an operation easier to run and improve.",
  ],
  [
    "Technology",
    "mint",
    "Tools should support the work.",
    "Automation helps where it fits. Human review stays in the plan wherever context and judgment are needed.",
  ],
];

const network = [
  ["DEJOIY corporate", "dejoiy.co.in", "https://www.dejoiy.co.in"],
  ["Marketplace", "dejoiy.com", "https://www.dejoiy.com"],
  ["Dmail", "mail.dejoiy.com", "https://mail.dejoiy.com"],
  ["Joi AI", "joi-ai.dejoiy.com", "https://joi-ai.dejoiy.com"],
];

export default function About() {
  return (
    <>
      <section className="stage-hero" data-stock="yellow">
        <div className="section-wrap stage-hero-grid">
          <div>
            <h1>
              Good business.
              <br />
              Great humans.
            </h1>
            <p className="stage-sub">
              DEJOIY Solutions is the business-services team of DEJOIY.
            </p>
            <p className="lede">
              We bring customer experience, business process support and
              AI-assisted operations together, and give people the process,
              context and tools to deliver better service.
            </p>
          </div>
          <figure className="why-photo m-0" style={{ aspectRatio: "4 / 4.4" }}>
            <Image
              src="/services/customer-experience.jpg"
              alt="Support specialists with headsets working together"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 40vw"
            />
            <figcaption>Human connection at the heart of the work</figcaption>
          </figure>
        </div>
      </section>

      <section className="section-wrap section-space">
        <p className="statement">
          Behind every good customer experience is a <mark>human connection</mark>,
          a clear process and the right tool at the right moment.
        </p>
      </section>

      <section className="section-wrap section-space" aria-labelledby="principles-title">
        <h2 id="principles-title" className="section-title mb-12">
          What we build on.
        </h2>
        <ul className="panels">
          {principles.map(([word, stock, title, text]) => (
            <li key={word} className="panel" data-stock={stock}>
              <span className="panel-word">{word}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <WorkflowStory />

      <section className="section-wrap section-space" aria-labelledby="facts-title">
        <div className="capabilities-head">
          <h2 id="facts-title" className="section-title">
            The company behind the work.
          </h2>
          <p className="section-copy">
            DEJOIY Solutions is part of DEJOIY India Private Limited, the
            company that also runs the DEJOIY marketplace and products.
          </p>
        </div>
        <dl className="facts">
          <div>
            <dt>Company</dt>
            <dd>DEJOIY India Private Limited</dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>New Delhi, India</dd>
          </div>
          <div>
            <dt>Directors</dt>
            <dd>Jyoti Sharma and Anil Sharma</dd>
          </div>
          <div>
            <dt>Services</dt>
            <dd>
              <Link href="/services" className="text-link">
                Eight business services
              </Link>
            </dd>
          </div>
        </dl>
      </section>

      <section className="section-wrap section-space" aria-labelledby="network-title">
        <div className="rail-head">
          <h2 id="network-title" className="section-title">
            Part of the DEJOIY network.
          </h2>
          <Link href="/our-people" className="button-secondary">
            Meet our people <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <ul className="also-links">
          {network.map(([name, host, href]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <strong>{name}</strong>
                <span>{host}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <CallToAction />
    </>
  );
}
