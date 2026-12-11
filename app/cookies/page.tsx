import type { Metadata } from "next";
import { CookieSettingsButton } from "@/components/consent/consent-manager";
import { LegalPage } from "@/components/legal/legal-page";
import { buttonClasses } from "@/components/ui/button";
import { cookies as doc } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: doc.title,
  description: doc.description,
  path: "/cookies",
});

export default function Page() {
  return (
    <LegalPage doc={doc}>
      <div>
        <CookieSettingsButton
          label="Open cookie settings"
          className={buttonClasses("secondary", "md")}
        />
      </div>
    </LegalPage>
  );
}
