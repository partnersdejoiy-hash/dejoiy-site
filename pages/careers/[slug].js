import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import SEO from "../../components/SEO";
import ApplicationForm from "../../components/ApplicationForm";
import { jobs } from "../../data/jobs";
import Backdrop from "../../components/Backdrop";
const general = {
  slug: "general-interest",
  title: "General application",
  dept: "Careers",
  location: "Discuss with our team",
  description:
    "Tell us about your skills and the kind of work you would like to do at DEJOIY.",
  responsibilities: ["Share your relevant experience and interests."],
  skills: ["Describe the strengths you would bring to the team."],
};
export default function Role({ job }) {
  return (
    <>
      <SEO title={job.title + " — Careers"} description={job.description} />
      <section className="stage-hero" data-stock="mint" data-cinema>
        <Backdrop photo="careers" priority />
        <div className="section-wrap">
          <Link href="/careers#roles" className="stage-kicker-link">
            <ArrowLeft size={16} aria-hidden="true" /> All roles
          </Link>
          <h1>{job.title}</h1>
          <p className="lede" style={{ marginTop: "1.5rem" }}>
            {job.description}
          </p>
          <div className="article-meta mt-8">
            <span className="chip" style={{ background: "#fff" }}>{job.dept}</span>
            <span className="chip" style={{ background: "#fff" }}>{job.location}</span>
            <span className="chip" style={{ background: "#fff" }}>Register your interest</span>
          </div>
        </div>
      </section>
      <div className="section-wrap grid lg:grid-cols-12 gap-12 lg:gap-16 pb-24" style={{ paddingTop: "clamp(56px, 7vw, 104px)" }}>
        <div className="lg:col-span-5 article-prose">
          {[
            ["What the work involves", job.responsibilities],
            ["What you bring", job.skills],
          ].map(([title, items]) => (
            <section key={title}>
              <h2>{title}</h2>
              <ul className="list-none !p-0 mt-6 space-y-4">
                {items.map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check size={20} className="mt-1 shrink-0 text-ink" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="notice mt-12" style={{ background: "var(--mint-soft)" }}>
            This form registers your interest. Our team will review your
            application against relevant opportunities and confirm the role
            details directly.
          </p>
        </div>
        <div className="lg:col-span-7">
          <div className="consult-form lg:sticky lg:top-28">
            <div className="consult-form-head">
              <h2 className="text-2xl font-semibold m-0">Introduce yourself</h2>
            </div>
            <ApplicationForm role={job.title} />
          </div>
        </div>
      </div>
    </>
  );
}
export function getStaticPaths() {
  return {
    paths: [...jobs, general].map((j) => ({ params: { slug: j.slug } })),
    fallback: false,
  };
}
export function getStaticProps({ params }) {
  return {
    props: { job: [...jobs, general].find((j) => j.slug === params.slug) },
  };
}
