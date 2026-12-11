import type { ReactNode } from "react";
import { ZOMATO_URL } from "../data/menu";
import { cn } from "../utils/cn";

/** Fires a toast event handled by <Toast /> */
function notify(message: string, sub?: string) {
  window.dispatchEvent(new CustomEvent("hv-toast", { detail: { message, sub } }));
}

interface Props {
  /** name of the dish/offer the visitor was viewing */
  item?: string;
  className?: string;
  children?: ReactNode;
  title?: string;
}

/**
 * Opens the Hungry Villa page on Zomato in a new tab.
 * The dish the visitor was viewing is copied to the clipboard so they can
 * paste it in Zomato's "Search within menu" and land on the same thing.
 */
export function OrderButton({ item, className, children, title }: Props) {
  const handle = () => {
    if (item) {
      try {
        navigator.clipboard?.writeText(item).catch(() => {});
      } catch {
        /* clipboard not available – ignore */
      }
      notify(`Opening Zomato for “${item}”`, "Name copied – paste it in Zomato's menu search.");
    } else {
      notify("Opening Hungry Villa on Zomato");
    }
  };

  return (
    <a
      href={ZOMATO_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handle}
      title={title ?? (item ? `Order ${item} on Zomato` : "Order on Zomato")}
      className={cn("inline-flex items-center justify-center gap-2 font-semibold transition", className)}
    >
      {children ?? "Order on Zomato"}
    </a>
  );
}
