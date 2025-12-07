import { Link } from "react-router-dom";
import { format } from "date-fns";
import {
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  MapPin,
  ArrowRight,
  Briefcase,
  type LucideIcon
} from "lucide-react";

import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useInvestorInterestsDashboard } from "@/hooks/useInvestorDashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Strict type for the data returned by the hook
interface DashboardInterest {
  id: string;
  project_id: string;
  status: string;
  created_at: string;
  investment_range_min: number | null;
  investment_range_max: number | null;
  project?: {
    title: string;
    location: string;
  } | null;
}

export default function DashboardInvestorOverview() {
  // Cast the hook result to our strict type
  const { data, isLoading } = useInvestorInterestsDashboard();
  const interests = data as unknown as DashboardInterest[] | undefined;

  const statusCounts = {
    pending: interests?.filter((i) => i.status === "pending").length || 0,
    accepted: interests?.filter((i) => i.status === "accepted").length || 0,
    declined: interests?.filter((i) => i.status === "declined").length || 0,
  };

  const statusConfig: Record<string, { color: string; icon: LucideIcon }> = {
    pending: { color: "bg-yellow-500/10 text-yellow-500", icon: Clock },
    accepted: { color: "bg-green-500/10 text-green-500", icon: CheckCircle2 },
    declined: { color: "bg-destructive/10 text-destructive", icon: XCircle },
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">My Investment Interests</h1>
            <p className="text-muted-foreground">
              Track your investment interest submissions
            </p>
          </div>
          <Link to="/opportunities">
            <Button>
              <Briefcase className="mr-2 h-4 w-4" />
              Browse Opportunities
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-3xl font-bold text-yellow-500">{statusCounts.pending}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500/50" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Accepted</p>
                  <p className="text-3xl font-bold text-green-500">{statusCounts.accepted}</p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-green-500/50" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Declined</p>
                  <p className="text-3xl font-bold text-destructive">{statusCounts.declined}</p>
                </div>
                <XCircle className="h-8 w-8 text-destructive/50" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Interests List */}
        <Card>
          <CardHeader>
            <CardTitle>Interest History</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-24 bg-muted rounded animate-pulse" />
                ))}
              </div>
            ) : interests && interests.length > 0 ? (
              <div className="space-y-4">
                {interests.map((interest) => {
                  const config = statusConfig[interest.status] || statusConfig.pending;
                  const StatusIcon = config.icon;

                  return (
                    <div
                      key={interest.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-muted/50 rounded-lg border border-transparent hover:border-border transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{interest.project?.title || "Project"}</h3>
                          <Badge className={config.color}>
                            <StatusIcon className="mr-1 h-3 w-3" />
                            {interest.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {interest.project?.location || "Unknown Location"}
                          </span>
                          <span>
                            {format(new Date(interest.created_at), "MMM d, yyyy")}
                          </span>
                        </div>
                        {interest.investment_range_min && interest.investment_range_max && (
                          <p className="text-sm">
                            <span className="text-muted-foreground">Investment Range: </span>
                            <span className="font-medium">
                              ${interest.investment_range_min.toLocaleString()} - ${interest.investment_range_max.toLocaleString()}
                            </span>
                          </p>
                        )}
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/opportunities/${interest.project_id}`}>
                          View Project <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No Investment Interests Yet</h3>
                <p className="text-muted-foreground mb-4">
                  Browse mining opportunities and express your interest to get started.
                </p>
                <Link to="/opportunities">
                  <Button>Browse Opportunities</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}