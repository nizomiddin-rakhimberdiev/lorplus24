import { Baby, BriefcaseMedical, Droplets, Ear, EarOff, Moon, ScanEye, Stethoscope, Syringe, Thermometer, Wind } from "lucide-react";
import type { IconKey } from "@/content/types";

function Nose({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M12 3c0 4.5 1.4 8 4.6 11.3a3 3 0 0 1-2.1 5.2h-.8" />
      <path d="M9.5 19.5H8.4a2.6 2.6 0 0 1-.9-5" />
      <path d="M10 17.5c.6.9 1.5 1.5 2.6 1.5" />
    </svg>
  );
}

const map = {
  stethoscope: Stethoscope,
  scan: ScanEye,
  ear: Ear,
  droplets: Droplets,
  wind: Wind,
  syringe: Syringe,
  baby: Baby,
  scalpel: BriefcaseMedical,
  nose: Nose,
  throat: Thermometer,
  moon: Moon,
  hearing: EarOff,
} satisfies Record<IconKey, unknown>;

export function Icon({ name, className }: { name: IconKey; className?: string }) {
  const C = map[name];
  return <C aria-hidden className={className} />;
}
