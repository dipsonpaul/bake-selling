"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CakeSlice, ClipboardList, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#menu", label: "Menu", icon: CakeSlice, match: "menu" },
  { href: "/cart", label: "Cart", icon: ShoppingBag, match: "cart" },
  { href: "/admin", label: "Admin", icon: ClipboardList, match: "admin" },
] as const;

export function MobileNav() {
  const pathname = usePathname();
  const { itemCount } = useCart();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-1">
        {links.map((link) => {
          const Icon = link.icon;
          const active =
            link.match === "cart"
              ? pathname.startsWith("/cart") || pathname.startsWith("/checkout")
              : link.match === "admin"
                ? pathname.startsWith("/admin") || pathname.startsWith("/orders")
                : pathname === "/";

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative flex flex-col items-center gap-1 rounded-xl px-2 py-2 text-xs font-medium",
                active ? "bg-accent text-primary" : "text-muted-foreground",
              )}
            >
              <Icon className="size-5" />
              <span>{link.label}</span>
              {link.match === "cart" && itemCount > 0 ? (
                <span className="absolute right-3 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] text-primary-foreground">
                  {itemCount}
                </span>
              ) : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
