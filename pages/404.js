import Link from "next/link";
import { Home, LifeBuoy } from "lucide-react";
import SEO from "../components/SEO";

export default function Custom404() {
  return (
    <>
      <SEO title="Page not found" description="This page does not exist or has moved." noindex />
      <section className="lost">
        <div className="section-wrap">
          <p className="lost-code" aria-hidden="true">
            404
          </p>
          <h1>This docket went missing.</h1>
          <p className="lede mx-auto mt-4">
            The page you’re looking for doesn’t exist or may have moved. Let’s
            get you to the right desk.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/" className="button-primary">
              <Home size={17} aria-hidden="true" /> Back to home
            </Link>
            <Link href="/help" className="button-secondary">
              <LifeBuoy size={17} aria-hidden="true" /> Help & Docs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
