import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SEO from "../../components/SEO";
import InsightCard from "../../components/InsightCard";
import { insights } from "../../data/insights";

const anchor = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function Article({ article }) {
  const related = insights.filter((a) => a.slug !== article.slug).slice(0, 3);
  return (
    <>
      <SEO title={article.title} description={article.excerpt} />
      <header className="article-hero">
        <div className="section-wrap">
          <Link href="/insights" className="stage-kicker-link">
            <ArrowLeft size={16} aria-hidden="true" /> All insights
          </Link>
          <div className="article-meta">
            <span className="chip">{article.category}</span>
            {article.illustrative && (
              <span className="chip" data-tone="purple">
                Illustrative example
              </span>
            )}
          </div>
          <h1>{article.title}</h1>
          <p className="lede">{article.excerpt}</p>
        </div>
      </header>
      <div className="section-wrap">
        <figure className="wide-photo">
          <Image src={article.image} alt="" fill priority sizes="(max-width: 1320px) 100vw, 1240px" />
        </figure>
      </div>
      <article className="section-wrap article-layout pb-24">
        <aside className="article-aside" aria-label="In this article">
          <strong>In this article</strong>
          <nav>
            {article.sections.map(([title]) => (
              <a key={title} href={`#${anchor(title)}`}>
                {title}
              </a>
            ))}
          </nav>
        </aside>
        <div className="article-prose">
          {article.illustrative && (
            <p className="notice" style={{ marginTop: 0, marginBottom: "3rem" }}>
              Illustrative delivery example. This is not a client testimonial or
              a claim of achieved results.
            </p>
          )}
          {article.sections.map(([title, body]) => (
            <section key={title}>
              <h2 id={anchor(title)}>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
          <div className="consult-form mt-16" style={{ background: "var(--yellow-soft)", boxShadow: "none" }}>
            <h2 className="text-2xl font-semibold m-0">Want this approach for your business?</h2>
            <p className="text-ink-2 mt-3">
              Tell us about your customers and processes. We’ll work through
              the right approach with you.
            </p>
            <Link href="/contact" className="button-primary mt-6">
              Talk to DEJOIY <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
      <section className="section-wrap pb-24" aria-labelledby="related-title">
        <h2 id="related-title" className="section-title mb-10">
          Keep reading.
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {related.map((a, i) => (
            <InsightCard key={a.slug} {...a} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
export function getStaticPaths() {
  return {
    paths: insights.map((a) => ({ params: { slug: a.slug } })),
    fallback: false,
  };
}
export function getStaticProps({ params }) {
  return { props: { article: insights.find((a) => a.slug === params.slug) } };
}
