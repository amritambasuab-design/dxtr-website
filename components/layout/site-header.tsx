import { headerCopy, mainNav, megaMenu, primaryCta, darkHeroRoutes } from "@/content/navigation";
import { serviceGroups, serviceOrder, services } from "@/content/services";
import { HeaderClient, type MenuGroup } from "./header-client";

/** Builds a slim, serialisable menu model so long service copy stays out of the client bundle. */
export function SiteHeader() {
  const groups: MenuGroup[] = serviceOrder.map((g) => ({
    id: g,
    label: serviceGroups[g].label,
    description: serviceGroups[g].description,
    items: services
      .filter((s) => s.group === g)
      .map((s) => ({
        href: `/services/${s.slug}`,
        name: s.name,
        summary: s.summary,
        icon: s.icon,
      })),
  }));

  return (
    <HeaderClient
      nav={mainNav}
      cta={primaryCta}
      groups={groups}
      intro={megaMenu.intro}
      copy={headerCopy}
      darkRoutes={darkHeroRoutes}
    />
  );
}
