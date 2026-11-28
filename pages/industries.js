import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import CallToAction from "../components/CallToAction";
import { industries } from "../data/industries";
import Backdrop from "../components/Backdrop";

export default function IndustriesPage() {
  return (
    <>
      <section className="stage-hero" data-stock="sky" data-cinema>
        <Backdrop photo="meet" priority />
        <div className="section-wrap">
          <h1>
            Your industry.
            <br />
            Your rules.
          </h1>
          <p className="stage-sub">Support shaped around the way your sector works.</p>
          <p className="lede">
            Every sector has its own policies, peaks and sensitive moments.
            DEJOIY Solutions builds the workflow, training and quality checks
            around yours, not the other way round.
          </p>
        </div>
      </section>

      <section className="section-wrap" style={{ paddingTop: "clamp(64px, 8vw, 120px)" }} aria-labelledby="adapt-title">
        <h2 id="adapt-title" className="section-title mb-12">
          What changes from sector to sector.
        </h2>
        <ul className="trio">
          <li>
            <p>Your policies become our playbook.</p>
            <small>Refunds, verification, escalation and tone, written down before go-live.</small>
          </li>
          <li>
            <p>Your peaks set the plan.</p>
            <small>Sales seasons, launches and incidents are planned for, not discovered.</small>
          </li>
          <li>
            <p>Sensitive moments get people.</p>
            <small>Health, money and safety questions route to trained, authorised reviewers.</small>
          </li>
        </ul>
      </section>

      <section className="section-wrap section-space" aria-labelledby="list-title">
        <h2 id="list-title" className="section-title mb-12">
          Where we work.
        </h2>
        <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 list-none p-0 m-0">
          {industries.map((industry) => (
            <li key={industry.slug}>
              <Link href={`/industries/${industry.slug}`} className="industry-card">
                <div className="industry-card-media" data-stock={industry.stock}>
                  {industry.image ? (
                    <Image fill sizes="(max-width: 768px) 100vw, 50vw" src={industry.image} alt="" className="object-cover" />
                  ) : (
                    <ShieldCheck size={64} strokeWidth={1.2} aria-hidden="true" />
                  )}
                </div>
                <h3 className="mt-6 text-3xl font-semibold leading-tight tracking-tight m-0">
                  {industry.title}
                </h3>
                <p className="mt-2 text-lg font-semibold text-ink">{industry.short}</p>
                <p className="mt-2 text-lg text-ink-2 leading-relaxed max-w-xl">{industry.description}</p>
                <span className="docket-go mt-4">
                  Explore {industry.title} <ArrowUpRight size={17} aria-hidden="true" />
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
