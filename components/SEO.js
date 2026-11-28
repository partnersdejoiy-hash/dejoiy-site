import Head from "next/head";
import { useRouter } from "next/router";
const meta = {
  "/": [
    "Customer Experience & Business Operations",
    "DEJOIY Solutions: people-led customer experience, back-office operations and AI-assisted workflows, delivered with clear ownership and quality review.",
  ],
  "/services": [
    "Our BPO Services",
    "Explore customer experience, back-office, AI data operations, trust and safety, and business support services.",
  ],
  "/industries": [
    "Industry Solutions",
    "Explore how DEJOIY approaches customer support and operations across retail, technology, healthcare and other sectors.",
  ],
  "/about": [
    "About DEJOIY Solutions",
    "Meet the thinking behind DEJOIY: people-led service and technology-enabled business operations.",
  ],
  "/our-people": [
    "Our People",
    "Meet the DEJOIY team behind customer experience, business operations and digital delivery.",
  ],
  "/insights": [
    "Operations Insights",
    "Practical guides to customer experience, AI-assisted operations and quality review.",
  ],
  "/case-studies": [
    "Delivery Examples",
    "Explore illustrative delivery scenarios and the measures used to evaluate operational quality.",
  ],
  "/careers": [
    "Careers",
    "Explore roles at DEJOIY and register your interest in customer experience and operations opportunities.",
  ],
  "/contact": [
    "Contact Our Team",
    "Discuss your customer support, back-office or AI operations requirements with DEJOIY.",
  ],
  "/trust": [
    "Trust Centre",
    "How DEJOIY Solutions handles confidentiality, access, data, quality, human review and escalation.",
  ],
  "/employee-verification": [
    "Employee Verification",
    "Submit an authorised employment verification request to DEJOIY.",
  ],
};
export default function SEO({ title, description, noindex = false }) {
  const router = useRouter();
  const fallback = meta[router.pathname] || [
    "Business Operations",
    "People-led service and technology-enabled business operations from DEJOIY Solutions.",
  ];
  const t = `${title || fallback[0]} | DEJOIY Solutions`;
  const d = description || fallback[1];
  const canonical =
    "https://solutions.dejoiy.com" + router.asPath.split("?")[0].split("#")[0];
  return (
    <Head>
      <title>{t}</title>
      <meta name="description" content={d} key="description" />
      <link rel="canonical" href={canonical} key="canonical" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <meta name="theme-color" content="#FFFDF5" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:title" content={t} key="og:title" />
      <meta property="og:description" content={d} key="og:description" />
      <meta property="og:url" content={canonical} key="og:url" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="DEJOIY Solutions" />
      <meta
        property="og:image"
        content="https://solutions.dejoiy.com/favicon.png"
      />
      <meta name="twitter:card" content="summary" />
      {noindex && <meta name="robots" content="noindex,follow" key="robots" />}
    </Head>
  );
}
