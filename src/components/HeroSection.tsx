import { Link } from "react-router-dom";
import { ArrowRight, Play, ShoppingCart, TrendingUp, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
// Use a public/static path (e.g. place hero-mining.jpg in the public/assets folder)
// to avoid TypeScript import issues for image modules
const heroImage: string = "/assets/hero-mining.jpg";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Mining operation at sunset"
          className="w-full h-full object-cover"
          // Add a fallback color if image fails to load
          style={{ backgroundColor: "#1a1a1a" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Industrial Pattern Overlay (Replaced custom class with Tailwind equivalent) */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-10 z-[1] pointer-events-none" />

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-primary">Built for the Mining Industry</span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100 tracking-tight">
              Procurement, Investment &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                Engagement
              </span>{" "}
              Platform
            </h1>

            {/* Subheading */}
            <p className="text-xl text-muted-foreground mb-10 max-w-xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              The next-generation digital ecosystem engineered specifically for mining operations.
              Digitize procurement, attract investment, and engage stakeholders—all in one platform.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <Button size="lg" className="h-12 px-8 text-lg" asChild>
                <Link to="/auth?mode=signup">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-12 px-8 text-lg">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500">
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-primary">40%</p>
                <p className="text-sm text-muted-foreground mt-1">Cost Reduction</p>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-primary">3x</p>
                <p className="text-sm text-muted-foreground mt-1">Faster Procurement</p>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground mt-1">Audit Compliance</p>
              </div>
            </div>
          </div>

          {/* Right side - Three Pillars */}
          <div className="hidden lg:block relative h-[600px]">
            <div className="relative w-full h-full">
              {/* Procurement Card */}
              <div className="absolute top-0 right-0 w-80 p-6 bg-card rounded-xl border border-border shadow-xl animate-in fade-in slide-in-from-right-10 duration-1000 delay-500 hover:-translate-y-1 transition-transform">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                    <ShoppingCart className="text-primary" size={28} />
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Smart Procurement</p>
                    <p className="text-sm text-muted-foreground">RFQs, tenders, compliance tracking</p>
                  </div>
                </div>
              </div>

              {/* Investment Card */}
              <div className="absolute top-40 right-20 w-80 p-6 bg-card rounded-xl border border-border shadow-xl animate-in fade-in slide-in-from-right-10 duration-1000 delay-700 hover:-translate-y-1 transition-transform">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <TrendingUp className="text-blue-500" size={28} />
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Investment Intelligence</p>
                    <p className="text-sm text-muted-foreground">Data rooms, risk scoring, due diligence</p>
                  </div>
                </div>
              </div>

              {/* Engagement Card */}
              <div className="absolute top-80 right-0 w-80 p-6 bg-card rounded-xl border border-border shadow-xl animate-in fade-in slide-in-from-right-10 duration-1000 delay-1000 hover:-translate-y-1 transition-transform">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="text-primary" size={28} />
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Stakeholder Engagement</p>
                    <p className="text-sm text-muted-foreground">ESG reporting, community dashboards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}