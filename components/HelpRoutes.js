import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Users,
  FileText,
  ShieldCheck,
} from "lucide-react";
const MotionLink = motion(Link);
const routes = [
  {
    title: "Grow your business",
    label: "Business enquiry",
    copy: "Explore customer experience, back-office and AI-assisted delivery.",
    href: "/contact",
    icon: BriefcaseBusiness,
  },
  {
    title: "Find your next chapter",
    label: "Careers",
    copy: "Explore our roles, meet the team and register your interest.",
    href: "/careers",
    icon: Users,
  },
  {
    title: "Get the documents you need",
    label: "Employee documents",
    copy: "Letters, clearance updates and support after your employment.",
    href: "/employee-documents",
    icon: FileText,
  },
  {
    title: "Verify employment",
    label: "Employment verification",
    copy: "A clear route for organisations with employee authorisation.",
    href: "/employee-verification",
    icon: ShieldCheck,
  },
];
export default function HelpRoutes({ compact = false }) {
  return (
    <div className={`help-routes ${compact ? "help-routes-compact" : ""}`}>
      {routes.map(({ icon: Icon, ...r }, index) => (
        <MotionLink
          href={r.href}
          className="help-route"
          data-stock={["yellow", "mint", "sky", "purple"][index]}
          key={r.href}
          initial={{ y: 14 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
        >
          <div className="flex justify-between items-start">
            <span className="help-icon">
              <Icon size={23} aria-hidden="true" />
            </span>
          </div>
          <span className="help-route-label">{r.label}</span>
          <h2>{r.title}</h2>
          <p>{r.copy}</p>
          <span className="help-route-link">
            Get started <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </MotionLink>
      ))}
    </div>
  );
}
