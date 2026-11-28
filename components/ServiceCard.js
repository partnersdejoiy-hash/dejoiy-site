import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { findService } from "../data/services";


export default function ServiceCard({ slug, title }) {
  const service = findService(slug || title);
  if (!service) return null;
  return (
    <Link
      href={`/services/${service.slug}`}
      className="docket"
      data-stock={service.stock}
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
          Service ref <strong>DJS-{service.code}</strong>
        </span>
        <span className="docket-go">
          Explore <ArrowUpRight size={17} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
