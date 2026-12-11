import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function Toast() {
  const [t, setT] = useState<{ message: string; sub?: string; key: number } | null>(null);

  useEffect(() => {
    let timer: number;
    const handler = (e: Event) => {
      const d = (e as CustomEvent).detail as { message: string; sub?: string };
      setT({ ...d, key: Date.now() });
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setT(null), 4200);
    };
    window.addEventListener("hv-toast", handler);
    return () => {
      window.removeEventListener("hv-toast", handler);
      window.clearTimeout(timer);
    };
  }, []);

  if (!t) return null;
  return (
    <div
      key={t.key}
      className="toast-in fixed bottom-24 left-1/2 z-[100] w-[92vw] max-w-sm rounded-2xl bg-ink px-4 py-3 text-cream shadow-2xl md:bottom-8"
      role="status"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sun" />
        <div>
          <p className="text-sm font-bold leading-tight">{t.message}</p>
          {t.sub && <p className="mt-0.5 text-xs text-cream/70">{t.sub}</p>}
        </div>
      </div>
    </div>
  );
}
