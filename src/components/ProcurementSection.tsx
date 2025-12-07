import { Link } from "react-router-dom";
import {
  FileText,
  Clock,
  ShieldCheck,
  ArrowRight,
  BarChart3,
  Truck,
  Package,
  type LucideIcon
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: FileText,
    title: "Automated RFQs & Tendering",
    description: "Create, distribute, and manage requests for quotation with automated workflows and supplier notifications."
  },
  {
    icon: BarChart3,
    title: "Real-time Price Comparison",
    description: "Compare quotes side-by-side with intelligent scoring based on price, quality, and supplier reliability."
  },
  {
    icon: ShieldCheck,
    title: "Compliance & Audit Trails",
    description: "Every procurement action is logged, timestamped, and stored for complete regulatory compliance."
  },
  {
    icon: Package,
    title: "Inventory Management",
    description: "Track stock levels, equipment, parts, and consumables with automated reorder alerts."
  },
  {
    icon: Truck,
    title: "Supplier Management",
    description: "Centralized database of verified suppliers with performance ratings and contract history."
  },
  {
    icon: Clock,
    title: "Approval Workflows",
    description: "Configurable multi-level approval chains with mobile notifications and one-click approvals."
  }
];

const STATS = [
  { value: "40%", label: "Cost Reduction" },
  { value: "3x", label: "Faster Procurement" },
  { value: "0", label: "Missed Deadlines" },
  { value: "100%", label: "Audit Compliance" }
];

export function ProcurementSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Procurement Module</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            Procurement <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Reinvented</span> for Mining
          </h2>
          <p className="text-lg text-muted-foreground">
            Mining operations rely on high-value, high-risk, and highly specialized procurement cycles.
            OreX simplifies this through intelligent automation and complete visibility.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {FEATURES.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Benefits Strip */}
        <div className="grid md:grid-cols-4 gap-4 p-6 rounded-xl bg-card border border-border mb-12 shadow-sm">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" className="px-8" asChild>
            <Link to="/equipment">
              Explore Equipment Marketplace
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}