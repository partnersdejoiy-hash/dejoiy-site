import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { insights } from "../data/insights";

// The illustrative delivery example, shown as a case file. No client outcomes are claimed.
export default function CaseFile() {
  const example = insights.find((a) => a.illustrative);
  if (!example) return null;
  return (
    <article className="case-file">
      <div className="case-file-media">
        <Image
          src={example.image}
          alt="A warehouse team sorting orders and returns"
          fill
          sizes="(max-width: 900px) 100vw, 40vw"
        />
      </div>
      <div className="case-file-body">
        <span className="case-flag">Illustrative example, not a client engagement</span>
        <h3>{example.title}</h3>
        <dl className="case-fields">
          <div>
            <dt>Challenge</dt>
            <dd>
              Order-status, return and refund queries arrive through
              separate channels and customers repeat themselves.
            </dd>
          </div>
          <div>
            <dt>Approach</dt>
            <dd>
              Group contacts by reason, map order and return policies,
              agree handoffs, then pilot with a small team.
            </dd>
          </div>
          <div>
            <dt>What we measure</dt>
            <dd>
              Repeat contacts, resolution time and quality against a
              baseline agreed before launch.
            </dd>
          </div>
        </dl>
        <Link href={`/insights/${example.slug}`} className="button-secondary">
          Read the full example <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
