import Image from "next/image";
import PageIntro from "../components/PageIntro";
import { motion } from "framer-motion";
import Link from "next/link";
import { Linkedin, ArrowRight } from "lucide-react";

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

export default function OurPeoplePage() {
  return (
    <>
      <PageIntro
        title="The people behind DEJOIY Solutions."
        description="Operations, service and technology people who care about getting the details right for your customers."
      />
      <div className="section-wrap pt-16 md:pt-24 pb-24">
        <section>
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(3px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mb-14"
          >
            <div className="mb-4">
              <span className="badge">Leadership & Team</span>
            </div>
            <h2
              className="text-[clamp(1.8rem,4vw,3rem)] font-bold leading-tight tracking-tight"
              style={{ color: "#172554" }}
            >
              Meet the people behind DEJOIY
            </h2>
            <p
              className="mt-4 text-[15px] md:text-base leading-relaxed"
              style={{ color: "#55608A" }}
            >
              A modern workforce built around empathy, precision, security and
              execution quality.
            </p>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {people.map((person, index) => (
              <motion.div
                key={`${person.name}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.1 + index * 0.06,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-lg min-h-[380px] bg-paper-2"
              >
                <Image
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  src={person.image}
                  alt={person.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={
                    index >= 2
                      ? {
                          filter:
                            "brightness(1.35) contrast(1.1) saturate(1.1)",
                        }
                      : {}
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <div>
                    <h3
                      className="text-[15px] font-semibold leading-snug"
                      style={{ color: "#172554" }}
                    >
                      {person.name}
                    </h3>
                    <p
                      className="text-[11.5px] font-medium mt-0.5"
                      style={{ color: "#7C3AED" }}
                    >
                      {person.role}
                    </p>
                    <p
                      className="mt-2.5 text-[12px] leading-relaxed italic"
                      style={{ color: "#55608A" }}
                    >
                      "{person.quote}"
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <div className="relative overflow-hidden rounded-lg p-10 md:p-14 bg-mint-soft">
            <div className="relative max-w-3xl">
              <span className="badge mb-5 inline-flex">Growing Team</span>
              <h2
                className="text-2xl md:text-4xl font-bold leading-tight"
                style={{ color: "#172554" }}
              >
                We're thrilled to welcome more people to this wall
              </h2>
              <p
                className="mt-4 text-sm md:text-base leading-relaxed max-w-2xl"
                style={{ color: "#55608A" }}
              >
                The people you see here are shaping DEJOIY today — and we're
                excited to welcome many more innovators, builders and dreamers
                to our team.
              </p>
              <Link
                href="/careers"
                className="button-primary group mt-8"
              >
                See open roles
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
