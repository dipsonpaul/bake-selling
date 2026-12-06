import Link from "next/link";
import { headers } from "next/headers";
import { Download, FileSpreadsheet, Phone, ShoppingBag } from "lucide-react";
import { getIdentity } from "../../../cursor/identity";
import { listOrders } from "@/lib/excel-store";
import { formatInr } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const headerList = await headers();
  const identity = await getIdentity(headerList);

  if (!identity.verified) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col items-start justify-center gap-4 px-4 pb-28 pt-10 sm:px-6 md:pb-16">
        <Badge variant="secondary">Admin</Badge>
        <h1 className="font-display text-4xl tracking-tight">Sign in to open admin</h1>
        <p className="text-muted-foreground">
          Only signed-in KCYM organizers can view customer orders and download
          the Excel sheet. Publish the app as private or team.
        </p>
        <Button asChild>
          <Link href="/">Back to shop</Link>
        </Button>
      </div>
    );
  }

  let orders: Awaited<ReturnType<typeof listOrders>> = [];
  let loadError: string | null = null;

  try {
    orders = await listOrders();
  } catch (error) {
    loadError =
      error instanceof Error ? error.message : "Could not read the Excel workbook";
  }

  const totalSales = orders.reduce((sum, order) => sum + order.subtotal, 0);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-28 pt-8 sm:px-6 sm:pt-12 md:pb-16">
      <div className="mb-6 space-y-3">
        <Badge variant="secondary">Admin panel</Badge>
        <h1 className="font-display text-3xl tracking-tight sm:text-5xl">
          Orders & Excel
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Signed in as {identity.name || identity.email || "organizer"}. Every
          customer checkout is saved here and in the Excel workbook.
        </p>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-border/80 bg-white/90 p-4">
          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Total orders
          </p>
          <p className="mt-2 font-display text-3xl tracking-tight">{orders.length}</p>
        </div>
        <div className="rounded-2xl border border-border/80 bg-white/90 p-4">
          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Sales total
          </p>
          <p className="mt-2 font-display text-3xl tracking-tight">
            {formatInr(totalSales)}
          </p>
        </div>
        <div className="rounded-2xl border border-border/80 bg-white/90 p-4">
          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Excel file
          </p>
          <p className="mt-2 text-sm font-medium">data/orders.xlsx</p>
        </div>
      </div>

      <div className="mb-8 flex flex-col gap-3 sm:flex-row">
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
        <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
          <Link href="/#menu">
            <ShoppingBag className="size-4" />
            Open shop
          </Link>
        </Button>
      </div>

      {loadError ? (
        <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-5 text-sm text-destructive">
          {loadError}
        </div>
      ) : null}

      {!loadError && orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-white/80 p-6 sm:p-8">
          <h2 className="font-display text-2xl tracking-tight">No orders yet</h2>
          <p className="mt-2 text-muted-foreground">
            When customers checkout, their orders appear here and in Excel.
          </p>
        </div>
      ) : null}

      <div className="space-y-4">
        {orders.map((order) => (
          <article
            key={order.id}
            className="rounded-2xl border border-border/80 bg-white/90 p-4 sm:p-6"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-2xl tracking-tight">
                    {order.customerName}
                  </h2>
                  <Badge variant="secondary">{order.status}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {order.id} · Delivery {order.deliveryDate}
                </p>
              </div>
              <p className="font-display text-3xl tracking-tight text-primary">
                {formatInr(order.subtotal)}
              </p>
            </div>

            <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" />
                <a className="font-medium text-foreground" href={`tel:${order.phone}`}>
                  {order.phone}
                </a>
              </p>
              <p>
                <span className="font-medium text-foreground">Items:</span>{" "}
                {order.items.map((item) => `${item.name} ×${item.quantity}`).join(", ")}
              </p>
              <p>
                <span className="font-medium text-foreground">Address:</span>{" "}
                {order.address}
              </p>
              {order.notes ? (
                <p>
                  <span className="font-medium text-foreground">Notes:</span> {order.notes}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
