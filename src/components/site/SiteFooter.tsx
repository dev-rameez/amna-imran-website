import { Link } from "@tanstack/react-router";
import { Container, Reveal } from "./primitives";
import icfLogo from "@/assets/icf-acc.png";
import gallupLogo from "@/assets/gallup-strengths.png";
import cdpLogo from "@/assets/cdp.png";
import inseadLogo from "@/assets/insead.png";
import logoMark from "@/assets/logo.png";

const NAV = [
  ["/work-with-me", "Work With Me"],
  ["/organizations", "Organizations"],
  ["/about", "About"],
  ["/insights", "Insights"],
  ["/contact", "Contact"],
] as const;

const CREDENTIALS = [
  { logo: icfLogo, label: "ICF ACC Certified", wide: false },
  { logo: gallupLogo, label: "Gallup Certified CliftonStrengths Coach", wide: false },
  { logo: cdpLogo, label: "Certified Diversity Professional (CDP®)", wide: false },
  { logo: inseadLogo, label: "Gender Specialist trained at INSEAD", wide: true },
];

function FooterColumns() {
  return (
    <div className="grid gap-12 md:grid-cols-12 md:gap-x-10">
      <div className="md:col-span-5">
        <Link to="/" aria-label="Amna Imran home" className="inline-flex items-center gap-3.5">
          <img
            src={logoMark}
            alt=""
            aria-hidden
            className="h-10 w-auto shrink-0"
            draggable={false}
          />
          <span>
            <span className="block font-serif text-[1.6rem] leading-none tracking-[-0.01em] text-foreground">
              Amna Imran
            </span>
            <span className="eyebrow mt-2 block text-copy-muted">
              Coaching · Consulting
            </span>
          </span>
        </Link>
        <p className="mt-6 max-w-sm text-[length:var(--text-small)] leading-[1.7] text-copy">
          Executive coaching and organizational consulting for high potential women navigating
          advancement in complex environments.
        </p>
      </div>

      <nav aria-label="Footer" className="md:col-span-3">
        <p className="eyebrow mb-5 text-copy-muted">Navigate</p>
        <ul className="space-y-3">
          {NAV.map(([to, label]) => (
            <li key={to}>
              <Link
                to={to}
                className="text-[length:var(--text-small)] text-copy transition-colors hover:text-foreground"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="space-y-4 md:col-span-4">
        {CREDENTIALS.map((c) => (
          <li key={c.label} className="flex items-center gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-background/70">
              <img
                src={c.logo}
                alt=""
                aria-hidden
                loading="lazy"
                className={c.wide ? "h-10 w-auto max-w-none object-left" : "h-8 w-8 object-contain"}
              />
            </span>
            <span className="text-[length:var(--text-small)] leading-snug text-copy">
              {c.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterLegal() {
  return (
    <div className="mt-14 flex flex-col gap-3 border-t border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] pt-8 text-[length:var(--text-small)] text-copy-muted sm:flex-row sm:items-center sm:justify-between">
      <div>© {new Date().getFullYear()} Amna Imran. All rights reserved.</div>
      <div className="eyebrow text-foreground">
        Strategy · Coaching · Advancement
      </div>
    </div>
  );
}

/** The client-approved light footer, shared by every page. */
export function SiteFooter() {
  return (
    <footer style={{ background: "var(--warm-cream)" }}>
      <Container className="py-16 md:py-20">
        <Reveal variant="fade-up" duration="slow">
          <FooterColumns />
          <FooterLegal />
        </Reveal>
      </Container>
    </footer>
  );
}
