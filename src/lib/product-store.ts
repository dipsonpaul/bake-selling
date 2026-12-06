import "server-only";

import { access, mkdir } from "node:fs/promises";
import path from "node:path";
import ExcelJS from "exceljs";
import type { Cake } from "@/lib/types";
import { DEFAULT_CAKES } from "@/lib/default-cakes";

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.xlsx");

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
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
}

async function writeProducts(products: Cake[]) {
  await ensureDataDir();
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "KCYM Vaduthala";
  const sheet = workbook.addWorksheet("Products");
  sheet.columns = [
    { header: "Product ID", key: "id", width: 22 },
    { header: "Name", key: "name", width: 28 },
    { header: "Flavor", key: "flavor", width: 18 },
    { header: "Serves", key: "serves", width: 12 },
    { header: "Price (INR)", key: "price", width: 14 },
    { header: "Description", key: "description", width: 56 },
    { header: "Image", key: "image", width: 36 },
    { header: "Popular", key: "popular", width: 10 },
  ];
  styleHeader(sheet.getRow(1));

  for (const product of products) {
    sheet.addRow({
      id: product.id,
      name: product.name,
      flavor: product.flavor,
      serves: product.serves,
      price: product.price,
      description: product.description,
      image: product.image,
      popular: product.popular ? "Yes" : "No",
    });
  }

  await workbook.xlsx.writeFile(PRODUCTS_FILE);
}

export async function ensureProductWorkbook() {
  await ensureDataDir();
  if (!(await fileExists(PRODUCTS_FILE))) {
    await writeProducts(DEFAULT_CAKES);
  }
  return PRODUCTS_FILE;
}

export async function listProducts(): Promise<Cake[]> {
  await ensureProductWorkbook();
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(PRODUCTS_FILE);
  const sheet = workbook.getWorksheet("Products") ?? workbook.worksheets[0];
  if (!sheet) return [];

  const products: Cake[] = [];
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const id = String(row.getCell(1).value ?? "").trim();
    const name = String(row.getCell(2).value ?? "").trim();
    if (!id || !name || id === "Product ID") return;
    products.push({
      id,
      name,
      flavor: String(row.getCell(3).value ?? "").trim() || "Cake",
      serves: String(row.getCell(4).value ?? "").trim() || "1",
      price: Number(row.getCell(5).value ?? 0) || 0,
      description: String(row.getCell(6).value ?? "").trim(),
      image: String(row.getCell(7).value ?? "").trim() || "/cakes/plum-box.jpg",
      popular: String(row.getCell(8).value ?? "").toLowerCase().startsWith("y"),
    });
  });

  return products;
}

export async function getProduct(id: string) {
  const products = await listProducts();
  return products.find((product) => product.id === id);
}

export async function saveProduct(input: {
  id?: string;
  name: string;
  description: string;
  price: number;
  serves: string;
  flavor: string;
  image: string;
  popular?: boolean;
}) {
  const products = await listProducts();
  const name = input.name.trim();
  if (!name) throw new Error("Product name is required");
  if (!Number.isFinite(input.price) || input.price < 0) {
    throw new Error("Valid price is required");
  }

  const id = input.id?.trim() || slugify(name) || `cake-${Date.now()}`;
  const next: Cake = {
    id,
    name,
    description: input.description.trim(),
    price: Math.round(input.price),
    serves: input.serves.trim() || "1",
    flavor: input.flavor.trim() || "Cake",
    image: input.image.trim() || "/cakes/plum-box.jpg",
    popular: Boolean(input.popular),
  };

  const index = products.findIndex((product) => product.id === id);
  if (index >= 0) {
    products[index] = next;
  } else {
    products.push(next);
  }

  await writeProducts(products);
  return next;
}

export async function deleteProduct(id: string) {
  const products = await listProducts();
  const next = products.filter((product) => product.id !== id);
  if (next.length === products.length) {
    throw new Error("Product not found");
  }
  await writeProducts(next);
}

export async function getProductsWorkbookBuffer() {
  await ensureProductWorkbook();
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(PRODUCTS_FILE);
  return Buffer.from(await workbook.xlsx.writeBuffer());
}

export function getProductsFilePath() {
  return PRODUCTS_FILE;
}
