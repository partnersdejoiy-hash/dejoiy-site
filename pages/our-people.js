import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Backdrop from "../components/Backdrop";

const people = [
  {
    name: "Jyoti Sharma",
    role: "Founder, Director",
    quote: "Execution excellence is our unfair advantage.",
    image: "/employees/emp1.jpg",
  },
  {
    name: "Anil Sharma",
    role: "Managing Director, Co-founder",
    quote: "Human intelligence powers every successful AI workflow.",
    image: "/employees/emp2.jpg",
  },
  {
    name: "Deepak Sharma",
    role: "Chief Technology & Operations Lead",
    quote: "We design support systems customers actually remember.",
    image: "/employees/emp3.jpg",
  },
  {
    name: "Komal Sharma",
    role: "Brand & Communications Coordinator",
    quote: "Trust is built into every process we deliver.",
    image: "/employees/emp4.jpg",
  },
  {
    name: "Dharmendra Sharma",
    role: "Strategic Advisor",
    quote: "Scalable systems begin with disciplined execution.",
    image: "/employees/emp5.jpg",
  },
  {
    name: "Deepanshu Chander Yaduvanshi",
    role: "Web Developer & Digital Infrastructure Engineer",
    quote: "People strategy is business strategy.",
    image: "/employees/emp6.jpg",
  },
  {
    name: "Syed Adnan Alir",
    role: "Business Manager",
    quote: "Operational quality is built one process at a time.",
    image: "/employees/emp7.jpg",
  },
  {
    name: "Khushi Sharma",
    role: "Operations Support",
    quote: "Speed matters, but consistency wins trust.",
    image: "/employees/emp8.jpg",
  },
  {
    name: "Harjoi Bajaj",
    role: "Brand Ambassador",
    quote: "The best operations feel invisible and indispensable.",
    image: "/employees/emp9.jpg",
  },
];

function Person({ person, lead }) {
  return (
    <li>
      <div className="portrait-photo">
        <Image
          fill
          src={person.image}
          alt={`Portrait of ${person.name}`}
          sizes={lead ? "(max-width: 520px) 100vw, 50vw" : "(max-width: 520px) 100vw, (max-width: 1024px) 50vw, 25vw"}
        />
      </div>
      <h3>{person.name}</h3>
      <p className="portrait-role">{person.role}</p>
      <p className="portrait-quote">“{person.quote}”</p>
    </li>
  );
}

export default function OurPeoplePage() {
  const [first, second, ...team] = people;
  return (
    <>
      <section className="stage-hero" data-stock="mint" data-cinema>
        <Backdrop photo="help" priority />
        <div className="section-wrap">
          <h1>
            Great humans,
            <br />
            by name.
          </h1>
          <p className="stage-sub">The people behind DEJOIY Solutions.</p>
          <p className="lede">
            Operations, service and technology people who care about getting
            the details right for your customers.
          </p>
        </div>
      </section>

      <section className="section-wrap" style={{ paddingTop: "clamp(64px, 8vw, 120px)" }} aria-labelledby="lead-title">
        <h2 id="lead-title" className="section-title mb-10">
          Leadership.
        </h2>
        <ul className="portraits portraits-lead">
          <Person person={first} lead />
          <Person person={second} lead />
        </ul>
      </section>

      <section className="section-wrap section-space" aria-labelledby="team-title">
        <h2 id="team-title" className="section-title mb-10">
          The team.
        </h2>
        <ul className="portraits">
          {team.map((p) => (
            <Person key={p.name} person={p} />
          ))}
        </ul>
      </section>

      <section className="section-wrap section-space pb-24">
        <div className="case-file" style={{ background: "var(--mint-soft)", "--tab": "#047857" }}>
          <div className="case-file-body" style={{ gridColumn: "1 / -1" }}>
            <h2 className="section-title">Room for more great humans.</h2>
            <p className="section-copy">
              The people you see here are shaping DEJOIY today. If you bring
              care, curiosity and good judgment, we would like to hear from you.
            </p>
            <Link href="/careers" className="button-primary mt-8">
              See roles <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
