import { NextResponse } from "next/server";
import { appendOrder, listOrders } from "@/lib/excel-store";
import { getCake, isOrderingOpen } from "@/lib/cakes";
import { privateCacheHeaders, requireSignedIn } from "@/lib/auth";
import { clientKeyFromRequest, rateLimit } from "@/lib/rate-limit";
import type { Order, OrderItem } from "@/lib/types";

export const runtime = "nodejs";

const MAX_LINE_ITEMS = 8;
const MAX_QTY_PER_ITEM = 10;

type OrderPayload = {
  customerName?: string;
  phone?: string;
  email?: string;
  address?: string;
  deliveryDate?: string;
  notes?: string;
  items?: { cakeId: string; quantity: number }[];
};

function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function GET(request: Request) {
  const identity = await requireSignedIn(request);
  if (identity instanceof Response) return identity;

  const orders = await listOrders();
  return NextResponse.json(
    { orders },
    { headers: privateCacheHeaders },
  );
}

export async function POST(request: Request) {
  const identity = await requireSignedIn(request);
  if (identity instanceof Response) return identity;

  const limited = rateLimit(
    `order:${identity.sub}:${clientKeyFromRequest(request)}`,
    8,
    60 * 60 * 1000,
  );
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many orders from this account. Try again later." },
      { status: 429 },
    );
  }

  if (!isOrderingOpen()) {
    return badRequest("Pre-orders closed after 20 December.");
  }

  let body: OrderPayload;
  try {
    body = (await request.json()) as OrderPayload;
  } catch {
    return badRequest("Invalid JSON body");
  }

  const customerName = body.customerName?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const address = body.address?.trim() ?? "";
  const deliveryDate = body.deliveryDate?.trim() ?? "";
  const notes = body.notes?.trim() ?? "";
  const rawItems = body.items ?? [];

  if (!customerName) return badRequest("Customer name is required");
  if (!phone || phone.length < 8) return badRequest("A valid phone number is required");
  if (!address) return badRequest("Delivery address is required");
  if (!deliveryDate) return badRequest("Delivery date is required");
  if (!rawItems.length) return badRequest("Add at least one cake to the order");
  if (rawItems.length > MAX_LINE_ITEMS) {
    return badRequest(`At most ${MAX_LINE_ITEMS} cake types per order`);
  }
  if (notes.length > 500) return badRequest("Notes are too long");

  const items: OrderItem[] = [];
  for (const raw of rawItems) {
    const cake = getCake(raw.cakeId);
    const quantity = Number(raw.quantity);
    if (!cake) return badRequest(`Unknown cake: ${raw.cakeId}`);
    if (
      !Number.isFinite(quantity) ||
      quantity < 1 ||
      quantity > MAX_QTY_PER_ITEM
    ) {
      return badRequest(`Invalid quantity for ${cake.name}`);
    }
    items.push({
      cakeId: cake.id,
      name: cake.name,
      price: cake.price,
      quantity,
      lineTotal: cake.price * quantity,
    });
  }

  const order: Order = {
    id: `KV-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    customerName,
    phone,
    email,
    address,
    deliveryDate,
    notes,
    items,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.lineTotal, 0),
    status: "new",
  };

  await appendOrder(order);

  return NextResponse.json(
    { order },
    { status: 201, headers: privateCacheHeaders },
  );
}
