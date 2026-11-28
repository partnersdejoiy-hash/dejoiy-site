import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import JobListings from "../components/JobListings";

export default function Careers() {
  return (
    <>
      <section className="stage-hero" data-stock="mint">
        <div className="section-wrap stage-hero-grid">
          <div>
            <h1>
              Good work starts
              <br />
              with good people.
            </h1>
            <p className="stage-sub">Careers at DEJOIY Solutions.</p>
            <p className="lede">
              Bring your curiosity, care and problem-solving skills to customer
              experience and business operations.
            </p>
            <div className="hero-actions">
              <a href="#roles" className="button-primary">
                See roles
              </a>
              <Link href="/careers/general-interest" className="button-secondary">
                Send a general application
              </Link>
            </div>
          </div>
          <figure className="why-photo m-0" style={{ aspectRatio: "1 / 1" }}>
            <Image
              src="/brand/careers-hero.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 900px) 100vw, 40vw"
            />
          </figure>
        </div>
      </section>

      <section className="section-wrap" style={{ paddingTop: "clamp(64px, 8vw, 120px)" }} aria-labelledby="values-title">
        <h2 id="values-title" className="section-title mb-12">
          How we like to work.
        </h2>
        <ul className="trio">
          <li>
            <p>People first.</p>
            <small>Listen carefully, communicate clearly and make every interaction count.</small>
          </li>
          <li>
            <p>Learn through the work.</p>
            <small>Build process knowledge through feedback, collaboration and practice.</small>
          </li>
          <li>
            <p>Own the outcome.</p>
            <small>Bring care to the details and take responsibility for the next step.</small>
          </li>
        </ul>
      </section>

      <section id="roles" className="section-wrap section-space scroll-mt-28" aria-labelledby="roles-title">
        <div className="capabilities-head">
          <h2 id="roles-title" className="section-title">
            Roles we hire for.
          </h2>
          <p className="section-copy">
            Explore a role and register your interest. Availability, location,
            compensation and working arrangements are confirmed by our team
            during recruitment.
          </p>
        </div>
        <JobListings />
        <p className="mt-8 text-ink-2">
          Have another skill to share?{" "}
          <Link className="text-link" href="/careers/general-interest">
            Send a general application
          </Link>
        </p>
      </section>

      <section className="section-wrap section-space pb-24" aria-labelledby="hire-title">
        <WorkflowSteps />
      </section>
    </>
  );
}

function WorkflowSteps() {
  const steps = [
    ["Apply", "Choose a role or send a general application with your CV."],
    ["Review", "Our team reviews your application against current opportunities."],
    ["Talk", "If there is a fit, we contact you to discuss the role and details."],
    ["Confirm", "Location, pay and working arrangements are confirmed in writing."],
  ];
  return (
    <>
      <h2 id="hire-title" className="section-title mb-10">
        What happens after you apply.
      </h2>
      <ol className="route">
        {steps.map(([stage, text]) => (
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
      <Link href="/help" className="button-secondary mt-10">
        Questions about applying? <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </>
  );
}
