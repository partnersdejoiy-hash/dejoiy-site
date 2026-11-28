import PageIntro from "../components/PageIntro";
import ServiceCard from "../components/ServiceCard";
import CallToAction from "../components/CallToAction";
import { services } from "../data/services";
export default function Services() {
  return (
    <>
      <PageIntro
        title="The support behind your next stage of growth."
        description="Customer care, back-office support and specialist workflows. Explore the service that fits your business, then shape the delivery plan with us."
      />
      <section className="section-wrap pt-16 md:pt-24" aria-label="All services">
        <ul className="docket-rack">
          {services.map((s) => (
            <li key={s.slug}>
              <ServiceCard slug={s.slug} />
            </li>
          ))}
        </ul>
        <div className="docket-rack-end" aria-hidden="true" />
      </section>
      <CallToAction />
    </>
  );
}
