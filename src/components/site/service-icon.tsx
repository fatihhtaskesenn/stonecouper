import {
  Code2,
  Globe,
  Layers,
  Rocket,
  Smartphone,
  Workflow,
  Cpu,
  ShieldCheck,
} from "lucide-react";

const ICON_MAP = {
  Globe,
  Smartphone,
  Code2,
  Layers,
  Workflow,
  Rocket,
  Cpu,
  ShieldCheck,
};

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] ?? Code2;
  return <Icon className={className} />;
}
