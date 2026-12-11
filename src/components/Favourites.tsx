import { Heart } from "lucide-react";
import { favourites } from "../data/menu";
import { OrderButton } from "./OrderButton";
import { SectionHead } from "./Offers";

export function Favourites() {
  return (
    <section id="favourites" className="bg-ink py-20 text-cream sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="[&_p]:text-sun [&_h2]:text-cream [&_p:last-child]:text-cream/60">
          <SectionHead
            eyebrow="Crowd favourites"
            title="What Radaur keeps coming back for."
            sub="Our most-loved dishes – tap order and we'll jump you to the same dish on Zomato."
          />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favourites.map((f) => (
            <article key={f.name} className="group overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/10">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={f.image} alt={f.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-1 text-xs font-extrabold text-ink">
                  <Heart className="h-3 w-3 fill-current" /> {f.tag}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-extrabold leading-tight">{f.name}</h3>
                  <span className="font-display text-2xl font-extrabold text-sun">₹{f.price}</span>
                </div>
                <p className="mt-2 text-sm text-cream/60">{f.desc}</p>
                <OrderButton item={f.name} className="mt-5 w-full rounded-full bg-brand py-3 text-sm text-white hover:bg-white hover:text-brand">
                  Order on Zomato
                </OrderButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
