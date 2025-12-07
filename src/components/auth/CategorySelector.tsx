import { cn } from "@/lib/utils";
import {
  Wrench,
  Truck,
  Settings,
  Mountain,
  HardHat,
  ClipboardList,
  TrendingUp,
  UserSearch,
  type LucideIcon,
} from "lucide-react";

import type { BusinessCategory } from "@/types/profile";

interface CategorySelectorProps {
  value: BusinessCategory | null;
  onChange: (value: BusinessCategory) => void;
}

interface CategoryOption {
  value: BusinessCategory;
  label: string;
  description: string;
  icon: LucideIcon;
}

const CATEGORIES: CategoryOption[] = [
  {
    value: "equipment_owner",
    label: "Equipment Owner",
    description: "I own mining equipment and want to rent it out",
    icon: Wrench,
  },
  {
    value: "fleet_owner",
    label: "Fleet Owner",
    description: "I own trucks/vehicles for mining transport",
    icon: Truck,
  },
  {
    value: "service_provider",
    label: "Service Provider",
    description: "I provide specialized mining services",
    icon: Settings,
  },
  {
    value: "mining_company",
    label: "Mining Company",
    description: "I operate mining projects and need resources",
    icon: Mountain,
  },
  {
    value: "contractor",
    label: "Contractor",
    description: "I provide contract mining labor and capabilities",
    icon: HardHat,
  },
  {
    value: "project_owner",
    label: "Project Owner",
    description: "I post mining opportunities and tenders",
    icon: ClipboardList,
  },
  {
    value: "investor",
    label: "Investor / Funding Partner",
    description: "I invest in mining projects and opportunities",
    icon: TrendingUp,
  },
  {
    value: "candidate",
    label: "Job Seeker",
    description: "I'm looking for mining employment opportunities",
    icon: UserSearch,
  },
];

export function CategorySelector({ value, onChange }: CategorySelectorProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        const isSelected = value === cat.value;

        return (
          <button
            key={cat.value}
            type="button"
            onClick={() => onChange(cat.value)}
            className={cn(
              "flex flex-col items-start p-4 rounded-lg border-2 transition-all",
              "hover:border-primary/50 hover:bg-primary/5 focus:outline-none focus:ring-2 focus:ring-primary/20",
              isSelected
                ? "border-primary bg-primary/10"
                : "border-border bg-card"
            )}
            aria-pressed={isSelected}
          >
            <div
              className={cn(
                "p-2 rounded-lg mb-3",
                isSelected
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              <Icon className="h-6 w-6" />
            </div>

            <h3 className="font-semibold mb-1">{cat.label}</h3>
            <p className="text-sm text-muted-foreground text-left">
              {cat.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}