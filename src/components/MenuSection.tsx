import { useMemo, useState } from "react";
import { Flame, Search, X } from "lucide-react";
import { categories, items, type CatId, type Item } from "../data/menu";
import { OrderButton } from "./OrderButton";
import { SectionHead } from "./Offers";
import { cn } from "../utils/cn";

function VegMark() {
  return (
    <span className="inline-grid h-4 w-4 shrink-0 place-items-center rounded-[3px] border-[1.5px] border-leaf" title="Vegetarian">
      <span className="h-2 w-2 rounded-full bg-leaf" />
    </span>
  );
}

function ItemCard({ item }: { item: Item }) {
  return (
    <div className="group flex flex-col justify-between rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-lg hover:ring-brand/30">
      <div>
        <div className="flex items-start gap-2">
          <span className="mt-1"><VegMark /></span>
          <h4 className="font-display text-base font-bold leading-snug">{item.name}</h4>
          {item.spicy && <Flame className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-label="Spicy" />}
        </div>
        {item.desc && <p className="mt-1.5 pl-6 text-xs leading-relaxed text-ink/60">{item.desc}</p>}
      </div>
      <div className="mt-4 flex items-center justify-between pl-6">
        <span className="font-display text-xl font-extrabold">₹{item.price}</span>
        <OrderButton
          item={item.name}
          className="rounded-full border-2 border-brand px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-brand hover:bg-brand hover:text-white"
        >
          Order
        </OrderButton>
      </div>
    </div>
  );
}

export function MenuSection() {
  const [active, setActive] = useState<CatId | "all">("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"menu" | "low" | "high">("menu");

  const query = q.trim().toLowerCase();

  const sections = useMemo(() => {
    return categories
      .filter((c) => active === "all" || c.id === active || query)
      .map((c) => {
        let list = items.filter((i) => i.cat === c.id);
        if (query) list = list.filter((i) => (i.name + " " + (i.desc ?? "") + " " + i.sub).toLowerCase().includes(query));
        if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
        if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
        const subs: { name: string; items: Item[] }[] = [];
        if (sort === "menu") {
          list.forEach((i) => {
            let s = subs.find((x) => x.name === i.sub);
            if (!s) subs.push((s = { name: i.sub, items: [] }));
            s.items.push(i);
          });
        } else if (list.length) subs.push({ name: "", items: list });
        return { cat: c, subs, count: list.length };
      })
      .filter((s) => s.count > 0);
  }, [active, query, sort]);

  const total = sections.reduce((n, s) => n + s.count, 0);

  return (
    <section id="menu" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead
          eyebrow="Full menu"
          title="Pick it. Tap it. Zomato does the rest."
          sub={`${items.length} dishes, all vegetarian. Every “Order” button opens Hungry Villa on Zomato.`}
        />

        {/* controls */}
        <div className="sticky top-16 z-30 -mx-4 mt-10 bg-cream/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative lg:w-80">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search pizza, momos, paneer…"
                className="w-full rounded-full border-2 border-ink/10 bg-white py-3 pl-11 pr-10 text-sm font-medium outline-none transition focus:border-brand"
              />
              {q && (
                <button onClick={() => setQ("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 hover:bg-ink/5">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="no-scrollbar -mx-4 flex flex-1 gap-2 overflow-x-auto px-4 lg:mx-0 lg:px-0">
              {[{ id: "all" as const, label: "All", emoji: "✨" }, ...categories].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition",
                    active === c.id && !query ? "bg-ink text-cream shadow-lg" : "bg-white text-ink/70 ring-1 ring-ink/10 hover:text-brand"
                  )}
                >
                  <span className="mr-1.5">{c.emoji}</span>
                  {c.label}
                </button>
              ))}
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="rounded-full border-2 border-ink/10 bg-white px-4 py-2.5 text-sm font-bold outline-none focus:border-brand"
              aria-label="Sort dishes"
            >
              <option value="menu">Menu order</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </div>
        </div>

        <div className="mt-8 space-y-16">
          {sections.map(({ cat, subs }) => (
            <div key={cat.id}>
              <div className="relative flex items-end overflow-hidden rounded-3xl bg-ink p-6 text-cream sm:p-8">
                <img src={cat.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
                <div className="relative">
                  <h3 className="font-display text-3xl font-extrabold sm:text-4xl">
                    <span className="mr-2">{cat.emoji}</span>
                    {cat.label}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-cream/75">{cat.blurb}</p>
                </div>
              </div>

              <div className="mt-6 space-y-8">
                {subs.map((s) => (
                  <div key={s.name || "all"}>
                    {s.name && (
                      <h4 className="mb-3 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand">
                        {s.name}
                        <span className="h-px flex-1 bg-brand/20" />
                      </h4>
                    )}
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {s.items.map((it) => (
                        <ItemCard key={it.id} item={it} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {total === 0 && (
            <div className="rounded-3xl bg-white p-12 text-center ring-1 ring-ink/5">
              <p className="text-5xl">🍽️</p>
              <p className="font-display mt-4 text-2xl font-extrabold">Nothing matched “{q}”</p>
              <p className="mt-2 text-ink/60">Try “pizza”, “paneer” or “shake”.</p>
              <button onClick={() => setQ("")} className="mt-5 rounded-full bg-ink px-6 py-2.5 text-sm font-bold text-cream">
                Clear search
              </button>
            </div>
          )}
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 rounded-3xl bg-brand p-8 text-center text-white sm:p-12">
          <h3 className="font-display text-3xl font-extrabold sm:text-4xl">Can't decide? Browse everything on Zomato.</h3>
          <p className="max-w-lg text-white/80">See live prices, offers and delivery time for your address.</p>
          <OrderButton className="rounded-full bg-white px-8 py-3.5 text-brand shadow-xl hover:-translate-y-0.5">
            Open Hungry Villa on Zomato
          </OrderButton>
        </div>
      </div>
    </section>
  );
}
