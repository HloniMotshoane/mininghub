import { Link } from "react-router-dom";
import {
  TrendingUp,
  Lock,
  BarChart2,
  FileSearch,
  MessageSquare,
  Shield,
  ArrowRight,
  CheckCircle2,
  type LucideIcon
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface Capability {
  icon: LucideIcon;
  title: string;
  description: string;
}

const CAPABILITIES: Capability[] = [
  {
    icon: FileSearch,
    title: "Investment Opportunity Listings",
    description: "Browse verified mining projects seeking investment—from early-stage exploration to large-scale production."
  },
  {
    icon: BarChart2,
    title: "Project Viability Dashboards",
    description: "Access financial projections, resource estimates, and operational metrics in interactive dashboards."
  },
  {
    icon: TrendingUp,
    title: "Automated Risk Scoring",
    description: "AI-powered risk assessment considering geological, regulatory, environmental, and market factors."
  },
  {
    icon: Lock,
    title: "Secure Data Rooms",
    description: "Share sensitive documents with potential investors through encrypted, access-controlled virtual data rooms."
  },
  {
    icon: MessageSquare,
    title: "Direct Communication",
    description: "Connect directly with project owners and operators through secure, logged communication channels."
  },
  {
    icon: Shield,
    title: "Due Diligence Support",
    description: "Structured checklists and document repositories to streamline the due diligence process."
  }
];

const BENEFITS = [
  "Verified project listings with DRA certification",
  "Transparent financial data and risk metrics",
  "Secure document sharing for due diligence",
  "Direct investor-operator communication"
];

export function InvestmentSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6">
              <span className="text-sm font-medium text-secondary-foreground">Investment Module</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
              A Smarter Approach to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                Mining Investment
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Access to capital is a foundational requirement for exploration, expansion, and sustainability.
              OreX becomes the bridge between mining companies, investors, financiers, and stakeholders.
            </p>

            {/* Key Benefits */}
            <div className="space-y-4 mb-8">
              {BENEFITS.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary shrink-0" size={20} />
                  <span className="text-foreground font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="h-12 px-8" asChild>
                <Link to="/opportunities">
                  Browse Opportunities
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-12 px-8" asChild>
                <Link to="/auth?mode=signup&category=investor">
                  Register as Investor
                </Link>
              </Button>
            </div>
          </div>

          {/* Right - Feature Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {CAPABILITIES.map((capability) => (
              <div
                key={capability.title}
                className="p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 shadow-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-3">
                  <capability.icon className="text-primary" size={20} />
                </div>
                <h3 className="font-semibold mb-2">{capability.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{capability.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}