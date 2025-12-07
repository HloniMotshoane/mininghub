import {
  Zap,
  Eye,
  TrendingUp,
  Shield,
  Cpu,
  Globe,
  type LucideIcon
} from "lucide-react";

interface Reason {
  icon: LucideIcon;
  title: string;
  description: string;
}

const REASONS: Reason[] = [
  {
    icon: Zap,
    title: "Efficiency",
    description: "Reduce procurement cycles by 3x and eliminate manual bottlenecks with automated workflows."
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Complete visibility across operations, finances, and stakeholder communications."
  },
  {
    icon: TrendingUp,
    title: "Profitability",
    description: "Direct impact on bottom line through cost reduction and operational optimization."
  },
  {
    icon: Shield,
    title: "Compliance",
    description: "Stay ahead of regulatory requirements with built-in compliance tracking and audit trails."
  },
  {
    icon: Cpu,
    title: "Digital Transformation",
    description: "Future-proof your operations with a platform that scales from startup to enterprise."
  },
  {
    icon: Globe,
    title: "Sustainability",
    description: "Track and report on ESG metrics to maintain your social license to operate."
  }
];

const LIFECYCLE_PHASES = [
  "Exploration",
  "Development",
  "Production",
  "Processing",
  "Logistics",
  "Compliance",
  "Sustainability",
  "Rehabilitation"
];

export function WhyOreXSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">OreX</span> Matters
          </h2>
          <p className="text-lg text-muted-foreground">
            Mining companies operate in one of the world's most regulated, capital-intensive,
            and risk-sensitive industries. OreX brings efficiency, transparency, and digital
            transformation where it matters most.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              className="group relative p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 shadow-sm"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <reason.icon className="text-primary" size={28} />
              </div>
              <h3 className="font-bold text-xl mb-3">{reason.title}</h3>
              <p className="text-muted-foreground">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Mining Lifecycle Coverage */}
        <div className="mt-20 p-8 rounded-xl bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 border border-primary/20">
          <h3 className="text-2xl font-bold text-center mb-8">
            Covering the Full Mining Lifecycle
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {LIFECYCLE_PHASES.map((phase) => (
              <div
                key={phase}
                className="px-6 py-3 rounded-full bg-card border border-border text-sm font-medium hover:border-primary/50 transition-colors cursor-default"
              >
                {phase}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}