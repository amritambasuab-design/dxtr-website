import type { RichContentDoc, RichNode } from "@/lib/wix/types";

/**
 * RicosViewer gives every block element the id "viewer-<node id>" (checked against
 * @wix/ricos 11.35 output). The table of contents links to those heading ids.
 * If a Ricos upgrade changes this, update the prefix here.
 */
export const ANCHOR_PREFIX = "viewer";

export type TocItem = { id: string; text: string; level: 2 | 3 };

function textOf(node: RichNode): string {
  if (node.textData?.text) return node.textData.text;
  return (node.nodes ?? []).map(textOf).join("");
}

/** H2 and H3 headings from a Ricos document, for the table of contents. */
export function extractToc(doc: RichContentDoc | undefined): TocItem[] {
  if (!doc) return [];
  const items: TocItem[] = [];
  const walk = (nodes: RichNode[]) => {
    for (const node of nodes) {
      const level = node.headingData?.level;
      if (node.type === "HEADING" && node.id && (level === 2 || level === 3)) {
        const text = textOf(node).trim();
        if (text) items.push({ id: `${ANCHOR_PREFIX}-${node.id}`, text, level });
      } else if (node.nodes?.length) {
        walk(node.nodes);
      }
    }
  };
  walk(doc.nodes);
  return items;
}
