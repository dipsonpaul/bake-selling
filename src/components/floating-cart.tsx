"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatInr } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function FloatingCart() {
  const pathname = usePathname();
  const { itemCount, subtotal, bump } = useCart();

  if (
    itemCount <= 0 ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/cart") ||
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/order-success")
  ) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2">
      <Link
        href="/cart"
        className={cn(
          "pointer-events-auto mx-auto flex w-full max-w-md items-center justify-between gap-3 rounded-2xl bg-primary px-4 py-3.5 text-primary-foreground shadow-[0_18px_40px_-12px_rgba(90,10,20,0.65)] transition hover:bg-primary/90",
          bump > 0 && "cart-bump",
        )}
        aria-label={`Open cart with ${itemCount} items`}
      >
        <span className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
            <ShoppingBag className="size-5" />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-primary">
              {itemCount}
            </span>
          </span>
          <span>
            <span className="block text-sm font-semibold">View cart</span>
            <span className="block text-xs text-primary-foreground/80">
              {itemCount} item{itemCount === 1 ? "" : "s"} · finish order
            </span>
          </span>
        </span>
        <span className="shrink-0 text-base font-semibold">{formatInr(subtotal)}</span>
      </Link>
    </div>
  );
}
