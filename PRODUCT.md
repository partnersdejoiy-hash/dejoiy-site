# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Business decision-makers (operations, customer-experience, trust & safety and support leaders) evaluating an outsourcing / BPO partner for customer care, back-office and AI-data work. They compare partners, look for credibility and clarity, then start a conversation.
- Job seekers exploring roles and applying (careers).
- Employees and former employees requesting employment documents or verification (help & documents, verification flows).
- Approved DEJOIY staff reviewing document requests (private, allowlisted).

## Product Purpose

solutions.dejoiy.com is the public website of **DEJOIY Solutions**, the business-services (BPO, customer experience and AI-assisted operations) arm of DEJOIY India Private Limited, New Delhi. It explains what DEJOIY Solutions does, earns trust, and turns qualified visitors into consultation enquiries. It also hosts careers, help & documents, and employment verification flows that must keep working. Success: a business visitor understands the services within seconds, trusts the company, and submits a real enquiry.

## Positioning

People-led, technology-enabled operations: human judgment stays in the loop while process and automation do the heavy lifting. Tagline direction from the owner: "Good business. Great humans."

## Operating Context

- Enquiries go through `/api/contact` (Resend email delivery, validated server-side). The UI reports acceptance for delivery only when the API succeeds.
- Careers applications via `/api/careers`; verification via `/api/employee-verification`; document portal under `/help`, `/employee-documents`, `/staff/documents` (disabled until configured).
- Legal pages redirect to dejoiy.co.in. The DEJOIY corporate site is dejoiy.co.in.
- Deployed on Vercel project `dejoiy-site` from GitHub `partnersdejoiy-hash/dejoiy-site`; `main` deploys to production. Redesign changes go to a preview branch first and are merged only after owner approval.

## Capabilities and Constraints

- Stack: Next.js 14 Pages Router, React 18, JavaScript, Tailwind 3, Framer Motion, three.js, GSAP, Lenis. Keep the existing stack; no TypeScript migration.
- Services offered (confirmed by owner, keep exactly these eight): Customer Experience, Back Office Operations, AI Data Operations, Trust & Safety, Content Moderation, Sales Support, AI Model Training, Financial Compliance Support. Do not add services that are not offered.
- Industries currently listed: Retail & eCommerce, Technology, Healthcare, Financial Services, Travel & Logistics, Social Media, Gaming, Education. The owner's team also runs a UK insurance customer-retention process.
- All routes, forms, APIs, the document portal and the Joi guide script must keep working.

## Brand Commitments

- Name: **DEJOIY Solutions**. Shown as the original DEJOIY wordmark (`public/brand/dejoiy-wordmark.svg`, never recoloured, cropped or redrawn) followed by the word "Solutions"; titles and metadata use "DEJOIY Solutions".
- Personality (owner brief): joyful, human-first, innovative, confident, professional, globally ambitious, technology-enabled, customer-centric.
- Signature colour DEJOIY Yellow `#FFD23F`, used strategically, not everywhere. Owner palette: Deep Enterprise Navy `#172554`, Charcoal `#111827`, Warm White `#FFFDF5`, Purple `#7C3AED`, Orange `#F97316`, Mint `#A7F3D0`, Sky Blue `#38BDF8`.
- Benchmarks for quality only (never copied): Amazon Business for clarity and enterprise usability; Admiral Group for customer-centric credibility.
- Signature visual named the **DEJOIY Joy Orbit**: people, customers, technology, operations and growth connected.

## Evidence on Hand

- Real photos: team/employee photos (`public/employees/`), industry and service photos (`public/industries/`, `public/services/`), insight article images.
- Written content: service pages (`data/services.js`), insights incl. explicitly illustrative delivery examples (`data/insights.js`), jobs, resources, help FAQs.
- Absent and must not be fabricated: client logos, testimonials, statistics, certifications, verified case-study outcomes, office locations. Case studies use the illustrative template, clearly labelled.

## Product Principles

1. Truth over polish: never claim clients, numbers, certifications or results that are not verified.
2. Clarity first: a buyer should know what DEJOIY Solutions does and how to start within one screen.
3. Humans in the loop: show people and judgment alongside technology.
4. Keep everything that works: forms, portals and routes are product, not decoration.

## Accessibility & Inclusion

Respect `prefers-reduced-motion`; keyboard navigation and visible focus states; accessible form errors; no heavy 3D on mobile.
