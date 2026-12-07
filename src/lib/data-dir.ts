import "server-only";

import { access, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Vercel’s app filesystem is read-only. Use /tmp there so Excel seed/write
 * can succeed; locally keep files under ./data for persistence.
 */
export function getDataDir() {
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return path.join("/tmp", "kcym-vaduthala-data");
  }
  return path.join(process.cwd(), "data");
}

export function getProductsFilePath() {
  return path.join(getDataDir(), "products.xlsx");
}

export function getOrdersFilePath() {
  return path.join(getDataDir(), "orders.xlsx");
}

export async function ensureDataDir() {
  await mkdir(getDataDir(), { recursive: true });
}

export async function fileExists(filePath: string) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}
