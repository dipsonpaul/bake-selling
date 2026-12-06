import "server-only";

import { requireIdentity } from "../../cursor/identity";

export async function requireSignedIn(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) {
    return identity;
  }
  return identity;
}

export const privateCacheHeaders = {
  "Cache-Control": "private, no-store",
} as const;
