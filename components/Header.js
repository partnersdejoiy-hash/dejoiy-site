import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Brand from "./Brand";
import ScrollProgress from "./ScrollProgress";
const links = [
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Case studies", "/case-studies"],
  ["Trust", "/trust"],
  ["About", "/about"],
  ["Careers", "/careers"],
  ["Help & Docs", "/help"],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const toggle = useRef(null);
  const current = (href) =>
    router.asPath === href || router.asPath.startsWith(href + "/")
      ? "page"
      : undefined;
  useEffect(() => {
    setOpen(false);
  }, [router.asPath]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="site-header" data-scrolled={scrolled || open}>
        <ScrollProgress />
        <div className="section-wrap header-row">
          <Brand />
          <nav aria-label="Main navigation" className="desktop-nav">
            {links.map(([label, href]) => (
              <Link key={href} href={href} aria-current={current(href)}>
                {label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="button-primary header-cta">
            Discuss your needs <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <button
            ref={toggle}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="mobile-nav"
          hidden={!open}
        >
          {links.map(([label, href]) => (
            <Link href={href} key={href} aria-current={current(href)}>
              {label}
              <span aria-hidden="true">→</span>
            </Link>
          ))}
          <div className="mobile-nav-ctas">
            <Link href="/contact" className="button-primary">
              Talk to DEJOIY
            </Link>
            <a href="https://www.dejoiy.co.in" className="button-secondary">
              dejoiy.co.in
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
