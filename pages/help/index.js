import { useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowUpRight,
  FileCheck2,
  Mail,
  ClipboardCheck,
} from "lucide-react";
import SEO from "../../components/SEO";
import HelpRoutes from "../../components/HelpRoutes";
import { helpFAQs } from "../../data/help";
import Backdrop from "../../components/Backdrop";
export default function Help() {
  const [query, setQuery] = useState("");
  const faqs = helpFAQs.filter((f) =>
    `${f.question} ${f.answer} ${f.category}`
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  );
  return (
    <>
      <SEO
        title="Help & Documents"
        description="Find the right team, request employee documents, check verification requirements and explore DEJOIY guides."
      />
      <section className="stage-hero" data-stock="yellow" data-cinema>
        <Backdrop photo="help" priority />
        <div className="section-wrap stage-hero-grid">
          <div>
            <h1>
              Good support starts
              <br />
              with a clear next step.
            </h1>
            <p className="stage-sub">Help & Docs from DEJOIY Solutions.</p>
            <p className="lede">
              Here for your business. Here for your career. Here when you need
              a little help.
            </p>
            <div className="hero-actions">
              <a href="#find-help" className="button-primary">
                Find the right team <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <Link href="/help/track" className="button-secondary">
                Track a request
              </Link>
            </div>
          </div>
          <div className="ticket" aria-hidden="true" style={{ "--tear": "78%" }}>
            <div className="ticket-top">
              <div className="ticket-ref">
                <span>Your request</span>
                <strong>3 steps</strong>
              </div>
              <ul className="list-none p-0 m-0 mt-6 grid gap-5">
                {[
                  [Mail, "Choose your request", "Find the right place to start."],
                  [ClipboardCheck, "Know what to prepare", "See exactly what the team needs."],
                  [FileCheck2, "Get the right next step", "Clear guidance throughout."],
                ].map(([Icon, title, text]) => (
                  <li key={title} className="flex gap-4 items-start">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow-soft">
                      <Icon size={18} />
                    </span>
                    <span>
                      <strong className="block font-semibold">{title}</strong>
                      <span className="text-ink-2 text-sm">{text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ticket-bottom">
              <span className="ticket-status">No account needed</span>
            </div>
          </div>
        </div>
      </section>
      <section id="find-help" className="section-wrap pb-16 scroll-mt-28" style={{ paddingTop: "clamp(64px, 8vw, 120px)" }}>
        <div className="capabilities-head">
          <h2 className="section-title">What brings you here?</h2>
          <p className="section-copy">
            Four clear paths to the right team. Less searching, more moving
            forward.
          </p>
        </div>
        <HelpRoutes />
      </section>
      <section className="section-wrap help-faq-section">
        <div>
          <h2 className="section-title mt-4">
            A few things
            <br />
            you might be asking.
          </h2>
          <p className="section-copy">Find a quick answer before you start.</p>
          <label className="help-search">
            <Search size={19} aria-hidden="true" />
            <span className="sr-only">Search help topics</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search letters, careers, privacy…"
              type="search"
            />
          </label>
          <p className="text-xs text-ink-2 mt-3" aria-live="polite">
            {faqs.length} matching topics
          </p>
        </div>
        <div className="help-faqs">
          {faqs.map((f) => (
            <details key={f.question}>
              <summary>
                {f.question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{f.answer}</p>
              {f.href && <Link href={f.href}>{f.label} ↗</Link>}
            </details>
          ))}
          {!faqs.length && (
            <div className="help-empty">
              <h3>No matching topics yet.</h3>
              <p>Try “letter” or “verification”, or contact our team.</p>
              <button
                className="button-secondary mt-4"
                onClick={() => setQuery("")}
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>
      <section className="section-wrap py-16">
        <div className="help-resource-banner">
          <div>
            <span className="eyebrow">Practical ideas. Open access.</span>
            <h2>
              Useful knowledge,
              <br />
              ready when you are.
            </h2>
            <p>Explore guides and checklists before your next conversation.</p>
          </div>
          <Link href="/resources" className="button-secondary">
            Visit the resource library <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
