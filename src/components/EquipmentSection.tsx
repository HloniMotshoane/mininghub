import { Link } from "react-router-dom";
import { ArrowRight, Truck, Pickaxe, HardHat, Drill, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Category {
  name: string;
  icon: LucideIcon;
}

const CATEGORIES: Category[] = [
  { name: "Haul Trucks", icon: Truck },
  { name: "Excavators", icon: Pickaxe },
  { name: "Dozers", icon: HardHat },
  { name: "Loaders", icon: Truck },
  { name: "Drilling", icon: Drill },
  { name: "Crushers", icon: Pickaxe },
];

export function EquipmentSection() {
  return (
    <section id="equipment" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <span className="text-primary font-semibold uppercase tracking-wider text-sm">
              Equipment Marketplace
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              Find the Right{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Machinery</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl">
              Browse mining equipment listings. Buy, sell, or rent
              heavy machinery from verified owners across Africa.
            </p>
          </div>
          <Button variant="outline" size="lg" asChild>
            <Link to="/equipment">
              View All Equipment
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Empty State / Categories */}
        <div className="text-center py-16 bg-secondary/30 rounded-2xl border border-border">
          <div className="max-w-md mx-auto">
            <Truck className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="font-bold text-xl mb-2">
              Equipment Marketplace Coming Soon
            </h3>
            <p className="text-muted-foreground mb-6">
              List your mining equipment or find machinery for your operations.
              Be among the first to join our marketplace.
            </p>
            <Button asChild>
              <Link to="/auth?mode=signup">
                Register to List Equipment
              </Link>
            </Button>
          </div>
        </div>

        {/* Categories Quick Links */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.name}
              to="/equipment"
              className="p-4 rounded-lg bg-secondary hover:bg-primary/10 border border-border hover:border-primary/50 transition-all duration-300 text-center group"
            >
              <category.icon className="mx-auto h-8 w-8 text-muted-foreground group-hover:text-primary mb-2 transition-colors" />
              <span className="font-semibold text-sm group-hover:text-primary transition-colors">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}