import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { listProducts, saveProduct } from "@/lib/product-store";

export const runtime = "nodejs";

export async function GET() {
  const products = await listProducts();
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;

  let body: {
    id?: string;
    name?: string;
    description?: string;
    price?: number;
    serves?: string;
    flavor?: string;
    image?: string;
    popular?: boolean;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  try {
    const product = await saveProduct({
      id: body.id,
      name: body.name ?? "",
      description: body.description ?? "",
      price: Number(body.price),
      serves: body.serves ?? "",
      flavor: body.flavor ?? "",
      image: body.image ?? "",
      popular: body.popular,
    });
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not save product" },
      { status: 400 },
    );
  }
}
