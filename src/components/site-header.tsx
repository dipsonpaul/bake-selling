"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const { itemCount, bump } = useCart();
  const [pulse, setPulse] = useState(false);
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    if (bump === 0) return;
    setPulse(true);
    const timer = window.setTimeout(() => setPulse(false), 700);
    return () => window.clearTimeout(timer);
  }, [bump]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-[hsl(20_33%_97%/0.92)] backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-3 sm:h-16 sm:px-6">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 sm:gap-3"
          aria-label="Jingle Bakes home"
        >
          <BrandLogo size={36} priority className="ring-1 ring-border/70" />
          <span className="truncate font-display text-lg tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-2xl">
            {isAdmin ? "Admin" : "Jingle Bakes"}
          </span>
        </Link>

        {!isAdmin ? (
          <nav className="flex items-center gap-1.5 sm:gap-3">
            <Link
              href="/#menu"
              className="hidden px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground md:inline"
            >
              Menu
            </Link>
            <Button
              asChild
              variant="outline"
              className={cn("relative", pulse && "cart-bump border-primary")}
            >
              <Link href="/cart" aria-label={`Cart with ${itemCount} items`}>
                <ShoppingBag className="size-4" />
                <span className="text-sm">Cart</span>
                {itemCount > 0 ? (
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-md bg-primary px-1 text-[11px] font-semibold text-primary-foreground">
                    {itemCount}
                  </span>
                ) : null}
              </Link>
            </Button>
          </nav>
        ) : (
          <Button asChild variant="outline">
            <Link href="/">Back to shop</Link>
          </Button>
        )}
      </div>
    </header>
  );
}
