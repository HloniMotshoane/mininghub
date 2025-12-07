import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const BENEFITS = [
  "Free company profile setup",
  "List unlimited equipment",
  "Access to global opportunities",
  "Verified partner network",
  "Secure messaging system",
  "Analytics & insights",
];

export function CTASection() {
  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background Effects - Replaced custom classes with Tailwind utilities */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-20 dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Card Container - Replaced 'card-elevated' with standard shadow/bg */}
          <div className="rounded-3xl p-8 lg:p-16 border border-border relative overflow-hidden bg-card/50 backdrop-blur-sm shadow-xl">
            {/* Gradient Border Effect */}
            <div className="absolute inset-0 rounded-3xl p-[1px] bg-gradient-to-br from-primary via-transparent to-accent opacity-50 pointer-events-none" />

            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
                  Ready to Transform Your{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                    Mining Business?
                  </span>
                </h2>
                <p className="text-muted-foreground mt-6 text-lg">
                  Join mining professionals across Africa already using OreX to
                  connect, trade, and grow their operations.
                </p>

                <div className="flex flex-wrap gap-4 mt-8">
                  <Button size="lg" className="text-lg h-12 px-8" asChild>
                    <Link to="/auth?mode=signup">
                      Get Started Free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-lg h-12 px-8"
                  >
                    Schedule Demo
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground mt-6">
                  No credit card required • Free forever for basic features
                </p>
              </div>

              {/* Benefits */}
              <div className="space-y-4">
                {BENEFITS.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-4 p-4 rounded-lg bg-background/80 border border-border shadow-sm transition-transform hover:translate-x-1"
                  >
                    <CheckCircle2
                      className="text-primary flex-shrink-0"
                      size={24}
                    />
                    <span className="font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}