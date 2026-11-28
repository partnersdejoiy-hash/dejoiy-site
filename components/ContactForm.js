import { useRouter } from "next/router";
import RequestForm from "./RequestForm";
import { services } from "../data/services";
import { industries } from "../data/industries";
// Option values must match the allowlists in lib/form-handler.mjs.
export default function ContactForm({ service: fixedService, industry: fixedIndustry }) {
  const router = useRouter();
  const selected = services.find((s) => s.slug === (fixedService || router.query.service));
  const industry = industries.find((i) => i.slug === (fixedIndustry || router.query.industry));
  const region =
    typeof router.query.region === "string"
      ? router.query.region.slice(0, 80)
      : "";
  return (
    <RequestForm
      kind="contact"
      submitLabel="Send business enquiry"
      initialValues={{
        service: selected?.slug || "",
        industry: industry?.slug || "",
        message: region
          ? `I would like to discuss coverage for ${region}.`
          : "",
      }}
      fields={[
        { name: "name", label: "Full name", autoComplete: "name" },
        {
          name: "email",
          label: "Business email",
          type: "email",
          autoComplete: "email",
        },
        { name: "company", label: "Company", autoComplete: "organization" },
        { name: "country", label: "Country", autoComplete: "country-name" },
        {
          name: "industry",
          label: "Industry",
          options: [
            ...industries.map((i) => ({ value: i.slug, label: i.title })),
            { value: "other", label: "Another industry" },
          ],
        },
        {
          name: "service",
          label: "Service of interest",
          options: [
            ...services.map((s) => ({ value: s.slug, label: s.title })),
            { value: "other", label: "Help me choose" },
          ],
        },
        {
          name: "workload",
          label: "Approximate team size",
          required: false,
          options: [
            { value: "getting-started", label: "Just exploring a first process" },
            { value: "small-team", label: "A small team (up to 10 people)" },
            { value: "growing-team", label: "A growing team (10–50 people)" },
            { value: "large-programme", label: "A larger programme (50+ people)" },
            { value: "not-sure", label: "Not sure yet" },
          ],
        },
        {
          name: "timeline",
          label: "When would you like to start?",
          required: false,
          options: [
            { value: "now", label: "As soon as possible" },
            { value: "1-3-months", label: "In 1–3 months" },
            { value: "3-6-months", label: "In 3–6 months" },
            { value: "exploring", label: "Just exploring" },
          ],
        },
        {
          name: "message",
          label: "What would you like to improve?",
          wide: true,
          multiline: true,
          placeholder:
            "Tell us about your customers, channels, processes or timeline.",
        },
      ]}
    />
  );
}
