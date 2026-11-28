import { useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, FileText, BookOpen } from "lucide-react";
import SEO from "../../components/SEO";
import { resources } from "../../data/resources";
import Backdrop from "../../components/Backdrop";
export default function Resources() {
  const [search, setSearch] = useState(""),
    [category, setCategory] = useState("All");
  const matches = resources.filter(
    (r) =>
      (category === "All" || r.category === category) &&
      `${r.title} ${r.description} ${r.category}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  return (
    <>
      <SEO
        title="Resource library"
        description="Open DEJOIY guides and downloadable checklists for BPO planning, service delivery and employee verification. No email required."
      />
      <section className="stage-hero" data-stock="purple" data-cinema>
        <Backdrop photo="back" priority />
        <div className="section-wrap">
          <h1>
            A little knowledge.
            <br />
            A better next move.
          </h1>
          <p className="stage-sub">Field notes, checklists and playbooks.</p>
          <p className="lede">
            Practical guides for better operations and clearer conversations.
            Read, save and share. No email, no account.
          </p>
        </div>
      </section>
      <section className="section-wrap pb-24" style={{ paddingTop: "clamp(56px, 7vw, 104px)" }}>
        <div className="resource-toolbar">
          <label className="help-search">
            <Search size={18} />
            <span className="sr-only">Search resources</span>
            <input
              type="search"
              placeholder="Find a guide or checklist…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <Link href="/insights" className="button-secondary">
            <BookOpen size={17} /> Explore articles
          </Link>
        </div>
        <div
          className="filters my-7"
          role="group"
          aria-label="Filter resources"
        >
          {["All", ...new Set(resources.map((r) => r.category))].map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="text-sm text-ink-2 mb-6" aria-live="polite">
          {matches.length} {matches.length === 1 ? "resource" : "resources"}{" "}
          available
        </p>
        <div className="resource-grid">
          {matches.map((r, i) => (
            <article className="resource-card" key={r.slug}>
              <div className="resource-cover" data-stock={["yellow", "sky", "mint"][i % 3]}>
                <FileText size={34} strokeWidth={1.4} aria-hidden="true" />
                <span>DEJOIY Field Notes</span>
              </div>
              <div className="p-6">
                <span className="eyebrow">{r.category}</span>
                <h2 className="text-xl font-semibold mt-4 leading-snug">
                  <Link href={`/resources/${r.slug}`}>{r.title}</Link>
                </h2>
                <p className="text-sm text-ink-2 mt-3 leading-relaxed">
                  {r.description}
                </p>
                <p className="text-xs text-ink-2 mt-6">
                  {r.minutes} min read · TXT · {(r.bytes / 1024).toFixed(1)} KB
                </p>
                <div className="resource-card-actions">
                  <Link href={`/resources/${r.slug}`}>
                    Preview guide <ArrowUpRight size={16} />
                  </Link>
                  <a href={`/resources/${r.filename}`} download>
                    Download TXT
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        {!matches.length && (
          <div className="help-empty">
            <h2 className="text-xl font-semibold">
              No guides match that search.
            </h2>
            <p>Try another topic or browse the full library.</p>
            <button
              className="button-secondary mt-5"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
        <div className="help-resource-banner mt-12">
          <div>
            <h2>Let’s talk about your operation.</h2>
            <p>
              Bring your questions. We’ll work through the next steps together.
            </p>
          </div>
          <Link href="/contact" className="button-primary">
            Start a conversation <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
