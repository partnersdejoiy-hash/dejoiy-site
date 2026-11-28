import "@fontsource-variable/inter";
import "@fontsource-variable/bricolage-grotesque";
import "../styles/globals.css";
import { useEffect } from "react";
import Script from "next/script";
import { useRouter } from "next/router";
import { MotionConfig } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import ErrorBoundary from "../components/ErrorBoundary";
// Joi guide: which script lines to use for a URL (first path segment)
function joiPage(path) {
  const seg = (path || "/").split(/[?#]/)[0].split("/")[1] || "home";
  return seg;
}

export default function App({ Component, pageProps }) {
  const router = useRouter();
  useEffect(() => {
    // data-route picks the page-intro stock colour in globals.css
    const setRoute = (url) => {
      const parts = (url || "/").split(/[?#]/)[0].split("/").filter(Boolean);
      document.body.dataset.route = parts[parts.length - 1] || "home";
    };
    setRoute(router.asPath);
    const onRoute = (url) => {
      setRoute(url);
      window.joiGuide?.setPage(joiPage(url));
    };
    router.events.on("routeChangeComplete", onRoute);
    return () => router.events.off("routeChangeComplete", onRoute);
  }, [router.events]);
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <SEO />
        <Header />
        <main id="main-content" tabIndex={-1}>
          <Component {...pageProps} />
        </main>
        <Footer />
        <Script src="/joi/joi-lines.js" strategy="afterInteractive" />
      </MotionConfig>
    </ErrorBoundary>
  );
}
