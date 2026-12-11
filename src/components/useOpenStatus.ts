import { useEffect, useState } from "react";

/** Hungry Villa Radaur: open daily 10:00 – 22:00, delivery until 21:30 (IST) */
function compute() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const mins = h * 60 + m;
  const open = mins >= 10 * 60 && mins < 22 * 60;
  const delivering = mins >= 10 * 60 && mins < 21 * 60 + 30;
  return {
    open,
    delivering,
    label: open ? "Open now · Closes 10 PM" : mins < 10 * 60 ? "Closed · Opens 10 AM" : "Closed · Opens tomorrow 10 AM",
  };
}

export function useOpenStatus() {
  const [s, setS] = useState(compute);
  useEffect(() => {
    const id = window.setInterval(() => setS(compute()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return s;
}
