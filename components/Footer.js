import Link from "next/link";
import { mediaCredits } from "../data/media";
import { services } from "../data/services";

const groups = [
  {
    title: "Services",
    links: services.map((s) => [s.title, `/services/${s.slug}`]),
  },
  {
    title: "Company",
    links: [
      ["About DEJOIY Solutions", "/about"],
      ["Our people", "/our-people"],
      ["Careers", "/careers"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Explore",
    links: [
      ["Services", "/services"],
      ["Industries", "/industries"],
      ["Case studies", "/case-studies"],
      ["Trust Centre", "/trust"],
      ["Resource library", "/resources"],
      ["Insights", "/insights"],
    ],
  },
  {
    title: "Help",
    links: [
      ["Help & documents", "/help"],
      ["Employee documents", "/employee-documents"],
      ["Employee verification", "/employee-verification"],
      ["Track a request", "/help/track"],
    ],
  },
  {
    title: "DEJOIY network",
    links: [
      ["dejoiy.co.in", "https://www.dejoiy.co.in"],
      ["Marketplace", "https://www.dejoiy.com"],
      ["Dmail", "https://mail.dejoiy.com"],
      ["Joi AI", "https://joi-ai.dejoiy.com"],
    ],
  },
];

const external = (href) => href.startsWith("http");

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="section-wrap">
        <div className="foot-top">
          <div>
            <Link href="/" aria-label="DEJOIY Solutions home" className="foot-brand">
              <img src="/brand/dejoiy-wordmark.svg" width="476" height="150" alt="" />
            </Link>
            <p className="foot-about">
              DEJOIY Solutions: people-led service and technology-enabled
              operations, built around your customers.
            </p>
            <a className="gz-link" href="mailto:hello@corp.dejoiy.com">
              hello@corp.dejoiy.com
            </a>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <h2>{g.title}</h2>
              <ul>
                {g.links.map(([label, href]) => (
                  <li key={href}>
                    {external(href) ? (
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {label}
                      </a>
                    ) : (
                      <Link href={href}>{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="foot-credits">
          Photographs and video are licensed stock from{" "}
          <a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer">
            Pexels
          </a>{" "}
          by {mediaCredits.join(", ")}. They show the kind of work we do, not
          DEJOIY staff, offices or clients.
        </p>
        <p className="foot-name" aria-hidden="true">
          DEJOIY <span>Solutions</span>
        </p>
        <div className="foot-bottom">
          <span>
            © {new Date().getFullYear()} DEJOIY India Private Limited. All
            rights reserved.
          </span>
          <nav aria-label="Legal" className="foot-legal">
            <a href="https://www.dejoiy.co.in/terms">Terms</a>
            <a href="https://www.dejoiy.co.in/privacy">Privacy</a>
            <a href="https://www.dejoiy.co.in/legal#business">Business rules</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
