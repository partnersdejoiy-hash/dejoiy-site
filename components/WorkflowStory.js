import { ArrowRight } from "lucide-react";
const steps = [
  [
    "Discover",
    "Start with your customers",
    "We map contact reasons, business goals and the moments that need a human touch.",
  ],
  [
    "Design",
    "Give every request a clear path",
    "Channels, ownership and escalation rules are agreed before the first handoff.",
  ],
  [
    "Deliver",
    "Equip people to do their best work",
    "Playbooks, training and approved tools come together in one consistent workflow.",
  ],
  [
    "Improve",
    "Close the loop with quality",
    "We review interactions, learn from exceptions and turn feedback into better service.",
  ],
];
export default function WorkflowStory({ id = "approach" }) {
  return (
    <section id={id} className="section-wrap section-space">
      <div className="route-head">
        <h2 className="section-title">How DEJOIY works.</h2>
        <p className="section-copy">
          Every engagement follows the same route, from the first conversation
          to the quality review that shapes what happens next.
        </p>
      </div>
      <ol className="route">
        {steps.map(([stage, title, description]) => (
          <li key={stage} className="route-stage">
            <span className="route-stamp" aria-hidden="true">
              {stage}
            </span>
            <h3>
              <span className="sr-only">{stage}: </span>
              {title}
            </h3>
            <p>{description}</p>
            <span className="route-arrow" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
