"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import type { Cake } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { formatInr } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function CakeCard({ cake }: { cake: Cake }) {
  const { addItem } = useCart();

  return (
    <article className="group overflow-hidden rounded-[1.25rem] border border-border/80 bg-white/80 shadow-[0_18px_40px_-28px_rgba(70,30,30,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(70,30,30,0.55)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={cake.image}
          alt={cake.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        {cake.popular ? (
          <Badge className="absolute left-3 top-3 bg-primary/95 text-primary-foreground">
            Popular
          </Badge>
        ) : null}
      </div>

      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl leading-none tracking-tight">
              {cake.name}
            </h3>
            <p className="shrink-0 text-sm font-semibold text-primary">
              {formatInr(cake.price)}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {cake.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {cake.flavor} · Serves {cake.serves}
          </p>
          <Button
            size="sm"
            onClick={() => addItem(cake)}
            aria-label={`Add ${cake.name} to cart`}
          >
            <Plus className="size-4" />
            Add
          </Button>
        </div>
      </div>
    </article>
  );
}
