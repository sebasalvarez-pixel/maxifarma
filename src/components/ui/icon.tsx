import {
  Bone,
  Building2,
  Dna,
  Droplet,
  Handshake,
  PackageCheck,
  Pill,
  Ribbon,
  Route,
  Stethoscope,
  Truck,
  Wind,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/config/content";

const map = { Bone, Building2, Dna, Droplet, Handshake, PackageCheck, Pill, Ribbon, Route, Stethoscope, Truck, Wind };

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = map[name];
  return <C aria-hidden strokeWidth={1.75} {...props} />;
}
