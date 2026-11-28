// Service-specific page content. Describes how DEJOIY Solutions runs each
// service; claims no clients, volumes, certifications or results.
export const serviceDetails = {
  "customer-experience": {
    problems: [
      ["Customers repeat themselves", "Every channel has its own queue, so context gets lost between voice, chat and email."],
      ["No one owns the answer", "Contacts bounce between teams because ownership and escalation are unclear."],
      ["Quality depends on who picks up", "Answers vary by agent because the knowledge and the standard are not written down."],
    ],
    overview:
      "We run voice, chat and email support as one operation, built on your policies and your tone. Every contact reason has an owner, a written answer and a route for exceptions, and quality is reviewed against a scorecard you agree.",
    workflow: [
      ["Map", "Group your contacts by reason and channel, and agree which ones we handle."],
      ["Write", "Turn your policies into a knowledge base, macros and escalation rules."],
      ["Train", "Prepare the team on your product, tone and tools before going live."],
      ["Run", "Handle contacts within agreed hours, owning each one to resolution or handoff."],
      ["Review", "Score a sample of contacts every week and feed fixes back into the playbook."],
    ],
    scope: [
      "Inbound voice, chat and email support",
      "Order, account and how-to questions",
      "Complaints handling within your rules",
      "Knowledge base and macro upkeep",
      "Voice-of-customer notes for your product team",
    ],
    quality: [
      "A shared scorecard covering accuracy, tone, ownership and next steps",
      "Weekly sampling of resolved and escalated contacts",
      "Calibration sessions so reviewers score the same way",
    ],
    technology: [
      "Your helpdesk, telephony and chat tools; we work inside them",
      "Macros and knowledge articles kept in your system",
      "Reporting from your platform, so the numbers are yours",
    ],
    oversight:
      "Team leads review difficult contacts daily. Anything involving refunds above your limits, legal threats or vulnerable customers goes to a person with authority, never to a script.",
    escalation: [
      ["Agent", "Resolves within the playbook or flags the exception."],
      ["Team lead", "Decides within agreed limits and coaches the agent."],
      ["Your team", "Receives anything outside our authority, with a complete note."],
    ],
    deliverables: [
      "Contact-reason map and channel plan",
      "Knowledge base, macros and escalation guide",
      "Quality scorecard and weekly review notes",
      "Regular performance and insight report",
    ],
    pilot: [
      ["Scope", "Pick one or two contact reasons on one channel."],
      ["Pilot", "Run with a small trained team against an agreed baseline."],
      ["Extend", "Add reasons, channels or hours once the pilot is reviewed."],
    ],
    faqs: [
      ["Do you use our tools or yours?", "Yours. We work inside your helpdesk and telephony so the data and history stay with you."],
      ["Can you follow our brand voice?", "Yes. Tone guidelines and example replies are part of the playbook and the scorecard."],
      ["What hours can you cover?", "Coverage hours are agreed during scoping, based on your customers’ time zones."],
      ["How do we see quality?", "You receive the scorecard results and review notes, and can join calibration sessions."],
    ],
  },
  "back-office": {
    problems: [
      ["Backlogs that never clear", "Documents, records and requests pile up faster than the team can process them."],
      ["Rework from small errors", "Inconsistent data entry creates corrections downstream."],
      ["Knowledge in one person’s head", "Processes are undocumented, so cover and handover are risky."],
    ],
    overview:
      "We take on the everyday processing behind your business: documents, data, reconciliation and administration. Each process is written down with inputs, rules and exception paths, and checking is kept separate from processing.",
    workflow: [
      ["Document", "Capture each step, input, approval rule and exception."],
      ["Pilot", "Process a sample and compare with your team’s output."],
      ["Process", "Work the queue to agreed turnaround times."],
      ["Check", "A second person checks a sample against the rules."],
      ["Improve", "Track recurring causes of rework and fix them at source."],
    ],
    scope: [
      "Data entry, validation and clean-up",
      "Document processing and indexing",
      "Reconciliation and record matching",
      "Order and account administration",
      "Process documentation and SOPs",
    ],
    quality: [
      "Maker–checker separation on agreed processes",
      "Accuracy sampling with error categories",
      "Backlog age and turnaround tracked daily",
    ],
    technology: [
      "Your ERP, CRM or document systems with task-level access",
      "Shared trackers for queue status and exceptions",
      "Automation for repetitive steps where you approve it",
    ],
    oversight:
      "Process owners review exceptions every day. Anything that changes money, contracts or customer status is approved by your authorised staff.",
    escalation: [
      ["Processor", "Completes the item or logs the exception with a reason."],
      ["Checker", "Confirms or corrects, and records the error type."],
      ["Your owner", "Decides on exceptions outside the written rules."],
    ],
    deliverables: [
      "Documented SOPs for each process",
      "Exception log and decision record",
      "Accuracy and turnaround report",
      "Recommendations to remove rework",
    ],
    pilot: [
      ["Scope", "Choose one well-defined process with clear inputs."],
      ["Shadow", "Process in parallel with your team and compare results."],
      ["Transfer", "Take over the queue once accuracy meets the agreed bar."],
    ],
    faqs: [
      ["Which processes suit outsourcing?", "Ones with clear inputs, written rules and measurable outputs. We help you pick them in scoping."],
      ["Who approves exceptions?", "Your authorised staff. We prepare the case and route it with the evidence."],
      ["Can you document our processes first?", "Yes. Process documentation is often the first deliverable."],
      ["How is accuracy measured?", "By sampling completed work against the rules and logging error types."],
    ],
  },
  "ai-data-operations": {
    problems: [
      ["Labels that disagree", "Different annotators read the same guideline differently."],
      ["Edge cases slip through", "Ambiguous items get a guess instead of a decision."],
      ["Quality you can’t see", "Datasets ship without evidence of how they were checked."],
    ],
    overview:
      "We run human annotation, validation and data-quality review for AI teams. Guidelines are turned into examples, reviewers are calibrated on a reference set, and ambiguous items are reviewed before a dataset is released.",
    workflow: [
      ["Guide", "Turn your guidelines into worked examples and acceptance criteria."],
      ["Calibrate", "Test reviewers on a reference set until they agree."],
      ["Annotate", "Work the queue with regular spot checks."],
      ["Review", "Send ambiguous and disputed items for a second decision."],
      ["Release", "Share the dataset with its quality summary."],
    ],
    scope: [
      "Text, image and audio labelling",
      "Data validation and clean-up",
      "Classification and tagging",
      "Guideline gap and edge-case logging",
      "Quality audits of existing datasets",
    ],
    quality: [
      "Reference sets and agreement checks between reviewers",
      "Second review for ambiguous items",
      "Acceptance rate and rework tracked per batch",
    ],
    technology: [
      "Your labelling platform or one you choose",
      "Access limited to the datasets in scope",
      "Batch-level quality summaries you can audit",
    ],
    oversight:
      "Senior reviewers resolve disagreements and log guideline gaps. Your team decides how the guideline changes; we never change it on our own.",
    escalation: [
      ["Annotator", "Labels or flags the item as ambiguous."],
      ["Senior reviewer", "Makes a second decision and records the reason."],
      ["Your team", "Rules on guideline changes and policy questions."],
    ],
    deliverables: [
      "Labelled and validated datasets",
      "Reviewer agreement and acceptance reports",
      "Edge-case and guideline-gap log",
      "Calibration reference set",
    ],
    pilot: [
      ["Sample", "Label a small batch against your guideline."],
      ["Calibrate", "Agree on disputed items and refine examples."],
      ["Scale", "Increase volume once agreement is stable."],
    ],
    faqs: [
      ["Can you work in our tools?", "Yes. We prefer to work in your labelling platform so the data stays with you."],
      ["How do you handle ambiguous items?", "They are flagged, reviewed a second time and logged so the guideline can improve."],
      ["Do you train models?", "No. We prepare and review the data; your team trains the models."],
      ["How is data access controlled?", "Reviewers only access the datasets in scope, under least-privilege access."],
    ],
  },
  "trust-safety": {
    problems: [
      ["Inconsistent decisions", "The same case gets different outcomes depending on the reviewer."],
      ["Slow escalations", "Sensitive cases wait too long for someone with authority."],
      ["Appeals that repeat", "Decisions are overturned because the reasoning was never recorded."],
    ],
    overview:
      "We run policy-based review, fraud-support queues and escalation operations for digital platforms. Your policies become decision guides, sensitive cases reach authorised decision makers quickly, and every decision carries its reason.",
    workflow: [
      ["Translate", "Turn your policies into decision guides with examples."],
      ["Calibrate", "Align reviewers on difficult cases before launch."],
      ["Review", "Work queues within agreed response times."],
      ["Escalate", "Route sensitive and high-risk cases to your authorised team."],
      ["Learn", "Review appeals and overturns to improve the guides."],
    ],
    scope: [
      "Policy enforcement review queues",
      "Fraud and risk review support",
      "User reports and appeals handling",
      "Account and listing reviews",
      "Policy gap and trend reporting",
    ],
    quality: [
      "Decision-quality sampling against the guide",
      "Calibration on hard cases",
      "Appeal and overturn analysis",
    ],
    technology: [
      "Your moderation and case-management tools",
      "Least-privilege access to user data",
      "Decision reasons recorded on every case",
    ],
    oversight:
      "Reviewers recommend; your authorised staff decide anything with legal, financial or safety consequences. Wellbeing support is planned for reviewers handling difficult material.",
    escalation: [
      ["Reviewer", "Decides within the guide and records the reason."],
      ["Lead reviewer", "Handles edge cases and urgent risks."],
      ["Your team", "Makes final calls on high-risk and legal cases."],
    ],
    deliverables: [
      "Decision guides and example library",
      "Queue and turnaround reports",
      "Appeal and overturn insights",
      "Policy gap recommendations",
    ],
    pilot: [
      ["Scope", "Start with one queue and its decision guide."],
      ["Calibrate", "Run side by side with your team on real cases."],
      ["Extend", "Add queues once decision quality is agreed."],
    ],
    faqs: [
      ["Who makes the final decision?", "Your authorised team on anything high-risk. We prepare and route the case."],
      ["How do you keep decisions consistent?", "Decision guides, example libraries and regular calibration on hard cases."],
      ["Do you support reviewer wellbeing?", "Yes. Wellbeing measures are planned before launch for difficult content."],
      ["Can reviewers see personal data?", "Only what the task needs, under least-privilege access in your tools."],
    ],
  },
  "content-moderation": {
    problems: [
      ["Grey areas", "Policies can’t cover every post, so edge cases are decided inconsistently."],
      ["Volume spikes", "Events and trends multiply reported content overnight."],
      ["Reviewer strain", "Difficult content takes a toll when wellbeing isn’t planned."],
    ],
    overview:
      "We review user content against your community policies with human judgment and context. Categories and thresholds are agreed up front, reviewers are calibrated, and policy ambiguity is logged so your rules get clearer over time.",
    workflow: [
      ["Agree", "Define content categories, actions and escalation thresholds."],
      ["Prepare", "Train reviewers and plan wellbeing support."],
      ["Review", "Action content within agreed response times."],
      ["Sample", "Check decisions for accuracy and consistency."],
      ["Refine", "Report ambiguous cases to improve the policy."],
    ],
    scope: [
      "Text, image and video review",
      "Reported content and appeals queues",
      "Profile and listing checks",
      "Comment and community moderation",
      "Policy ambiguity reporting",
    ],
    quality: [
      "Accuracy sampling by category",
      "Calibration on borderline content",
      "Queue age monitoring",
    ],
    technology: [
      "Your moderation console and queues",
      "Blurring and safe-view settings where your tools support them",
      "Decision reasons captured per item",
    ],
    oversight:
      "Lead moderators handle borderline content and escalate anything involving harm to a person or legal risk to your team immediately.",
    escalation: [
      ["Moderator", "Actions content within policy or flags it."],
      ["Lead moderator", "Decides borderline cases and urgent risks."],
      ["Your team", "Handles legal, safety and law-enforcement matters."],
    ],
    deliverables: [
      "Moderation guidelines with examples",
      "Accuracy and queue reports",
      "Policy ambiguity log",
      "Wellbeing plan for the team",
    ],
    pilot: [
      ["Scope", "Start with one content type or queue."],
      ["Calibrate", "Agree on borderline examples with your policy team."],
      ["Extend", "Add content types and hours once accuracy is agreed."],
    ],
    faqs: [
      ["How do you handle borderline content?", "Lead moderators decide using your examples, and the case is logged for policy review."],
      ["What about urgent harm?", "It is escalated to your team immediately through the agreed route."],
      ["How do you protect moderators?", "Wellbeing measures are part of the plan, agreed before launch."],
      ["Can you cover multiple languages?", "Language coverage is agreed during scoping based on the team available."],
    ],
  },
  "sales-support": {
    problems: [
      ["Leads go cold", "Enquiries wait too long for a first response or follow-up."],
      ["A messy CRM", "Incomplete records hide pipeline and waste sellers’ time."],
      ["Sellers doing admin", "Your sales team spends hours on tasks that are not selling."],
    ],
    overview:
      "We handle the work around the sale: qualifying leads against your criteria, keeping CRM records clean and coordinating follow-up in your approved channels, so your sellers spend their time selling.",
    workflow: [
      ["Define", "Agree qualification criteria and handoff rules."],
      ["Qualify", "Review and contact leads within agreed response times."],
      ["Record", "Keep CRM records complete and consistent."],
      ["Hand off", "Pass qualified leads to sellers with full context."],
      ["Follow up", "Coordinate reminders and follow-up as agreed."],
    ],
    scope: [
      "Inbound lead qualification",
      "CRM data entry and hygiene",
      "Meeting scheduling and follow-up",
      "Order and quote administration",
      "Renewal reminders and retention conversations",
    ],
    quality: [
      "Record completeness checks",
      "Handoff quality reviewed with your sellers",
      "Follow-up turnaround tracked",
    ],
    technology: [
      "Your CRM and sales engagement tools",
      "Approved email and chat templates",
      "Pipeline reporting from your system",
    ],
    oversight:
      "Your sales leaders own pricing, discounts and commitments. Our team qualifies, records and coordinates; it never negotiates terms you haven’t approved.",
    escalation: [
      ["Coordinator", "Qualifies and records within the criteria."],
      ["Team lead", "Reviews unclear leads and handoff quality."],
      ["Your sellers", "Own the conversation once a lead is qualified."],
    ],
    deliverables: [
      "Qualification playbook",
      "Clean, consistent CRM records",
      "Qualified-lead handoffs with context",
      "Pipeline hygiene report",
    ],
    pilot: [
      ["Scope", "Start with one lead source or one CRM clean-up."],
      ["Review", "Check handoff quality with your sellers each week."],
      ["Extend", "Add sources and follow-up once handoffs are working."],
    ],
    faqs: [
      ["Do you sell on our behalf?", "We qualify, record and coordinate. Pricing and commitments stay with your sales team."],
      ["Which CRMs can you work in?", "We work inside your CRM with the access the task needs."],
      ["Can you handle renewals?", "Yes, renewal reminders and retention conversations within your approved scripts."],
      ["How is quality checked?", "Through record completeness checks and regular handoff reviews with your sellers."],
    ],
  },
  "ai-model-training": {
    problems: [
      ["Vague ratings", "Without a rubric, human feedback is noisy and hard to use."],
      ["Reviewers who drift", "Scores change over time as reviewers interpret criteria differently."],
      ["Failures go unrecorded", "Patterns in model mistakes are noticed but not documented."],
    ],
    overview:
      "We provide human evaluation and feedback for teams assessing model behaviour and output quality. Model goals become rubrics, reviewers are calibrated on representative examples, and disagreements and failure patterns are documented.",
    workflow: [
      ["Rubric", "Translate model goals into a clear evaluation rubric."],
      ["Calibrate", "Align reviewers on representative examples."],
      ["Evaluate", "Rate outputs and write feedback against the rubric."],
      ["Reconcile", "Review disagreements and record the reason."],
      ["Report", "Summarise coverage and recurring failure patterns."],
    ],
    scope: [
      "Output rating and comparison",
      "Written feedback and corrections",
      "Rubric design support",
      "Failure pattern documentation",
      "Evaluation dataset preparation",
    ],
    quality: [
      "Rubric agreement between reviewers",
      "Spot checks by senior reviewers",
      "Coverage tracking across task types",
    ],
    technology: [
      "Your evaluation platform or a tool you approve",
      "Access limited to the prompts and outputs in scope",
      "Exportable ratings and feedback",
    ],
    oversight:
      "Senior reviewers reconcile disagreements and raise rubric gaps. Decisions on model behaviour, safety thresholds and training remain with your team.",
    escalation: [
      ["Reviewer", "Rates against the rubric or flags uncertainty."],
      ["Senior reviewer", "Reconciles disagreements and records the reason."],
      ["Your team", "Decides rubric changes and safety questions."],
    ],
    deliverables: [
      "Rated and annotated evaluation sets",
      "Agreement and coverage reports",
      "Failure pattern summaries",
      "Calibration example library",
    ],
    pilot: [
      ["Sample", "Evaluate a small, representative set of outputs."],
      ["Calibrate", "Refine the rubric where reviewers disagree."],
      ["Scale", "Increase volume once agreement is stable."],
    ],
    faqs: [
      ["Do you need our model?", "No. We work on prompts and outputs you share, in your platform or an approved tool."],
      ["Can you help write the rubric?", "Yes. Rubric design support is part of the service."],
      ["How do you measure reviewer quality?", "Through agreement checks, senior spot checks and calibration."],
      ["Who decides on safety thresholds?", "Your team. We document what we see and raise gaps."],
    ],
  },
  "financial-compliance": {
    problems: [
      ["Incomplete files", "Applications and documents arrive with missing or mismatched information."],
      ["Checks done differently", "Without a checklist, reviews vary by person and day."],
      ["No clear audit trail", "Decisions and exceptions are hard to trace later."],
    ],
    overview:
      "We support document review and verification inside your organisation’s approved policies and controls. Every check follows a written checklist, exceptions are routed to your authorised team, and each handoff is recorded.",
    workflow: [
      ["Scope", "Define permitted checks, access and data requirements."],
      ["Checklist", "Write the checks and evidence each file needs."],
      ["Review", "Check files and record each result."],
      ["Route", "Send exceptions to your authorised decision makers."],
      ["Record", "Keep an auditable trail of every handoff."],
    ],
    scope: [
      "Document completeness checks",
      "Verification support against your checklist",
      "Exception preparation and routing",
      "Data entry and reconciliation",
      "Audit-trail upkeep",
    ],
    quality: [
      "Checklist adherence sampling",
      "Second review on exceptions",
      "Turnaround and completeness tracking",
    ],
    technology: [
      "Your case-management or document systems",
      "Least-privilege, role-based access",
      "Every check and handoff recorded",
    ],
    oversight:
      "We prepare and verify; your authorised staff approve. No credit, compliance or customer decision is made by our team on your behalf.",
    escalation: [
      ["Reviewer", "Completes the checklist or flags an exception."],
      ["Lead reviewer", "Confirms the exception and prepares the case."],
      ["Your team", "Makes every approval and compliance decision."],
    ],
    deliverables: [
      "Verification checklists",
      "Checked files with recorded results",
      "Exception cases ready for decision",
      "Turnaround and completeness reports",
    ],
    pilot: [
      ["Scope", "Start with one document type and its checklist."],
      ["Parallel", "Review alongside your team and compare results."],
      ["Transfer", "Take on the volume once results match."],
    ],
    faqs: [
      ["Do you make compliance decisions?", "No. Your authorised staff make every decision; we prepare and route."],
      ["How is access controlled?", "Least-privilege, role-based access in your systems, limited to the task."],
      ["Can you follow our existing checklists?", "Yes, or we help you write one during scoping."],
      ["Is there an audit trail?", "Yes. Each check, exception and handoff is recorded."],
    ],
  },
};
