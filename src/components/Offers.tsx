import { ArrowUpRight, Flame } from "lucide-react";
import { offers } from "../data/menu";
import { OrderButton } from "./OrderButton";
import { cn } from "../utils/cn";

const themes = {
  red: "bg-brand text-white",
  sun: "bg-sun text-ink",
  dark: "bg-ink text-cream",
  green: "bg-leaf text-white",
};

export function SectionHead({ eyebrow, title, sub, center = false }: { eyebrow: string; title: string; sub?: string; center?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-brand">{eyebrow}</p>
      <h2 className="font-display mt-3 text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-base text-ink/65 sm:text-lg">{sub}</p>}
    </div>
  );
}

export function Offers() {
  return (
    <section id="offers" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead
          eyebrow="Special offers"
          title="Deals that make your wallet smile."
          sub="Fresh offers straight from the Hungry Villa counter. Tap any deal and we'll open it on Zomato."
        />
        <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-2 text-sm font-bold text-brand">
          <Flame className="h-4 w-4" /> Limited-time · while stocks last
        </span>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {offers.map((o, i) => (
          <article
            key={o.title}
            className={cn(
              "group relative flex min-h-[19rem] overflow-hidden rounded-[2rem] p-7 sm:p-9",
              themes[o.theme],
              i === 0 && "md:col-span-2 md:min-h-[23rem]"
            )}
          >
            <img
              src={o.image}
              alt=""
              loading="lazy"
              className={cn(
                "absolute bottom-0 right-0 h-full object-cover opacity-30 transition duration-700 group-hover:scale-105 sm:opacity-100",
                "w-full sm:w-[48%] sm:[mask-image:linear-gradient(to_right,transparent,black_45%)]",
                i === 0 && "md:w-[52%]"
              )}
            />
            <div className="grain pointer-events-none absolute inset-0" />
            <div className="relative z-10 flex max-w-md flex-col justify-between">
              <div>
                <span className="inline-block rounded-full bg-black/20 px-3 py-1 text-xs font-extrabold uppercase tracking-widest">
                  {o.kicker}
                </span>
                <h3 className={cn("font-display mt-4 font-extrabold leading-[1.02] tracking-tight", i === 0 ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl")}>
                  {o.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed opacity-85 sm:text-base">{o.desc}</p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <OrderButton
                  item={o.orderItem}
                  className={cn(
                    "rounded-full px-6 py-3 text-sm shadow-lg hover:-translate-y-0.5",
                    o.theme === "sun" ? "bg-ink text-cream" : "bg-white text-ink"
                  )}
                >
                  Order this <ArrowUpRight className="h-4 w-4" />
                </OrderButton>
                {o.price && <span className="font-display text-3xl font-extrabold">{o.price}</span>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-ink/50">
        Offers & prices may change. Confirm today's BOGO by calling 88130-00506 or check live deals on Zomato.
      </p>
    </section>
  );
}
