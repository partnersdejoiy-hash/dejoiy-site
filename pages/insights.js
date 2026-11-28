import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import InsightCard from "../components/InsightCard";
import { insights } from "../data/insights";
import Backdrop from "../components/Backdrop";
const topics = ["All", ...new Set(insights.map((a) => a.category))];
export default function Insights() {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("All");
  const filtered = topic !== "All" || search.trim();
  const items = insights.filter(
    (a) =>
      (topic === "All" || a.category === topic) &&
      `${a.title} ${a.excerpt}`.toLowerCase().includes(search.trim().toLowerCase()),
  );
  const [lead, ...rest] = filtered ? [null, ...items] : items;
  return (
    <>
      <section className="stage-hero" data-stock="purple" data-cinema>
        <Backdrop photo="insights" priority />
        <div className="section-wrap">
          <h1>
            Better questions.
            <br />
            Better operations.
          </h1>
          <p className="stage-sub">Practical guides from the operations floor.</p>
          <p className="lede">
            Customer experience, AI-assisted workflows and thoughtful service
            delivery, written for the people who run them.
          </p>
        </div>
      </section>

      <section className="section-wrap pb-24" style={{ paddingTop: "clamp(56px, 7vw, 104px)" }}>
        {lead && (
          <Link href={`/insights/${lead.slug}`} className="feature mb-16">
            <div className="feature-media">
              <Image src={lead.image} alt="" fill priority sizes="(max-width: 900px) 100vw, 60vw" />
            </div>
            <div className="feature-body">
              <div>
                <span className="chip">{lead.category}</span>
                <h2>{lead.title}</h2>
                <p>{lead.excerpt}</p>
              </div>
              <span className="docket-go">
                Read article <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </div>
          </Link>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div role="group" aria-label="Filter insights" className="filters">
            {topics.map((t) => (
              <button aria-pressed={topic === t} key={t} onClick={() => setTopic(t)}>
                {t}
              </button>
            ))}
          </div>
          <label className="help-search max-w-sm w-full">
            <span className="sr-only">Search insights</span>
            <input
              type="search"
              placeholder="Search articles"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
        </div>
        <p className="text-sm text-ink-2 mb-6" aria-live="polite">
          {items.length} {items.length === 1 ? "article" : "articles"}
          {topic !== "All" ? ` in ${topic}` : ""}
        </p>
        {!items.length && (
          <div className="help-empty mb-6">
            <p>No articles match your search.</p>
            <button
              className="button-secondary mt-4"
              onClick={() => {
                setSearch("");
                setTopic("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((a, i) => (
            <InsightCard key={a.slug} {...a} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
