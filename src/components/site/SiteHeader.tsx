import { useEffect, useState, type MouseEvent } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "./primitives";
import logoSrc from "@/assets/logo.png";

type NavItem = {
  to: "/" | "/work-with-me" | "/organizations" | "/about" | "/insights" | "/contact";
  label: string;
};

const NAV: readonly NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/work-with-me", label: "Work With Me" },
  { to: "/organizations", label: "Organizations" },
  { to: "/about", label: "About" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
];

const NAV_LINK = cn(
  "relative py-2 text-[length:var(--text-small)] font-medium tracking-wide text-foreground/90 transition-colors hover:text-foreground",
  "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[var(--gold-deep)] after:transition-transform after:duration-[var(--motion-interaction)] after:ease-[var(--ease-out-soft)] hover:after:scale-x-100",
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold-deep)]",
);

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const { pathname } = useLocation();

  /* Compact the header once the hero starts leaving, so it takes less of the
     viewport while scrolling. Skipped entirely under reduced-motion. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => setCompact(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* A link to the page you are already on does nothing by default, so on the
     homepage the logo and Home return to the top instead. */
  const homeToTop = (e: MouseEvent, to: string) => {
    if (to !== "/" || pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-background/85 backdrop-blur transition-[background-color,border-color,box-shadow] duration-[var(--motion-interaction)] ease-[var(--ease-out-soft)] supports-[backdrop-filter]:bg-background/70",
        compact
          ? "border-[var(--hairline)] shadow-[0_10px_30px_-24px_color-mix(in_oklab,var(--charcoal)_45%,transparent)]"
          : "border-[var(--hairline)]/60",
      )}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between transition-[height] duration-[var(--motion-interaction)] ease-[var(--ease-out-soft)]",
            compact ? "h-16" : "h-20",
          )}
        >
          <Link to="/" aria-label="Amna Imran home" onClick={(e) => homeToTop(e, "/")} className="flex items-center gap-3">
            <img
              src={logoSrc}
              alt="Amna Imran"
              className={cn(
                "w-auto select-none transition-[height] duration-[var(--motion-interaction)] ease-[var(--ease-out-soft)]",
                compact ? "h-11 md:h-12" : "h-14 md:h-16",
              )}
              draggable={false}
            />
            <span className="hidden sm:flex lg:hidden xl:flex flex-col leading-none">
              <span className="text-[0.625rem] uppercase tracking-[0.22em] text-copy-muted">
                Coaching · Consulting
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={(e) => homeToTop(e, item.to)}
                className={cn(NAV_LINK, pathname === item.to && "text-foreground after:scale-x-100")}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link to="/contact" className="cta-secondary px-5 py-3">
              Book a Call <span aria-hidden className="cta-arrow">→</span>
            </Link>
          </div>

          <button
            className="lg:hidden -mr-2 p-3 transition-colors hover:text-[var(--gold-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-deep)]"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </Container>

      {open && (
        <div className="lg:hidden border-t border-[var(--hairline)]/60 bg-background">
          <Container className="py-6 flex flex-col gap-5">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={(e) => {
                  setOpen(false);
                  homeToTop(e, item.to);
                }}
                /* py-2.5 rather than py-1: at body size that lifts the tap
                   target from roughly 30px to 41px, which is a comfortable
                   thumb target without changing the menu's spacing rhythm. */
                className="py-2.5 text-[length:var(--text-body)] text-foreground/90 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold-deep)]"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="cta-secondary mt-2 w-full">
              Book a Call <span aria-hidden className="cta-arrow">→</span>
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
