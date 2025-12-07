import { Link } from "react-router-dom";
import {
  Truck,
  Wrench,
  HardHat,
  Building2,
  Users,
  FileText,
  ArrowRight,
  type LucideIcon
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface Category {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

const CATEGORIES: Category[] = [
  {
    id: "equipment_owner",
    icon: Truck,
    title: "Equipment Owners",
    description: "List your mining equipment for rent or sale. From excavators to crushers, reach buyers and renters across the industry.",
    features: ["Equipment listings", "Rental management", "Buyer inquiries"],
  },
  {
    id: "fleet_owner",
    icon: Truck,
    title: "Fleet Owners",
    description: "Register your trucks and transport vehicles. Connect with mining operations needing reliable logistics partners.",
    features: ["Fleet management", "Route optimization", "Load tracking"],
  },
  {
    id: "service_provider",
    icon: Wrench,
    title: "Service Providers",
    description: "Offer your specialized services—drilling, blasting, maintenance, consulting, and more to mining operations.",
    features: ["Service listings", "Project bids", "Client reviews"],
  },
  {
    id: "mining_company",
    icon: Building2,
    title: "Mining Companies",
    description: "Post your project requirements, find equipment, and connect with verified service providers and contractors.",
    features: ["Tender posting", "Vendor search", "Contract management"],
  },
  {
    id: "contractor",
    icon: HardHat,
    title: "Contractors",
    description: "Showcase your capabilities, certifications, and team. Bid on projects and build your reputation in the industry.",
    features: ["Profile showcase", "Certification display", "Project history"],
  },
  {
    id: "project_owner",
    icon: FileText,
    title: "Project Owners",
    description: "Post mining opportunities and tenders. Find qualified contractors and equipment for your operations.",
    features: ["Opportunity posting", "Bid management", "Contractor vetting"],
  },
];

export function ListYourOfferingsSection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Users size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">Join the Network</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            List Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Offerings</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Whether you own equipment, provide services, or manage projects—MiningHub
            connects you with the right partners in the mining industry.
          </p>
        </div>

        {/* Category Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 shadow-sm"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <category.icon className="text-primary" size={28} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3">{category.title}</h3>
                <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
                  {category.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {category.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  asChild
                >
                  <Link to={`/auth?mode=signup&category=${category.id}`}>
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Not sure which category fits you best?
          </p>
          <Button variant="ghost" size="lg" asChild>
            <Link to="/auth?mode=signup">
              Sign up and explore all options
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}