import { Clock, ExternalLink, MapPin, MessageCircle, Phone, Quote, Star } from "lucide-react";
import { OrderButton } from "./OrderButton";
import { SectionHead } from "./Offers";
import { Logo } from "./Navbar";
import { PHONE_PRIMARY, PHONE_PRIMARY_LABEL, PHONE_SECONDARY, PHONE_SECONDARY_LABEL, reviews } from "../data/menu";
import { useOpenStatus } from "./useOpenStatus";
import { cn } from "../utils/cn";

export function Ribbon() {
  const words = ["Pizza", "Burgers", "Pasta", "Noodles", "Momos", "Wraps", "Shakes", "Dosa", "Garlic Bread", "Tacos", "Fries", "Pav Bhaji"];
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden bg-brand py-4 text-white">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="font-display flex items-center gap-10 text-2xl font-extrabold uppercase tracking-wide">
            {w} <span className="text-sun">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function HowItWorks() {
  const steps = [
    { n: "01", t: "Browse the menu", d: "Explore pizzas, burgers, momos & more – with live search and prices." },
    { n: "02", t: "Tap Order", d: "Hit the Order button on any dish or offer you like." },
    { n: "03", t: "Zomato opens", d: "We take you to Hungry Villa on Zomato with your dish name copied for quick search." },
    { n: "04", t: "Hot at your door", d: "Pay on Zomato, track your order and dig in." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <SectionHead eyebrow="How it works" title="From craving to doorstep in four taps." center />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.n} className="relative rounded-3xl bg-white p-7 ring-1 ring-ink/5">
            <span className="font-display text-6xl font-extrabold text-sun/70">{s.n}</span>
            <h3 className="font-display mt-3 text-xl font-extrabold">{s.t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="bg-sun/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead eyebrow="Loved locally" title="Radaur has been talking." />
          <div className="flex flex-wrap gap-3">
            {[
              { s: "4.3", l: "Google · 173 reviews" },
              { s: "4.1", l: "Justdial · 765 votes" },
              { s: "4.0", l: "Zomato delivery · 530" },
            ].map((r) => (
              <div key={r.l} className="rounded-2xl bg-white px-5 py-3 shadow-sm">
                <p className="font-display flex items-center gap-1.5 text-2xl font-extrabold">
                  {r.s} <Star className="h-5 w-5 fill-sun text-sun" />
                </p>
                <p className="text-xs font-semibold text-ink/60">{r.l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <figure key={i} className={cn("relative rounded-3xl bg-white p-7 shadow-sm", i === 1 && "md:-translate-y-4")}>
              <Quote className="h-8 w-8 text-brand/30" />
              <blockquote className="mt-3 text-[15px] leading-relaxed">“{r.text}”</blockquote>
              <figcaption className="mt-6 flex items-center justify-between text-xs">
                <span className="font-bold">{r.who}</span>
                <span className="rounded-full bg-brand/10 px-3 py-1 font-bold text-brand">{r.tag}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Visit() {
  const status = useOpenStatus();
  return (
    <section id="visit" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <SectionHead eyebrow="Visit or call" title="Find us at the Old Bus Stand." sub="Dine-in, takeaway or delivery – we're open every day." />
      <div className="mt-12 grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-ink/5">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-brand" />
              <div>
                <h3 className="font-display text-lg font-extrabold">Address</h3>
                <p className="mt-1 text-sm text-ink/70">Old Bus Stand, near ICICI Bank, Yamunanagar Road, Radaur, Haryana 135133</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Hungry+Villa+Radaur+Old+Bus+Stand+Radaur+Haryana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
                >
                  Get directions <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 ring-1 ring-ink/5">
            <div className="flex gap-4">
              <Clock className="mt-1 h-6 w-6 shrink-0 text-brand" />
              <div className="flex-1">
                <h3 className="font-display text-lg font-extrabold">Opening hours</h3>
                <p className={cn("mt-1 text-sm font-bold", status.open ? "text-leaf" : "text-brand")}>{status.label}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-ink/70">
                  <li className="flex justify-between"><span>Monday – Sunday</span><b className="text-ink">10:00 AM – 10:00 PM</b></li>
                  <li className="flex justify-between"><span>Delivery</span><b className="text-ink">until 9:30 PM</b></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-ink p-6 text-cream">
            <div className="flex gap-4">
              <Phone className="mt-1 h-6 w-6 shrink-0 text-sun" />
              <div>
                <h3 className="font-display text-lg font-extrabold">Call for orders</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  <a href={`tel:${PHONE_PRIMARY}`} className="rounded-full bg-sun px-4 py-2 text-sm font-extrabold text-ink">{PHONE_PRIMARY_LABEL}</a>
                  <a href={`tel:${PHONE_SECONDARY}`} className="rounded-full bg-white/10 px-4 py-2 text-sm font-extrabold">{PHONE_SECONDARY_LABEL}</a>
                </div>
                <a
                  href={`https://wa.me/${PHONE_PRIMARY.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-sun hover:underline"
                >
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="min-h-[24rem] overflow-hidden rounded-3xl ring-1 ring-ink/10 lg:col-span-3">
          <iframe
            title="Hungry Villa Radaur on Google Maps"
            src="https://maps.google.com/maps?q=Hungry+Villa+Radaur+Old+Bus+Stand+near+ICICI+Bank+Radaur&output=embed"
            className="h-full min-h-[24rem] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-16 text-cream md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-center">
          <div>
            <Logo light />
            <p className="mt-4 max-w-sm text-sm text-cream/60">
              Pure vegetarian pizzas, burgers, pasta, momos and more – served fresh in Radaur since day one.
            </p>
          </div>
          <OrderButton className="rounded-full bg-brand px-8 py-4 text-white shadow-xl shadow-brand/30 hover:bg-white hover:text-brand">
            Order on Zomato
          </OrderButton>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Hungry Villa Radaur. All rights reserved.</p>
          <p>Old Bus Stand, near ICICI Bank, Radaur · {PHONE_PRIMARY_LABEL} · {PHONE_SECONDARY_LABEL}</p>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-ink/10 bg-cream/95 p-3 backdrop-blur md:hidden">
      <a href={`tel:${PHONE_PRIMARY}`} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-cream" aria-label="Call Hungry Villa">
        <Phone className="h-5 w-5" />
      </a>
      <OrderButton className="h-12 flex-1 rounded-full bg-brand text-white shadow-lg shadow-brand/30">Order on Zomato</OrderButton>
    </div>
  );
}
