"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-[hsl(20_33%_97%/0.85)] backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 sm:gap-3"
          aria-label="KCYM Vaduthala home"
        >
          <BrandLogo size={40} priority className="ring-1 ring-border/70" />
          <span className="font-display text-xl tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-2xl">
            KCYM Vaduthala
          </span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/#menu"
            className="hidden px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline"
          >
            Menu
          </Link>
          <Link
            href="/orders"
            className="hidden px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline"
          >
            Orders
          </Link>
          <Button asChild variant="outline" className="relative">
            <Link href="/cart" aria-label={`Cart with ${itemCount} items`}>
              <ShoppingBag className="size-4" />
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 ? (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-md bg-primary px-1 text-[11px] font-semibold text-primary-foreground">
                  {itemCount}
                </span>
              ) : null}
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
