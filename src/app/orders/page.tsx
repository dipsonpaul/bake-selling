import Link from "next/link";
import { headers } from "next/headers";
import { Download, FileSpreadsheet } from "lucide-react";
import { getIdentity } from "../../../cursor/identity";
import { listOrders } from "@/lib/excel-store";
import { formatInr } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const headerList = await headers();
  const identity = await getIdentity(headerList);

  if (!identity.verified) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col items-start justify-center gap-4 px-4 py-16 sm:px-6">
        <h1 className="font-display text-4xl tracking-tight">Orders are private</h1>
        <p className="text-muted-foreground">
          Sign in through Cursor to view customer orders and download the Excel
          sheet. Publish this app as private or team so only your unit can open
          these records.
        </p>
        <Button asChild>
          <Link href="/">Back to Jingle Bakes</Link>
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

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-primary">
            KCYM Vaduthala records
          </p>
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
            Orders Excel sheet
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            Every checkout appends a row to{" "}
            <span className="font-medium text-foreground">data/orders.xlsx</span>{" "}
            on the server. Use Download orders to save that workbook on your
            computer.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline">
            <a href="/api/products/export">
              <FileSpreadsheet className="size-4" />
              Products.xlsx
            </a>
          </Button>
          <Button asChild>
            <a href="/api/orders/export">
              <Download className="size-4" />
              Download orders
            </a>
          </Button>
        </div>
      </div>

      {loadError ? (
        <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-5 text-sm text-destructive">
          {loadError}
        </div>
      ) : null}

      {!loadError && orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-white/70 p-8">
          <h2 className="font-display text-2xl tracking-tight">No orders yet</h2>
          <p className="mt-2 text-muted-foreground">
            Place a Jingle Bakes order and it will show up here and in Excel.
          </p>
          <Button asChild className="mt-5">
            <Link href="/#menu">Go to menu</Link>
          </Button>
        </div>
      ) : null}

      <div className="space-y-4">
        {orders.map((order) => (
          <article
            key={order.id}
            className="rounded-2xl border border-border/80 bg-white/80 p-5 sm:p-6"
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

            <div className="mt-4 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
              <p>
                <span className="font-medium text-foreground">Phone:</span> {order.phone}
              </p>
              <p>
                <span className="font-medium text-foreground">Items:</span>{" "}
                {order.items.map((item) => `${item.name} ×${item.quantity}`).join(", ")}
              </p>
              <p className="sm:col-span-2">
                <span className="font-medium text-foreground">Address:</span>{" "}
                {order.address}
              </p>
              {order.notes ? (
                <p className="sm:col-span-2">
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
