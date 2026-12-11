import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { terms as doc } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: doc.title,
  description: doc.description,
  path: "/terms",
});

export default function Page() {
  return <LegalPage doc={doc} />;
}
