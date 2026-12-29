import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

/** Round arrow, bottom right, that returns the visitor to the top of the page.
    Stays hidden until they have scrolled most of a screen. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => setShow(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      className={cn(
        "fixed bottom-5 right-4 z-30 inline-flex size-11 items-center justify-center rounded-full border border-[var(--gold)] bg-background text-foreground shadow-[var(--shadow-card)] transition-[opacity,visibility,color,background-color] duration-300 hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-deep)] md:bottom-8 md:right-8 md:size-12",
        show ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <ArrowUp aria-hidden className="size-5" strokeWidth={1.5} />
    </button>
  );
}
