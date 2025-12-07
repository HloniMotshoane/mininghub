import { Link } from "react-router-dom";
import {
  Pickaxe,
  Truck,
  Shield,
  Wrench,
  GraduationCap,
  FileSearch,
  Compass,
  Zap,
  ArrowRight,
  type LucideIcon
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const SERVICES: Service[] = [
  {
    icon: Pickaxe,
    title: "Drilling & Blasting",
    description: "Expert drilling and controlled blasting services for all mining operations.",
  },
  {
    icon: Truck,
    title: "Logistics & Haulage",
    description: "Comprehensive transportation and material handling solutions.",
  },
  {
    icon: Shield,
    title: "Safety & Compliance",
    description: "Safety audits, training, and regulatory compliance management.",
  },
  {
    icon: Wrench,
    title: "Maintenance & Repair",
    description: "On-site and workshop equipment maintenance services.",
  },
  {
    icon: GraduationCap,
    title: "Training & Certification",
    description: "Professional training programs and operator certifications.",
  },
  {
    icon: FileSearch,
    title: "Consulting & Engineering",
    description: "Mine planning, feasibility studies, and technical consulting.",
  },
  {
    icon: Compass,
    title: "Survey & Mapping",
    description: "Geological surveys, GPS mapping, and aerial assessments.",
  },
  {
    icon: Zap,
    title: "Power & Electrical",
    description: "Electrical infrastructure, generators, and power solutions.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">
            Service Providers
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
            Professional Mining{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Services</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Connect with verified contractors and service providers.
            From drilling to consulting, find experts for every aspect of your operation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <Link
              key={service.title}
              to="/services"
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="text-primary" size={28} />
              </div>

              {/* Content */}
              <h3 className="font-bold text-xl group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {service.description}
              </p>

              {/* View More */}
              <div className="mt-5 pt-5 border-t border-border flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  View providers
                </span>
                <ArrowRight className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" size={18} />
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link to="/services">
              Browse All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}