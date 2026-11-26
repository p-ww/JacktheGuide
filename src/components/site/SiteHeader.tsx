import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Mark } from "./Mark";
import { btn } from "./ui";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Meet Jack" },
  { to: "/trips", label: "The Trips" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:bg-paper focus:px-4 focus:py-2 focus:text-bark">
        Skip to content
      </a>
      <p className="bg-bark px-4 py-1.5 text-center text-[0.75rem] tracking-[0.06em] text-paper/90">
        Concept preview · Trips and prices proposed · AI-created photos based on Jack
      </p>
      <div className="border-b border-paper/10 bg-pine text-paper">
        <div className="container-page flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <Mark className="h-9 w-9 text-brass" />
            <span className="leading-none">
              <span className="block font-serif text-2xl font-semibold">Jack, the Guide</span>
              <span className="label-caps mt-1 block text-[0.62rem] text-brass">Salida, Colorado</span>
            </span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="text-[0.95rem] text-paper/85 hover:text-paper data-[status=active]:text-paper data-[status=active]:underline data-[status=active]:decoration-brass data-[status=active]:underline-offset-8">
                {n.label}
              </Link>
            ))}
            <Link to="/plan" className={btn({ variant: "brass", className: "px-5 py-2.5" })}>Plan a day</Link>
          </nav>
          <button type="button" className="p-2 md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="border-t border-paper/15 md:hidden">
            <ul className="container-page flex flex-col py-4">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} activeOptions={{ exact: true }} onClick={() => setOpen(false)} className="block border-b border-paper/10 py-3 font-serif text-2xl data-[status=active]:text-brass">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <Link to="/plan" onClick={() => setOpen(false)} className={btn({ variant: "brass", className: "w-full" })}>Plan a day</Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}

