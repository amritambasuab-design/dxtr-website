import {
  Building2,
  Calculator,
  Compass,
  Cpu,
  Landmark,
  Scale,
  ShieldCheck,
  Users,
  type LucideProps,
} from "lucide-react";
import type { ServiceIcon as IconName } from "@/content/services";

const icons = {
  compass: Compass,
  landmark: Landmark,
  building: Building2,
  users: Users,
  cpu: Cpu,
  scale: Scale,
  calculator: Calculator,
  shield: ShieldCheck,
} satisfies Record<IconName, unknown>;

export function ServiceIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" strokeWidth={1.25} {...props} />;
}
