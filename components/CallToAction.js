import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function CallToAction() {
  return (
    <section className="close-band on-ink">
      <div className="section-wrap close-band-row">
        <div>
          <h2>Good business starts with a conversation.</h2>
          <p>
            Tell us what your customers and operations need. We’ll work
            through the right approach with you.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="button-primary">
            Talk to DEJOIY <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/services" className="button-secondary">
            Explore our capabilities
          </Link>
        </div>
      </div>
    </section>
  );
}
