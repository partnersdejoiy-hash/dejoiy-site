import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { findService } from "../data/services";

// Each service is printed on its own docket stock with a short reference code.
const docket = {
  "customer-experience": ["yellow", "CX"],
  "back-office": ["sky", "BO"],
  "ai-data-operations": ["purple", "AD"],
  "trust-safety": ["mint", "TS"],
  "content-moderation": ["yellow", "CM"],
  "sales-support": ["mint", "SS"],
  "ai-model-training": ["purple", "MT"],
  "financial-compliance": ["sky", "FC"],
};

export default function ServiceCard({ slug, title }) {
  const service = findService(slug || title);
  if (!service) return null;
  const [stock, code] = docket[service.slug] || ["white", "DS"];
  return (
    <Link
      href={`/services/${service.slug}`}
      className="docket"
      data-stock={stock}
    >
      <div className="docket-body">
        <div className="docket-photo">
          <Image
            src={service.image}
            alt=""
            fill
            sizes="(max-width: 640px) 88px, 120px"
          />
        </div>
        <div>
          <h3>{service.title}</h3>
          <p className="docket-short">{service.short}</p>
          <p className="docket-desc">{service.description}</p>
          <ul className="docket-tags" aria-label="Includes">
            {service.tags?.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="docket-stub">
        <span className="docket-ref">
          Service ref <strong>DJS-{code}</strong>
        </span>
        <span className="docket-go">
          Explore <ArrowUpRight size={17} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
