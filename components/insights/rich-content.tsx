"use client";

import "@wix/ricos/css/all-plugins-viewer.css";
import { useSyncExternalStore } from "react";
import { RicosViewer, quickStartViewerPlugins } from "@wix/ricos/viewer";
import type { RichContentDoc } from "@/lib/wix/types";

const plugins = quickStartViewerPlugins();
const noopSubscribe = () => () => {};

/**
 * Wix Blog post body, rendered by Wix's own Ricos viewer so every block type an
 * editor can add in Wix displays correctly. Typography is aligned with the site
 * in globals.css under .ricos-content.
 *
 * Ricos calls Math.random() while rendering, which Next.js cannot bake into a
 * prerendered page. So the server sends the post's plain text (readable without
 * JavaScript and by search engines) and the browser swaps in the full viewer.
 */
export function RichContent({
  content,
  fallbackText,
}: {
  content: RichContentDoc;
  fallbackText: string;
}) {
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  if (!mounted) {
    return (
      <div className="ricos-content flex flex-col gap-5">
        {fallbackText
          .split(/\n+/)
          .map((para) => para.trim())
          .filter(Boolean)
          .map((para, i) => (
            <p key={i}>{para}</p>
          ))}
      </div>
    );
  }

  return (
    <div className="ricos-content">
      <RicosViewer
        // The SDK's document type is structurally identical to ours.
        content={content as never}
        plugins={plugins}
        seoSettings
        locale="en"
      />
    </div>
  );
}
