import "server-only";

import { access, mkdir } from "node:fs/promises";
import path from "node:path";
import ExcelJS from "exceljs";
import { ensureProductWorkbook } from "@/lib/product-store";
import type { Order } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.xlsx");

const ORDER_HEADERS = [
  "Order ID",
  "Created At",
  "Customer Name",
  "Phone",
  "Email",
  "Address",
  "Delivery Date",
  "Notes",
  "Items",
  "Item Count",
  "Subtotal (INR)",
  "Status",
] as const;

async function ensureDataDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

async function fileExists(filePath: string) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

function styleHeader(row: ExcelJS.Row) {
  row.font = { bold: true, color: { argb: "FFFFFFFF" } };
  row.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF7A2F45" },
  };
  row.alignment = { vertical: "middle" };
}

async function createEmptyOrdersWorkbook() {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "KCYM Vaduthala";
  const sheet = workbook.addWorksheet("Orders");
  sheet.columns = ORDER_HEADERS.map((header) => ({
    header,
    key: header,
    width: header === "Items" || header === "Address" || header === "Notes" ? 42 : 18,
  }));
  styleHeader(sheet.getRow(1));
  await workbook.xlsx.writeFile(ORDERS_FILE);
  return workbook;
}

export async function ensureOrdersWorkbook() {
  await ensureDataDir();
  if (!(await fileExists(ORDERS_FILE))) {
    return createEmptyOrdersWorkbook();
  }
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(ORDERS_FILE);
  return workbook;
}

function itemsToCell(order: Order) {
  return order.items
    .map((item) => `${item.name} x${item.quantity} (₹${item.lineTotal})`)
    .join("; ");
}

function rowToOrder(row: ExcelJS.Row): Order | null {
  const id = String(row.getCell(1).value ?? "").trim();
  if (!id || id === "Order ID") return null;

  const itemsRaw = String(row.getCell(9).value ?? "");
  const items = itemsRaw
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const match = part.match(/^(.*) x(\d+) \(₹(\d+)\)$/);
      if (!match) {
        return {
          cakeId: "unknown",
          name: part,
          price: 0,
          quantity: 1,
          lineTotal: 0,
        };
      }
      const quantity = Number(match[2]);
      const lineTotal = Number(match[3]);
      return {
        cakeId: "unknown",
        name: match[1],
        price: quantity ? Math.round(lineTotal / quantity) : lineTotal,
        quantity,
        lineTotal,
      };
    });

  const statusValue = String(row.getCell(12).value ?? "new");
  const status =
    statusValue === "confirmed" || statusValue === "delivered" ? statusValue : "new";

  return {
    id,
    createdAt: String(row.getCell(2).value ?? ""),
    customerName: String(row.getCell(3).value ?? ""),
    phone: String(row.getCell(4).value ?? ""),
    email: String(row.getCell(5).value ?? ""),
    address: String(row.getCell(6).value ?? ""),
    deliveryDate: String(row.getCell(7).value ?? ""),
    notes: String(row.getCell(8).value ?? ""),
    items,
    itemCount: Number(row.getCell(10).value ?? items.length),
    subtotal: Number(row.getCell(11).value ?? 0),
    status,
  };
}

export async function listOrders(): Promise<Order[]> {
  await ensureProductWorkbook();
  const workbook = await ensureOrdersWorkbook();
  const sheet = workbook.getWorksheet("Orders") ?? workbook.worksheets[0];
  if (!sheet) return [];

  const orders: Order[] = [];
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const order = rowToOrder(row);
    if (order) orders.push(order);
  });

  return orders.reverse();
}

export async function appendOrder(order: Order) {
  await ensureProductWorkbook();
  const workbook = await ensureOrdersWorkbook();
  const sheet = workbook.getWorksheet("Orders") ?? workbook.worksheets[0];
  if (!sheet) {
    throw new Error("Orders sheet missing");
  }

  sheet.addRow([
    order.id,
    order.createdAt,
    order.customerName,
    order.phone,
    order.email,
    order.address,
    order.deliveryDate,
    order.notes,
    itemsToCell(order),
    order.itemCount,
    order.subtotal,
    order.status,
  ]);

  await workbook.xlsx.writeFile(ORDERS_FILE);
  return order;
}

export async function getOrdersWorkbookBuffer() {
  await ensureProductWorkbook();
  await ensureOrdersWorkbook();
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(ORDERS_FILE);
  return Buffer.from(await workbook.xlsx.writeBuffer());
}

export function getDataPaths() {
  return { ordersFile: ORDERS_FILE, dataDir: DATA_DIR };
}
