import { requireAdmin } from "@/lib/admin-auth";
import { getProductsWorkbookBuffer } from "@/lib/product-store";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;

  const buffer = await getProductsWorkbookBuffer();
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Cache-Control": "private, no-store",
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition":
        'attachment; filename="kcym-vaduthala-products.xlsx"',
    },
  });
}
