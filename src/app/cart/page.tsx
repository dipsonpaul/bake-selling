"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatInr } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col items-start justify-center gap-4 px-4 pb-28 pt-12 sm:px-6 md:pb-16">
        <h1 className="font-display text-3xl tracking-tight sm:text-4xl">
          Your cart is empty
        </h1>
        <p className="text-muted-foreground">
          Go to Menu, tap Add to cart on a cake, then come back here to checkout.
        </p>
        <Button asChild className="w-full sm:w-auto">
          <Link href="/#menu">Browse cakes</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-28 pt-10 sm:px-6 sm:py-16 md:pb-16">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Step 2 of 3 · Cart
        </p>
        <h1 className="font-display text-3xl tracking-tight sm:text-5xl">Your cart</h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Check quantity, then continue to finish the order.
        </p>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.cakeId}
            className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-white/80 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h2 className="font-display text-2xl tracking-tight">{item.name}</h2>
              <p className="text-sm text-muted-foreground">
                {formatInr(item.price)} each
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-lg border border-border bg-background">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => updateQuantity(item.cakeId, item.quantity - 1)}
                  aria-label={`Decrease ${item.name}`}
                >
                  <Minus className="size-4" />
                </Button>
                <span className="w-8 text-center text-sm font-medium">
                  {item.quantity}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => updateQuantity(item.cakeId, item.quantity + 1)}
                  aria-label={`Increase ${item.name}`}
                >
                  <Plus className="size-4" />
                </Button>
              </div>
              <p className="min-w-20 text-right text-sm font-semibold">
                {formatInr(item.price * item.quantity)}
              </p>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeItem(item.cakeId)}
                aria-label={`Remove ${item.name}`}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Separator className="my-8" />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Subtotal</p>
          <p className="font-display text-3xl tracking-tight">{formatInr(subtotal)}</p>
        </div>
        <Button asChild size="lg" className="w-full sm:w-auto">
          <Link href="/checkout">Continue to finish order</Link>
        </Button>
      </div>
    </div>
  );
}
