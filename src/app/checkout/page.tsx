"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { ORDER_DEADLINE } from "@/lib/default-cakes";
import { formatInr } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FormState = {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  deliveryDate: string;
  notes: string;
};

const initialForm: FormState = {
  customerName: "",
  phone: "",
  email: "",
  address: "",
  deliveryDate: "",
  notes: "",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const minDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().slice(0, 10);
  }, []);
  const maxDate = ORDER_DEADLINE;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col items-start justify-center gap-4 px-4 py-16 sm:px-6">
        <h1 className="font-display text-4xl tracking-tight">Nothing to checkout</h1>
        <p className="text-muted-foreground">Your cart is empty.</p>
        <Button asChild>
          <Link href="/#menu">Browse cakes</Link>
        </Button>
      </div>
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((item) => ({
            cakeId: item.cakeId,
            quantity: item.quantity,
          })),
        }),
      });

      const payload = (await response.json()) as {
        error?: string;
        order?: { id: string };
      };

      if (!response.ok || !payload.order) {
        throw new Error(payload.error || "Could not place order");
      }

      clearCart();
      router.push(`/order-success?id=${encodeURIComponent(payload.order.id)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-8 px-4 pb-28 pt-10 sm:gap-10 sm:px-6 sm:py-16 md:pb-16 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <div className="mb-6 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Step 3 of 3 · Finish order
          </p>
          <h1 className="font-display text-3xl tracking-tight sm:text-5xl">Checkout</h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Enter delivery details to complete your Jingle Bakes order. It is saved to Excel for KCYM.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-border/80 bg-white/80 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="customerName">Customer name</Label>
              <Input
                id="customerName"
                required
                value={form.customerName}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    customerName: event.target.value,
                  }))
                }
                placeholder="Priya Sharma"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                required
                inputMode="tel"
                value={form.phone}
                onChange={(event) =>
                  setForm((current) => ({ ...current, phone: event.target.value }))
                }
                placeholder="98765 43210"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email (optional)</Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm((current) => ({ ...current, email: event.target.value }))
                }
                placeholder="you@email.com"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="address">Delivery address</Label>
              <Textarea
                id="address"
                required
                value={form.address}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    address: event.target.value,
                  }))
                }
                placeholder="Flat, street, landmark, city"
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deliveryDate">Delivery date</Label>
              <Input
                id="deliveryDate"
                type="date"
                required
                min={minDate}
                max={maxDate}
                value={form.deliveryDate}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    deliveryDate: event.target.value,
                  }))
                }
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="notes">Cake note (optional)</Label>
              <Textarea
                id="notes"
                value={form.notes}
                onChange={(event) =>
                  setForm((current) => ({ ...current, notes: event.target.value }))
                }
                placeholder="Message on cake, nut-free, delivery window…"
                rows={3}
              />
            </div>
          </div>

          {error ? (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Finishing order…
              </>
            ) : (
              "Finish order"
            )}
          </Button>
        </form>
      </div>

      <aside className="h-fit rounded-2xl border border-border/80 bg-white/80 p-5 sm:p-6">
        <h2 className="font-display text-2xl tracking-tight">Order summary</h2>
        <ul className="mt-5 space-y-3">
          {items.map((item) => (
            <li key={item.cakeId} className="flex items-start justify-between gap-3 text-sm">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span className="font-medium">
                {formatInr(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
          <span className="text-sm text-muted-foreground">Total</span>
          <span className="font-display text-3xl tracking-tight">
            {formatInr(subtotal)}
          </span>
        </div>
      </aside>
    </div>
  );
}
