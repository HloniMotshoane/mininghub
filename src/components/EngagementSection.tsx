import { Link } from "react-router-dom";
import {
  Users,
  MessageCircle,
  Leaf,
  AlertTriangle,
  BarChart3,
  Heart,
  ArrowRight,
  Globe,
  type LucideIcon
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface EngagementFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const ENGAGEMENT_FEATURES: EngagementFeature[] = [
  {
    icon: MessageCircle,
    title: "Stakeholder Channels",
    description: "Dedicated communication channels for communities, regulators, suppliers, and internal teams."
  },
  {
    icon: Leaf,
    title: "ESG Reporting",
    description: "Track and report on environmental, social, and governance metrics with automated dashboards."
  },
  {
    icon: Heart,
    title: "Community Dashboards",
    description: "Public-facing dashboards showing community investment, job creation, and local impact."
  },
  {
    icon: AlertTriangle,
    title: "Incident Reporting",
    description: "Streamlined incident capture and compliance reporting with automatic notification chains."
  },
  {
    icon: BarChart3,
    title: "Sentiment Tracking",
    description: "Monitor stakeholder feedback and sentiment to proactively address concerns."
  },
  {
    icon: Globe,
    title: "Sustainability Metrics",
    description: "Track water usage, emissions, rehabilitation progress, and sustainability targets."
  }
];

export function EngagementSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-secondary/20">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Engagement Module</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            Engagement for an Industry{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Built on Relationships</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Mining depends on ongoing communication between communities, regulators, suppliers,
            investors, and internal teams. OreX streamlines this with purpose-built tools.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {ENGAGEMENT_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Trust & Compliance Banner */}
        <div className="p-8 rounded-xl bg-card border border-border shadow-sm">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                Maintain Trust, Compliance & Long-term Relationships
              </h3>
              <p className="text-muted-foreground mb-6">
                OreX ensures mining companies maintain the social license to operate through
                transparent communication, proactive engagement, and comprehensive compliance tracking.
              </p>
              <Button size="lg" className="h-12 px-8" asChild>
                <Link to="/services">
                  Explore Services Network
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "24/7", label: "Stakeholder Access" },
                { value: "Real-time", label: "Incident Reporting" },
                { value: "Automated", label: "ESG Tracking" },
                { value: "Complete", label: "Audit History" }
              ].map((stat) => (
                <div key={stat.label} className="p-4 rounded-lg bg-secondary/50 text-center border border-border/50">
                  <p className="text-xl font-bold text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}