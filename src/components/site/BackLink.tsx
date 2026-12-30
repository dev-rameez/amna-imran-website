import { useEffect, useState } from "react";
import { Link, useLocation, useRouter } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/** Where on Work With Me a homepage button lands. */
export type BackLinkSpot = "hero" | "elevate" | "lead-thrive";

/* Set by the homepage buttons, so the way back only appears for visitors who
   actually came from one of them. */
declare module "@tanstack/history" {
  interface HistoryState {
    backLink?: BackLinkSpot;
  }
}

/** Homepage button each spot is reached from. */
const ORIGIN: Record<BackLinkSpot, string> = {
  hero: "see-how-we-work",
  elevate: "explore-elevate",
  "lead-thrive": "explore-lead-thrive",
};

/** Quiet text link back to the exact spot on the homepage the visitor left. */
export function BackLink({ at, className }: { at: BackLinkSpot; className?: string }) {
  const router = useRouter();
  const cameFrom = useLocation({ select: (l) => l.state.backLink });
  /* Latched after mount: in-page links replace the history state, and the
     server never has it, so reading it during render would mismatch. */
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (cameFrom === at) setShow(true);
  }, [cameFrom, at]);

  if (!show) return null;
  return (
    <Link
      to="/"
      hash={ORIGIN[at]}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        /* Still on the entry they arrived on: stepping back restores the exact
           scroll position. Otherwise the link itself goes to the same button. */
        if (cameFrom === at) {
          e.preventDefault();
          router.history.back();
        }
      }}
      className={cn(
        "absolute z-10 inline-flex min-h-11 items-center gap-2 text-[length:var(--text-small)] font-medium leading-none underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-deep)]",
        className,
      )}
    >
      <span aria-hidden>←</span> Back
    </Link>
  );
}
