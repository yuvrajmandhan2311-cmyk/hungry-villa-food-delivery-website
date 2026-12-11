import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { OrderButton } from "./OrderButton";
import { PHONE_PRIMARY } from "../data/menu";
import { cn } from "../utils/cn";

const links = [
  { href: "#offers", label: "Offers" },
  { href: "#favourites", label: "Favourites" },
  { href: "#menu", label: "Menu" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit us" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-xl shadow-lg shadow-brand/30 -rotate-6">🍕</span>
      <span className="font-display leading-none">
        <span className={cn("block text-xl font-extrabold tracking-tight", light ? "text-cream" : "text-ink")}>
          Hungry Villa
        </span>
        <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-brand">Radaur</span>
      </span>
    </a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all",
        scrolled || open ? "bg-cream/90 shadow-sm backdrop-blur-lg" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-semibold text-ink/70 transition hover:text-brand">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${PHONE_PRIMARY}`}
            className="flex items-center gap-2 rounded-full border-2 border-ink/10 px-4 py-2 text-sm font-bold hover:border-brand hover:text-brand"
          >
            <Phone className="h-4 w-4" /> Call
          </a>
          <OrderButton className="rounded-full bg-brand px-5 py-2.5 text-sm text-white shadow-lg shadow-brand/30 hover:bg-brand-dark">
            Order on Zomato
          </OrderButton>
        </div>
        <button
          aria-label="Toggle menu"
          className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-ink/10 px-4 pb-5 pt-2 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-ink/5 py-3 font-display text-lg font-bold"
            >
              {l.label}
            </a>
          ))}
          <OrderButton className="mt-4 w-full rounded-full bg-brand py-3 text-white">Order on Zomato</OrderButton>
        </div>
      )}
    </header>
  );
}
