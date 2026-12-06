"use client";

import { useState } from "react";
import Image from "next/image";
import { Loader2, Minus, Plus, ShoppingBag } from "lucide-react";
import type { Cake } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/components/toast-context";
import { formatInr } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function CakeCard({ cake }: { cake: Cake }) {
  const { addItem, updateQuantity, getQuantity } = useCart();
  const { showToast } = useToast();
  const [adding, setAdding] = useState(false);
  const inCart = getQuantity(cake.id);
  const showQty = inCart > 0;

  async function handleAdd() {
    setAdding(true);
    await new Promise((resolve) => window.setTimeout(resolve, 280));
    addItem(cake, 1);
    showToast({
      message: `${cake.name} added to cart`,
      href: "/cart",
      hrefLabel: "Finish order in cart →",
    });
    setAdding(false);
  }

  function changeQty(next: number) {
    updateQuantity(cake.id, next);
  }

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-border/80 bg-white/90 shadow-[0_18px_40px_-28px_rgba(70,30,30,0.45)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={cake.image}
          alt={cake.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        {cake.popular ? (
          <Badge className="absolute left-3 top-3 bg-primary/95 text-primary-foreground">
            Popular
          </Badge>
        ) : null}
        {inCart > 0 ? (
          <Badge className="absolute right-3 top-3 bg-white text-primary">
            In cart ×{inCart}
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl leading-tight tracking-tight sm:text-2xl">
              {cake.name}
            </h3>
            <p className="shrink-0 text-base font-semibold text-primary">
              {formatInr(cake.price)}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {cake.description}
          </p>
          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {cake.flavor} · {cake.serves}
          </p>
        </div>

        <div className="mt-auto">
          {showQty ? (
            <div className="flex h-11 items-center justify-between rounded-xl border border-border bg-background px-2">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => changeQty(inCart - 1)}
                aria-label="Decrease quantity"
              >
                <Minus className="size-4" />
              </Button>
              <span className="min-w-10 text-center text-sm font-semibold">
                {inCart}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => changeQty(Math.min(20, inCart + 1))}
                aria-label="Increase quantity"
              >
                <Plus className="size-4" />
              </Button>
            </div>
          ) : (
            <Button
              className="w-full"
              size="lg"
              onClick={handleAdd}
              disabled={adding}
              aria-label={`Add ${cake.name} to cart`}
            >
              {adding ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Adding…
                </>
              ) : (
                <>
                  <ShoppingBag className="size-4" />
                  Add to cart
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
