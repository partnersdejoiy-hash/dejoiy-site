import Image from "next/image";
import PageIntro from "../components/PageIntro";
import CallToAction from "../components/CallToAction";
import { industries } from "../data/industries";

export default function IndustriesPage() {
  return (
    <>
      <PageIntro
        title="Support shaped by your industry."
        description="Every sector has its own policies, peaks and sensitive moments. DEJOIY Solutions builds the workflow, training and quality checks around yours."
      />
      <section className="section-wrap pt-16 md:pt-24" aria-label="Industries we support">
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 list-none p-0 m-0">
          {industries.map((industry) => (
            <li key={industry.title}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-paper-2">
                <Image
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  src={industry.image}
                  alt=""
                  className="object-cover"
                />
              </div>
              <h2 className="mt-5 text-2xl font-semibold leading-tight tracking-tight m-0">
                {industry.title}
              </h2>
              <p className="mt-2 font-semibold text-ink">{industry.short}</p>
              <p className="mt-2 text-ink-2 leading-relaxed">{industry.description}</p>
            </li>
          ))}
        </ul>
      </section>
      <CallToAction />
    </>
  );
}
