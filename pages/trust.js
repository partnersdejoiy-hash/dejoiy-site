import Link from "next/link";
import { ArrowUpRight, Check, FileSignature, UserCheck, KeyRound, MapPin } from "lucide-react";
import SEO from "../components/SEO";
import Backdrop from "../components/Backdrop";

// Confirmed by the owner (Nov 2026). Everything else on this page is described
// as agreed per engagement. Do not add certifications or audits unless verified.
const confirmed = [
  [FileSignature, "NDA with every client", "A confidentiality agreement is signed for every engagement before any client information is shared."],
  [UserCheck, "Background-checked staff", "Delivery team members are verified before they join."],
  [KeyRound, "Least-privilege access", "People get access only to the systems and data their task needs, inside the client’s tools."],
  [MapPin, "Delivered from India", "Our delivery team works from India, with coverage hours agreed to your customers’ time zones."],
];

const topics = [
  {
    id: "data",
    title: "Data handling",
    body: "We work inside your systems wherever possible, so your data stays where you keep it. What data the team can see, where it may be stored, how long it is kept and how it is returned or deleted at the end of the engagement are agreed with you in writing before work begins.",
  },
  {
    id: "confidentiality",
    title: "Confidentiality",
    body: "Every engagement starts with a signed NDA. Client information is used only for the agreed work, and is not shared with other clients or used for any other purpose.",
  },
  {
    id: "access",
    title: "Access control",
    body: "Access follows least privilege: each person gets only the systems and permissions their task needs, using accounts you provide or approve. Access is requested, reviewed with you and removed when someone leaves the work.",
  },
  {
    id: "quality",
    title: "Quality assurance",
    body: "Every service runs against a written playbook and a quality scorecard you agree. Work is sampled regularly, reviewers calibrate on difficult cases, and findings feed back into training and the playbook. Measures are planning measures agreed with you, not guarantees.",
  },
  {
    id: "human-review",
    title: "Human review",
    body: "People stay responsible for the work. Anything with financial, legal, safety or customer-status consequences is decided by someone with authority, and high-risk decisions stay with your authorised staff.",
  },
  {
    id: "ai",
    title: "AI-assisted operations",
    body: "Where AI or automation is used, it assists people rather than replacing their judgment. We agree with you which tools may be used on your data, and human review stays in place wherever context matters.",
  },
  {
    id: "escalation",
    title: "Escalation",
    body: "Each service has a written escalation path: from the person doing the work, to a team lead, to your named owner. Urgent risks such as harm to a person, legal threats or security concerns are escalated immediately.",
  },
  {
    id: "privacy",
    title: "Privacy",
    body: "Personal information is handled under the DEJOIY privacy policy and the data-processing terms agreed with each client. Visitors to this website can read how we handle their information in the privacy notice.",
    link: ["Read the privacy notice", "https://www.dejoiy.co.in/privacy"],
  },
  {
    id: "continuity",
    title: "Business continuity",
    body: "Cover arrangements, backup contacts and what happens during an outage are planned with you during scoping and written into the playbook, so the work has a clear plan when something goes wrong.",
  },
];

const responsibilities = [
  "Share the policies, scripts and rules the work must follow",
  "Provide and approve system access for the team",
  "Name an owner for decisions and escalations",
  "Agree the measures and review rhythm",
  "Tell us about changes to products, policies or volumes",
  "Make final decisions on high-risk cases",
];

export default function Trust() {
  return (
    <>
      <SEO
        title="Trust Centre"
        description="How DEJOIY Solutions handles confidentiality, access, data, quality, human review, AI-assisted work and escalation."
      />
      <section className="stage-hero" data-stock="paper" data-cinema>
        <Backdrop photo="trust" priority />
        <div className="section-wrap stage-hero-grid">
          <div>
            <h1>
              Trust is part
              <br />
              of the work.
            </h1>
            <p className="stage-sub">The DEJOIY Solutions Trust Centre.</p>
            <p className="lede">
              How we protect your information, control access, keep quality
              high and make sure people stay accountable. Plain answers, no
              badges we haven’t earned.
            </p>
            <div className="hero-actions">
              <a href="#topics" className="button-primary">
                Read the details
              </a>
              <Link href="/contact" className="button-secondary">
                Ask a security question
              </Link>
            </div>
          </div>
          <div className="ticket" aria-hidden="true" style={{ "--tear": "80%" }}>
            <div className="ticket-top">
              <div className="ticket-ref">
                <span>Trust file</span>
                <strong>4 confirmed</strong>
              </div>
              <ul className="list-none p-0 m-0 mt-6 grid gap-4">
                {confirmed.map(([Icon, title]) => (
                  <li key={title} className="flex gap-3 items-center font-semibold">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint">
                      <Icon size={17} />
                    </span>
                    {title}
                  </li>
                ))}
              </ul>
            </div>
            <div className="ticket-bottom">
              <span className="ticket-status">In place today</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap section-space" aria-labelledby="confirmed-title">
        <h2 id="confirmed-title" className="section-title mb-12">
          In place for every client.
        </h2>
        <ul className="confirmed">
          {confirmed.map(([Icon, title, text]) => (
            <li key={title}>
              <span className="confirmed-icon">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="confirmed-stamp" aria-label="Confirmed">
                Confirmed
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="topics" className="section-wrap section-space scroll-mt-28" aria-labelledby="topics-title">
        <div className="trust-layout">
          <aside className="article-aside" aria-label="Trust topics">
            <h2 id="topics-title" className="text-2xl font-semibold m-0">
              How we work
            </h2>
            <nav>
              {topics.map((t) => (
                <a key={t.id} href={`#${t.id}`}>
                  {t.title}
                </a>
              ))}
              <a href="#certifications">Certifications</a>
              <a href="#responsibilities">Client responsibilities</a>
            </nav>
          </aside>
          <div className="trust-topics">
            {topics.map((t) => (
              <section key={t.id} id={t.id} className="trust-topic">
                <h3>{t.title}</h3>
                <p>{t.body}</p>
                {t.link && (
                  <a className="text-link" href={t.link[1]}>
                    {t.link[0]}
                  </a>
                )}
              </section>
            ))}
            <section id="certifications" className="trust-topic">
              <h3>Certifications and audits</h3>
              <p>
                We only list certifications and audits we have actually been
                awarded, and we do not list any here today. If your procurement
                process needs specific standards, controls or a security
                questionnaire, ask us and we will answer in writing.
              </p>
            </section>
          </div>
        </div>
      </section>

      <section id="responsibilities" className="section-wrap section-space scroll-mt-28" aria-labelledby="resp-title">
        <div className="split">
          <div>
            <h2 id="resp-title" className="section-title">
              What we ask of clients.
            </h2>
            <p className="section-copy">
              Good governance is shared. These are the responsibilities we agree
              with every client at the start.
            </p>
          </div>
          <ul className="checklist">
            {responsibilities.map((r) => (
              <li key={r}>
                <Check size={20} aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="close-band on-ink">
        <div className="section-wrap close-band-row">
          <div>
            <h2>Have a security or procurement question?</h2>
            <p>
              Send us your questionnaire or requirements. We’ll answer in
              writing, and only with what is true today.
            </p>
          </div>
          <Link href="/contact" className="button-primary">
            Contact our team <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
