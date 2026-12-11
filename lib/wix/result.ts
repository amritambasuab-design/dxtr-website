import "server-only";
import { describeWixError } from "./client";
import { isWixReadConfigured } from "./env";
import type { DataResult } from "./types";

/**
 * Runs a live Wix read, or returns mock data when Wix is not configured.
 * Errors are logged server-side and returned as { status: "error" } so the UI
 * can show an error state. They are never cached: the cached fetchers throw,
 * and this wrapper sits outside the cache boundary.
 */
export async function readWix<T>(
  label: string,
  live: () => Promise<T>,
  mock: () => T,
): Promise<DataResult<T>> {
  if (!isWixReadConfigured) {
    return { status: "ok", data: mock(), source: "mock" };
  }
  try {
    return { status: "ok", data: await live(), source: "wix" };
  } catch (error) {
    console.error(`[wix] ${label} failed: ${describeWixError(error)}`);
    return { status: "error", message: "This content could not be loaded." };
  }
}

/** Data, or a fallback when the read failed. For places where an error state isn't useful. */
export function dataOr<T>(result: DataResult<T>, fallback: T): T {
  return result.status === "ok" ? result.data : fallback;
}
