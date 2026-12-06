import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { deleteProduct, saveProduct } from "@/lib/product-store";

export const runtime = "nodejs";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;

  const { id } = await params;
  let body: {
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
      id,
      name: body.name ?? "",
      description: body.description ?? "",
      price: Number(body.price),
      serves: body.serves ?? "",
      flavor: body.flavor ?? "",
      image: body.image ?? "",
      popular: body.popular,
    });
    return NextResponse.json({ product });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not update product" },
      { status: 400 },
    );
  }
}

export async function DELETE(request: Request, { params }: Params) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;

  const { id } = await params;
  try {
    await deleteProduct(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not delete product" },
      { status: 400 },
    );
  }
}
