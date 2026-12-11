import { ArrowDown, Bike, Clock, Leaf, MapPin, Star } from "lucide-react";
import { OrderButton } from "./OrderButton";
import { IMG } from "../data/menu";
import { useOpenStatus } from "./useOpenStatus";
import { cn } from "../utils/cn";

export function Hero() {
  const status = useOpenStatus();
  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28">
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-sun/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-brand/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-2 lg:pb-28">
        <div className="rise">
          <div className="inline-flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold",
                status.open ? "bg-leaf/10 text-leaf" : "bg-brand/10 text-brand"
              )}
            >
              <span className={cn("h-2 w-2 rounded-full", status.open ? "animate-pulse bg-leaf" : "bg-brand")} />
              {status.label}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/5 px-3 py-1.5 text-xs font-bold">
              <Leaf className="h-3.5 w-3.5 text-leaf" /> 100% Vegetarian menu
            </span>
          </div>

          <h1 className="font-display mt-6 text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Radaur's <span className="relative inline-block text-brand">hungriest
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none">
                <path d="M2 8c60-8 140-8 296-2" stroke="#ffb41f" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>{" "}
            cravings, <br className="hidden sm:block" />
            delivered hot.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/70">
            Cheesy pizzas, stacked burgers, creamy pasta, momos and thick shakes – all made fresh at the Old Bus Stand,
            Radaur. Pick your favourite, tap <b className="text-ink">Order</b> and we'll take you straight to Zomato.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <OrderButton className="rounded-full bg-brand px-8 py-4 text-base text-white shadow-xl shadow-brand/30 hover:-translate-y-0.5 hover:bg-brand-dark">
              <Bike className="h-5 w-5" /> Order on Zomato
            </OrderButton>
            <a
              href="#offers"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-7 py-3.5 font-bold transition hover:bg-ink hover:text-cream"
            >
              See today's offers <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6">
            {[
              { k: "4.3★", v: "173 Google reviews" },
              { k: "₹79", v: "Burgers start at" },
              { k: "10–10", v: "Open every day" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-3xl font-extrabold text-ink">{s.k}</dt>
                <dd className="mt-1 text-xs font-semibold text-ink/60">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* visual */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-square">
            <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-brand/30" />
            <div className="absolute inset-6 overflow-hidden rounded-full border-[10px] border-white shadow-2xl shadow-brand/20 sm:inset-8">
              <img src={IMG.heroPizza} alt="Cheesy pizza from Hungry Villa Radaur" className="h-full w-full object-cover" />
            </div>

            <div className="absolute -left-2 top-12 animate-float rounded-2xl bg-white p-3 pr-5 shadow-xl sm:-left-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-sun text-lg">⭐</span>
                <div>
                  <p className="text-sm font-extrabold leading-none">4.3 on Google</p>
                  <p className="mt-1 text-[11px] font-medium text-ink/60">173 happy reviews</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-2 bottom-20 animate-float rounded-2xl bg-ink p-3 pr-5 text-cream shadow-xl [animation-delay:1.5s] sm:-right-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-lg">🍔</span>
                <div>
                  <p className="text-sm font-extrabold leading-none">Burgers ₹79</p>
                  <p className="mt-1 text-[11px] text-cream/60">Aloo Tikki classic</p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-6 left-6 hidden rounded-2xl bg-white px-4 py-3 shadow-xl sm:block">
              <p className="flex items-center gap-1.5 text-xs font-bold"><Clock className="h-4 w-4 text-brand" /> Delivery till 9:30 PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto -mt-6 max-w-7xl px-4 pb-4 sm:px-6">
        <div className="grid gap-3 rounded-3xl bg-white p-4 shadow-xl shadow-ink/5 sm:grid-cols-3 sm:p-5">
          {[
            { i: <MapPin className="h-5 w-5" />, t: "Old Bus Stand, near ICICI Bank", s: "Radaur, Haryana 135133" },
            { i: <Star className="h-5 w-5" />, t: "₹200–400 per person", s: "Pizza · Burgers · Fast food" },
            { i: <Bike className="h-5 w-5" />, t: "Delivery · Takeaway · Dine-in", s: "Order online via Zomato" },
          ].map((x) => (
            <div key={x.t} className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">{x.i}</span>
              <div>
                <p className="text-sm font-bold">{x.t}</p>
                <p className="text-xs text-ink/60">{x.s}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
