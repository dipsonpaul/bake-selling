import { NextResponse } from "next/server";
import { appendOrder, listOrders } from "@/lib/excel-store";
import { getCake } from "@/lib/cakes";
import type { Order, OrderItem } from "@/lib/types";

export const runtime = "nodejs";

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

export async function GET() {
  const orders = await listOrders();
  return NextResponse.json({ orders });
}

export async function POST(request: Request) {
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

  const items: OrderItem[] = [];
  for (const raw of rawItems) {
    const cake = getCake(raw.cakeId);
    const quantity = Number(raw.quantity);
    if (!cake) return badRequest(`Unknown cake: ${raw.cakeId}`);
    if (!Number.isFinite(quantity) || quantity < 1 || quantity > 20) {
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
    id: `BB-${Date.now().toString(36).toUpperCase()}`,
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

  return NextResponse.json({ order }, { status: 201 });
}
