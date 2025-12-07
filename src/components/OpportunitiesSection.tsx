import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Clock, Lock, FileX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useProjectListings } from "@/hooks/useProjects";

export function OpportunitiesSection() {
  const { data: opportunities, isLoading } = useProjectListings({
    status: "open",
    dra_verification_status: "verified",
  });

  const formatRegion = (region: string | null) => {
    if (!region) return "Africa";
    return region
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const formatDeadline = (deadline: string | null) => {
    if (!deadline) return "Open";
    return new Date(deadline).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getTypeStyle = (type: string | null) => {
    switch (type?.toLowerCase()) {
      case "tender":
        return "bg-accent/20 text-accent-foreground";
      case "contract":
        return "bg-primary/20 text-primary";
      case "partnership":
        return "bg-green-500/20 text-green-600";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <section id="opportunities" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <span className="text-primary font-semibold uppercase tracking-wider text-sm">
              Projects Marketplace
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              Mining{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Opportunities</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl">
              Discover active tenders, contracts, and partnership opportunities.
              Bid on projects that match your capabilities.
            </p>
          </div>
          <Button variant="outline" size="lg" asChild>
            <Link to="/opportunities">
              View All Opportunities
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 rounded-xl bg-card border border-border">
                <Skeleton className="h-6 w-24 mb-3" />
                <Skeleton className="h-7 w-3/4 mb-4" />
                <div className="flex gap-4">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-5 w-32" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && (!opportunities || opportunities.length === 0) && (
          <div className="text-center py-16 px-4 rounded-xl bg-card border border-border">
            <FileX className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              No Verified Opportunities Yet
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Be the first to post a verified mining opportunity. All projects undergo admin verification before appearing here.
            </p>
            <Button asChild>
              <Link to="/auth">
                Register to Post an Opportunity
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}

        {/* Opportunities List */}
        {!isLoading && opportunities && opportunities.length > 0 && (
          <div className="space-y-4">
            {opportunities.slice(0, 4).map((opportunity) => (
              <div
                key={opportunity.id}
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  {/* Main Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeStyle(opportunity.project_type)}`}>
                        {opportunity.project_type || "Project"}
                      </span>
                      {opportunity.field_type && (
                        <span className="px-3 py-1 rounded-full bg-secondary text-xs font-medium text-secondary-foreground capitalize">
                          {opportunity.field_type}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-xl group-hover:text-primary transition-colors">
                      {opportunity.title}
                    </h3>
                  </div>

                  {/* Meta Info */}
                  <div className="flex flex-wrap lg:flex-nowrap items-center gap-6 lg:gap-8">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin size={16} className="text-muted-foreground" />
                      <span>{formatRegion(opportunity.african_region)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock size={16} className="text-muted-foreground" />
                      <span>{formatDeadline(opportunity.deadline)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Lock size={14} />
                      <span className="italic">Register to view details</span>
                    </div>
                    <Button variant="default" size="sm" className="whitespace-nowrap" asChild>
                      <Link to={`/opportunities/${opportunity.id}`}>View Details</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}