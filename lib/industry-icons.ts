import type { LucideIcon } from 'lucide-react';
import {
  Anchor,
  Briefcase,
  Building2,
  Car,
  Coffee,
  Factory,
  GraduationCap,
  Hammer,
  HardHat,
  HeartPulse,
  Landmark,
  Laptop,
  Layers,
  Leaf,
  Package,
  Plane,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Truck,
  UserCheck,
  Utensils,
  Wrench,
  Zap,
} from 'lucide-react';

const ICON_RULES: Array<{ keywords: string[]; icon: LucideIcon }> = [
  { keywords: ['culinary', 'chef', 'cook', 'bakery', 'kitchen'], icon: Utensils },
  { keywords: ['beverage', 'catering', 'service & support', 'mess'], icon: Coffee },
  { keywords: ['housekeeping', 'cleaning', 'laundry', 'soft services'], icon: Sparkles },
  { keywords: ['guest', 'front desk', 'reception', 'concierge'], icon: UserCheck },
  { keywords: ['security', 'fire', 'safety', 'hseq', 'cctv'], icon: ShieldCheck },
  { keywords: ['transport', 'driving', 'driver', 'chauffeur', 'fleet', 'automotive'], icon: Car },
  { keywords: ['logistics', 'warehouse', 'supply', 'stores', 'dispatch'], icon: Truck },
  { keywords: ['packaging', 'cargo', 'inventory', 'material'], icon: Package },
  { keywords: ['hvac', 'mep', 'electrical', 'power', 'energy', 'solar', 'utility', 'utilities'], icon: Zap },
  { keywords: ['maintenance', 'mechanical', 'plumber', 'technician', 'repair', 'workshop'], icon: Wrench },
  { keywords: ['construction', 'civil', 'architecture', 'site', 'masonry'], icon: HardHat },
  { keywords: ['joinery', 'furniture', 'fit-out', 'carpentry', 'wood'], icon: Hammer },
  { keywords: ['landscaping', 'agriculture', 'farming', 'garden', 'pool', 'environment', 'waste'], icon: Leaf },
  { keywords: ['marine', 'ship', 'port', 'terminal', 'vessel'], icon: Anchor },
  { keywords: ['aviation', 'airport', 'flight', 'ground handling'], icon: Plane },
  { keywords: ['medical', 'healthcare', 'nursing', 'clinical', 'doctor', 'allied'], icon: Stethoscope },
  { keywords: ['pharma', 'laboratory', 'diagnostic', 'patient'], icon: HeartPulse },
  { keywords: ['education', 'teaching', 'academic', 'faculty', 'school'], icon: GraduationCap },
  { keywords: ['ict', 'it ', 'software', 'bpo', 'network', 'support', 'data', 'call'], icon: Laptop },
  { keywords: ['banking', 'financial', 'finance', 'accounting', 'audit', 'insurance'], icon: Landmark },
  { keywords: ['retail', 'distribution', 'sales', 'merchandising', 'store'], icon: ShoppingBag },
  { keywords: ['manufacturing', 'production', 'factory', 'garments', 'textile', 'oil', 'gas', 'petrochemical'], icon: Factory },
  { keywords: ['engineering', 'operations', 'technical', 'process', 'quality'], icon: Settings },
  { keywords: ['management', 'supervision', 'administration', 'hr', 'executive', 'coordinator'], icon: Briefcase },
  { keywords: ['facilities', 'camp', 'accommodation', 'building'], icon: Building2 },
];

export function getIndustryVectorIcon(label: string): LucideIcon {
  const lower = label.toLowerCase();
  for (const rule of ICON_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.icon;
    }
  }
  return Layers;
}
