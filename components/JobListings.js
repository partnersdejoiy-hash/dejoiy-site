import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { jobs } from "../data/jobs";
export default function JobListings() {
  return (
    <ul className="jobs">
      {jobs.map((job) => (
        <li key={job.slug}>
          <Link href={`/careers/${job.slug}`}>
            <span>
              <h3>{job.title}</h3>
              <p>{job.description}</p>
            </span>
            <span className="job-meta">
              {job.dept} · {job.location}
            </span>
            <span className="job-go" aria-hidden="true">
              <ArrowRight size={18} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
