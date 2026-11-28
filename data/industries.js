import { photos } from "./media";
// Industry content describes how DEJOIY Solutions approaches each sector.
// It claims no clients or results. Only Insurance names a workflow the team
// runs today (confirmed by the owner); keep it free of client names.
export const industries = [
  {
    slug: "retail-ecommerce",
    title: "Retail & eCommerce",
    image: photos.retail.src,
    photo: "retail",
    stock: "yellow",
    short: "Orders, returns and refunds",
    description:
      "Customer support, returns, fraud review and digital commerce operations.",
    challenges: [
      ["Peaks you can see coming", "Sales events and festive seasons multiply contacts in days, not weeks."],
      ["Questions that repeat", "Where is my order, how do I return it, when is my refund — asked across every channel."],
      ["Money moments", "Refunds, chargebacks and suspicious orders need careful, documented decisions."],
    ],
    services: ["customer-experience", "back-office", "trust-safety"],
    workflows: [
      "Order-status, delivery and return queries across voice, chat and email",
      "Refund and replacement processing within your approval limits",
      "Order and payment review queues for suspected fraud",
      "Catalogue and listing data clean-up",
    ],
    governance: [
      "Refund and goodwill limits written into the playbook before go-live",
      "Agents work inside your order and helpdesk tools with the access they need",
      "Peak plans agreed ahead of each sales event",
    ],
    start: "Start with one contact reason, such as order status or returns, on one channel.",
  },
  {
    slug: "financial-services",
    title: "Financial Services",
    image: photos.finsvc.src,
    photo: "finsvc",
    stock: "sky",
    short: "Verification and compliance",
    description:
      "Compliance-aware operations, verification workflows and support services.",
    challenges: [
      ["Regulated conversations", "What can and cannot be said to a customer is defined by policy and regulation."],
      ["Documents everywhere", "Applications, proofs and verifications arrive incomplete and in many formats."],
      ["Exceptions that matter", "Anything unusual must reach an authorised decision maker, with a trail."],
    ],
    services: ["financial-compliance", "back-office", "customer-experience"],
    workflows: [
      "Document completeness and verification checks against your checklist",
      "Customer servicing queries within approved scripts and boundaries",
      "Exception routing to your authorised teams",
      "Data entry and reconciliation support",
    ],
    governance: [
      "Decisions stay with your authorised staff; we prepare and route",
      "Least-privilege access to the systems the work needs",
      "Checklists and approved wording reviewed with your compliance team",
    ],
    start: "Start with one document-check or servicing workflow and a written checklist.",
  },
  {
    slug: "insurance",
    title: "Insurance",
    image: photos.ins.src,
    photo: "ins",
    stock: "mint",
    short: "Renewals and customer retention",
    description:
      "Customer retention, renewal conversations and policy servicing support, delivered within the insurer’s scripts and rules.",
    current:
      "Our team supports customer retention and renewal conversations for UK insurance customers today, working inside the client’s mandatory scripts and processes.",
    challenges: [
      ["Customers deciding to leave", "Renewal and cancellation moments decide whether a customer stays."],
      ["Scripts that must be followed", "Regulated products mean conversations follow approved wording, every time."],
      ["Care with vulnerable customers", "Some conversations need extra care, clear escalation and a careful record."],
    ],
    services: ["customer-experience", "sales-support", "back-office"],
    workflows: [
      "Customer retention and renewal conversations on chat",
      "Policy servicing and mid-term change queries",
      "Cancellation handling within the insurer’s rules",
      "Call and chat notes recorded in the client’s systems",
    ],
    governance: [
      "Client-provided scripts are mandatory and followed as written",
      "Quality reviews check script adherence and customer outcome",
      "Escalation paths agreed for complaints and vulnerable customers",
    ],
    start: "Start with one renewal or retention queue, the client’s scripts and an agreed quality scorecard.",
  },
  {
    slug: "technology",
    title: "Technology",
    image: photos.tech.src,
    photo: "tech",
    stock: "purple",
    short: "Platform and product support",
    description:
      "Platform support, AI operations, QA workflows and enterprise assistance.",
    challenges: [
      ["Products that change weekly", "Releases change what customers ask and how agents should answer."],
      ["Technical and non-technical users", "The same product is used by beginners and administrators."],
      ["Data for AI", "Models need labelled, reviewed and evaluated data, at a steady quality."],
    ],
    services: ["customer-experience", "ai-data-operations", "ai-model-training"],
    workflows: [
      "Tier-one product and account support with clean handoffs to engineering",
      "Onboarding and how-to assistance",
      "Data annotation, validation and evaluation queues",
      "Help-centre article and macro upkeep",
    ],
    governance: [
      "Release notes feed the knowledge base before each launch",
      "Clear tiering: what we resolve and what we escalate",
      "Data handled inside your tools with access limited to the task",
    ],
    start: "Start with one support tier or one data queue, with written guidelines.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    image: photos.health.src,
    photo: "health",
    stock: "sky",
    short: "Careful, structured support",
    description:
      "Administrative and patient-support workflows built with precision, trust and clear structure.",
    challenges: [
      ["Sensitive by default", "Health information demands the strictest care with access and records."],
      ["Admin that delays care", "Appointments, forms and records take time away from clinical teams."],
      ["Clear boundaries", "Non-clinical teams must know exactly what they can and cannot advise."],
    ],
    services: ["back-office", "customer-experience"],
    workflows: [
      "Appointment and scheduling support",
      "Form processing and records administration",
      "Non-clinical patient and member queries",
      "Routing of clinical questions to qualified staff",
    ],
    governance: [
      "No clinical advice: clinical questions always route to your qualified staff",
      "Access to personal data limited to the task and recorded",
      "Data handling requirements agreed with you before work begins",
    ],
    start: "Start with one administrative workflow that has no clinical decisions in it.",
  },
  {
    slug: "travel-logistics",
    title: "Travel & Logistics",
    image: photos.travel.src,
    photo: "travel",
    stock: "yellow",
    short: "Bookings and coordination",
    description:
      "Booking support, issue resolution and logistics coordination workflows.",
    challenges: [
      ["Plans that change", "Delays, cancellations and missed deliveries create urgent, emotional contacts."],
      ["Many hands", "Carriers, partners and warehouses each own part of the answer."],
      ["Around the clock", "Customers travel and receive goods in every time zone."],
    ],
    services: ["customer-experience", "back-office"],
    workflows: [
      "Booking changes and cancellation support",
      "Shipment tracking and exception follow-up",
      "Partner coordination for delayed or missing items",
      "Claims and refund documentation",
    ],
    governance: [
      "Partner contacts and escalation owners listed in the playbook",
      "Disruption scripts prepared before they are needed",
      "Coverage hours agreed to your customers’ time zones",
    ],
    start: "Start with one disruption type, such as delivery exceptions, and its handoffs.",
  },
  {
    slug: "social-media",
    title: "Social Media",
    image: photos.social.src,
    photo: "social",
    stock: "purple",
    short: "Moderation and creators",
    description: "Content operations, moderation and creator ecosystem support.",
    challenges: [
      ["Volume that never stops", "User content arrives every second, in many languages and formats."],
      ["Grey areas", "Policy edge cases need consistent human judgment, not guesswork."],
      ["Reviewer wellbeing", "Difficult content must be planned for, not ignored."],
    ],
    services: ["content-moderation", "trust-safety"],
    workflows: [
      "Content review against your community policies",
      "Appeals and reported-content queues",
      "Creator and partner support",
      "Policy calibration and edge-case logging",
    ],
    governance: [
      "Decision guides written from your policies",
      "Regular calibration sessions on difficult cases",
      "Wellbeing measures for reviewers agreed before launch",
    ],
    start: "Start with one review queue and a written decision guide.",
  },
  {
    slug: "gaming",
    title: "Gaming",
    image: photos.gaming.src,
    photo: "gaming",
    stock: "mint",
    short: "Player support, always on",
    description:
      "Player support, moderation and always-on live operations workflows.",
    challenges: [
      ["Launch-day spikes", "New seasons and events bring sudden waves of player contacts."],
      ["Fair play", "Reports of cheating and abuse need consistent, explainable decisions."],
      ["Players expect speed", "Account, payment and in-game issues need fast, friendly answers."],
    ],
    services: ["customer-experience", "content-moderation", "trust-safety"],
    workflows: [
      "Account, purchase and in-game issue support",
      "Player report and chat moderation queues",
      "Event and launch support plans",
      "Bug report triage to your development team",
    ],
    governance: [
      "Sanction and refund rules written into decision guides",
      "Event plans agreed before each launch",
      "Clear handoff format for bug reports",
    ],
    start: "Start with one player-support channel or one moderation queue.",
  },
  {
    slug: "education",
    title: "Education",
    image: photos.edu.src,
    photo: "edu",
    stock: "yellow",
    short: "Learners and enrolment",
    description:
      "Enrolment support, learner assistance and digital education operations.",
    challenges: [
      ["Seasonal rushes", "Admissions and term starts bring most of the year’s questions in weeks."],
      ["Many audiences", "Learners, parents and institutions each need different answers."],
      ["Records that must be right", "Enrolment and progress records affect real futures."],
    ],
    services: ["customer-experience", "back-office"],
    workflows: [
      "Admissions and enrolment queries",
      "Learner and parent support on digital platforms",
      "Application and document processing",
      "Course and platform how-to assistance",
    ],
    governance: [
      "Admissions rules and deadlines in the playbook",
      "Access to learner records limited to the task",
      "Escalation to your academic team for decisions",
    ],
    start: "Start with admissions-season support on one channel.",
  },
];
export const findIndustry = (slug) => industries.find((i) => i.slug === slug);
