import "server-only";
import { media } from "@wix/sdk";
import type { ImageAsset } from "./types";

const FALLBACK = { width: 1600, height: 900 };

/**
 * Converts a Wix media value to an ImageAsset for next/image.
 * Accepts `wix:image://v1/...` identifiers (Blog, CMS image fields) and plain
 * https URLs (some fields, such as embed thumbnails, are already URLs).
 */
export function toImage(value: unknown, alt?: string | null): ImageAsset | undefined {
  if (typeof value !== "string" || value.length === 0) return undefined;

  if (value.startsWith("wix:image://")) {
    try {
      const img = media.getImageUrl(value);
      return {
        src: img.url,
        width: img.width || FALLBACK.width,
        height: img.height || FALLBACK.height,
        alt: alt ?? img.altText ?? "",
      };
    } catch {
      return undefined;
    }
  }

  if (/^https:\/\//.test(value)) {
    return { src: value, ...FALLBACK, alt: alt ?? "" };
  }

  return undefined;
}
