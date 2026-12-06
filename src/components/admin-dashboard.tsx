"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Download,
  FileSpreadsheet,
  LogOut,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import type { Cake, Order } from "@/lib/types";
import { formatInr } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Tab = "orders" | "products";

type ProductForm = {
  id?: string;
  name: string;
  price: string;
  flavor: string;
  serves: string;
  description: string;
  image: string;
  popular: boolean;
};

const emptyForm: ProductForm = {
  name: "",
  price: "",
  flavor: "",
  serves: "",
  description: "",
  image: "/cakes/plum-box.jpg",
  popular: false,
};

export function AdminDashboard({
  username,
  orders,
  products,
}: {
  username: string;
  orders: Order[];
  products: Cake[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("orders");
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const totalSales = useMemo(
    () => orders.reduce((sum, order) => sum + order.subtotal, 0),
    [orders],
  );

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  function editProduct(product: Cake) {
    setTab("products");
    setForm({
      id: product.id,
      name: product.name,
      price: String(product.price),
      flavor: product.flavor,
      serves: product.serves,
      description: product.description,
      image: product.image,
      popular: Boolean(product.popular),
    });
    setMessage(null);
    setError(null);
  }

  async function saveProduct(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);

    try {
      const payload = {
        name: form.name,
        price: Number(form.price),
        flavor: form.flavor,
        serves: form.serves,
        description: form.description,
        image: form.image,
        popular: form.popular,
      };

      const response = await fetch(
        form.id ? `/api/products/${form.id}` : "/api/products",
        {
          method: form.id ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Save failed");

      setForm(emptyForm);
      setMessage(form.id ? "Product updated" : "Product added");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function removeProduct(id: string) {
    if (!window.confirm("Delete this cake from the menu?")) return;
    setError(null);
    const response = await fetch(`/api/products/${id}`, { method: "DELETE" });
    const data = (await response.json()) as { error?: string };
    if (!response.ok) {
      setError(data.error || "Delete failed");
      return;
    }
    if (form.id === id) setForm(emptyForm);
    setMessage("Product deleted");
    router.refresh();
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-28 pt-8 sm:px-6 sm:pt-12 md:pb-16">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <Badge variant="secondary">Admin</Badge>
          <h1 className="font-display text-3xl tracking-tight sm:text-5xl">
            Orders & products
          </h1>
          <p className="text-sm text-muted-foreground">
            Signed in as <span className="font-medium text-foreground">{username}</span>
          </p>
        </div>
        <Button variant="outline" onClick={logout} className="w-full sm:w-auto">
          <LogOut className="size-4" />
          Logout
        </Button>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-border/80 bg-white/90 p-4">
          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Orders
          </p>
          <p className="mt-2 font-display text-3xl">{orders.length}</p>
        </div>
        <div className="rounded-2xl border border-border/80 bg-white/90 p-4">
          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Sales
          </p>
          <p className="mt-2 font-display text-3xl">{formatInr(totalSales)}</p>
        </div>
        <div className="col-span-2 rounded-2xl border border-border/80 bg-white/90 p-4 sm:col-span-1">
          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Products
          </p>
          <p className="mt-2 font-display text-3xl">{products.length}</p>
        </div>
      </div>

      <div className="mb-6 flex gap-2 rounded-xl bg-muted/70 p-1">
        <button
          type="button"
          className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium ${
            tab === "orders" ? "bg-white text-foreground shadow-sm" : "text-muted-foreground"
          }`}
          onClick={() => setTab("orders")}
        >
          Orders / Excel
        </button>
        <button
          type="button"
          className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium ${
            tab === "products"
              ? "bg-white text-foreground shadow-sm"
              : "text-muted-foreground"
          }`}
          onClick={() => setTab("products")}
        >
          Edit products
        </button>
      </div>

      {tab === "orders" ? (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href="/api/orders/export">
                <Download className="size-4" />
                Download orders Excel
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <a href="/api/products/export">
                <FileSpreadsheet className="size-4" />
                Download products Excel
              </a>
            </Button>
          </div>

          {orders.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-white/80 p-6">
              <p className="font-display text-2xl">No orders yet</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Customer checkouts will appear here and in Excel.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <article
                key={order.id}
                className="rounded-2xl border border-border/80 bg-white/90 p-4 sm:p-5"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
                  <div>
                    <h2 className="font-display text-2xl">{order.customerName}</h2>
                    <p className="text-sm text-muted-foreground">
                      {order.id} · {order.deliveryDate}
                    </p>
                  </div>
                  <p className="font-display text-2xl text-primary">
                    {formatInr(order.subtotal)}
                  </p>
                </div>
                <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                  <p>
                    <span className="font-medium text-foreground">Phone:</span>{" "}
                    <a href={`tel:${order.phone}`}>{order.phone}</a>
                  </p>
                  <p>
                    <span className="font-medium text-foreground">Items:</span>{" "}
                    {order.items
                      .map((item) => `${item.name} ×${item.quantity}`)
                      .join(", ")}
                  </p>
                  <p>
                    <span className="font-medium text-foreground">Address:</span>{" "}
                    {order.address}
                  </p>
                </div>
              </article>
            ))
          )}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <form
            onSubmit={saveProduct}
            className="space-y-4 rounded-2xl border border-border/80 bg-white/90 p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl">
                {form.id ? "Edit cake" : "Add cake"}
              </h2>
              {form.id ? (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setForm(emptyForm)}
                >
                  New
                </Button>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                required
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({ ...current, name: event.target.value }))
                }
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="price">Price (INR)</Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  required
                  value={form.price}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      price: event.target.value,
                    }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="serves">Size / serves</Label>
                <Input
                  id="serves"
                  value={form.serves}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      serves: event.target.value,
                    }))
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="flavor">Flavor</Label>
              <Input
                id="flavor"
                value={form.flavor}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    flavor: event.target.value,
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="image">Image path</Label>
              <Input
                id="image"
                value={form.image}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    image: event.target.value,
                  }))
                }
                placeholder="/cakes/plum-box.jpg"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={3}
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
              />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.popular}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    popular: event.target.checked,
                  }))
                }
              />
              Mark as popular
            </label>

            {error ? (
              <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}
            {message ? (
              <p className="rounded-lg bg-accent px-3 py-2 text-sm text-accent-foreground">
                {message}
              </p>
            ) : null}

            <Button type="submit" className="w-full" disabled={saving}>
              {saving ? (
                "Saving…"
              ) : form.id ? (
                <>
                  <Pencil className="size-4" />
                  Update product
                </>
              ) : (
                <>
                  <Plus className="size-4" />
                  Add product
                </>
              )}
            </Button>
          </form>

          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col gap-3 rounded-2xl border border-border/80 bg-white/90 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-display text-xl">{product.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatInr(product.price)} · {product.flavor} · {product.serves}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => editProduct(product)}
                  >
                    <Pencil className="size-4" />
                    Edit
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeProduct(product.id)}
                  >
                    <Trash2 className="size-4" />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
