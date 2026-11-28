import Link from "next/link";
import { Mail, MapPin, Clock, Check } from "lucide-react";
import ContactForm from "../components/ContactForm";
import Backdrop from "../components/Backdrop";

const contactDetails = [
  { Icon: Mail, label: "Business email", value: "hello@corp.dejoiy.com", href: "mailto:hello@corp.dejoiy.com" },
  { Icon: MapPin, label: "Headquarters", value: "New Delhi, India" },
  { Icon: Clock, label: "Office hours", value: "Mon – Fri, 9am – 6pm IST" },
];

export default function ContactPage() {
  return (
    <>
      <section className="stage-hero" data-stock="yellow" data-cinema>
        <Backdrop photo="contact" priority />
        <div className="section-wrap">
          <h1>
            Let’s talk about
            <br />
            your operations.
          </h1>
          <p className="stage-sub">A conversation, not a sales script.</p>
          <p className="lede">
            Tell us about your goals and we’ll work out the right support, AI
            operations or back-office approach with you.
          </p>
        </div>
      </section>
      <div className="section-wrap pt-12 md:pt-20 pb-24">
        <p className="mb-10 text-ink-2">
          Looking for careers or employee documents?{" "}
          <Link href="/help" className="text-link">
            Find the right support team
          </Link>
        </p>
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4 space-y-8">
            <ul className="space-y-5 list-none p-0 m-0">
              {contactDetails.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow-soft text-ink">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink-3">{label}</span>
                    {href ? (
                      <a href={href} className="text-link">
                        {value}
                      </a>
                    ) : (
                      <span className="font-semibold">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <div className="rounded-lg bg-paper-2 p-6">
              <h2 className="text-xl font-semibold m-0">What happens next</h2>
              <ul className="mt-4 space-y-3 list-none p-0">
                {[
                  "The relevant team reviews your enquiry",
                  "A no-obligation conversation about your goals",
                  "A suggested scope and approach",
                  "Clear next steps and timeline",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-2">
                    <Check size={18} className="mt-1 shrink-0 text-ink" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-8 consult-form">
            <div className="consult-form-head">
              <h2 className="text-2xl font-semibold m-0">Send us a message</h2>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
