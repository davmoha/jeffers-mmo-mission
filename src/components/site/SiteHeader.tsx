import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import logoAsset from "@/assets/jeffers-mmo-logo.webp.asset.json";

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Results", href: "#results" },
  { label: "About", href: "#about" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-xl">
      <div className="site-container flex h-[5.25rem] items-center justify-between gap-5">
        <a href="#top" aria-label="Jeffers MMO Consulting home" className="shrink-0 rounded-md">
          <img
            src={logoAsset.url}
            alt="Jeffers MMO Consulting — Process, Budget, Evaluation"
            width={1200}
            height={419}
            className="h-auto w-[11.5rem] sm:w-[13.5rem]"
            fetchPriority="high"
          />
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-sm text-[0.8rem] font-bold text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="button-primary hidden !min-h-11 !px-5 lg:inline-flex">
          Book a consultation
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>

        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="grid size-12 place-items-center rounded-full border border-border bg-card text-foreground lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="animate-fade-up border-t border-border bg-background px-4 pb-6 pt-3 shadow-soft lg:hidden"
        >
          <div className="site-container !w-full">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-13 items-center border-b border-border text-base font-bold text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="button-primary mt-5 w-full"
            >
              Book a consultation
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
