import { getProductsWorkbookBuffer } from "@/lib/excel-store";
import { privateCacheHeaders, requireSignedIn } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const identity = await requireSignedIn(request);
  if (identity instanceof Response) return identity;

  const buffer = await getProductsWorkbookBuffer();
  return new Response(new Uint8Array(buffer), {
    headers: {
      ...privateCacheHeaders,
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition":
        'attachment; filename="kcym-vaduthala-products.xlsx"',
    },
  });
}
