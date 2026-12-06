import { getOrdersWorkbookBuffer } from "@/lib/excel-store";

export const runtime = "nodejs";

export async function GET() {
  const buffer = await getOrdersWorkbookBuffer();
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="kcym-vaduthala-orders.xlsx"',
      "Cache-Control": "no-store",
    },
  });
}
