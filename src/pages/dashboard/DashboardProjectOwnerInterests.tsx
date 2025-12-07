import { Link } from "react-router-dom";
import { format } from "date-fns";
import {
  Users,
  MessageSquare,
  MapPin,
  Calendar,
  DollarSign,
  Briefcase
} from "lucide-react";

import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useProjectOwnerInterests } from "@/hooks/useInvestorDashboard";
import { useStartConversation } from "@/hooks/useMessages";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Types
interface DashboardProjectInterest {
  id: string;
  project_id: string;
  investor_id: string;
  status: string;
  created_at: string;
  investment_range_min: number | null;
  investment_range_max: number | null;
  message: string | null;
  project: {
    title: string;
  };
  investor: {
    full_name: string | null;
    company_name: string | null;
    avatar_url: string | null;
    location: string | null;
  };
}

interface GroupedInterest {
  project: { title: string };
  interests: DashboardProjectInterest[];
}

export default function DashboardProjectOwnerInterests() {
  const { data, isLoading } = useProjectOwnerInterests();
  const interests = data as unknown as DashboardProjectInterest[] | undefined;

  const startConversation = useStartConversation();

  const handleMessage = (investorId: string) => {
    startConversation.mutate(investorId);
  };

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-500/10 text-yellow-500",
    accepted: "bg-green-500/10 text-green-500",
    declined: "bg-destructive/10 text-destructive",
  };

  // Group interests by project ID
  const groupedInterests = interests?.reduce((acc, interest) => {
    const projectId = interest.project_id;
    if (!acc[projectId]) {
      acc[projectId] = {
        project: interest.project,
        interests: []
      };
    }
    acc[projectId].interests.push(interest);
    return acc;
  }, {} as Record<string, GroupedInterest>);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Investor Interests</h1>
            <p className="text-muted-foreground">
              Investors who have expressed interest in your projects
            </p>
          </div>
          <Link to="/dashboard/projects/new">
            <Button>
              <Briefcase className="mr-2 h-4 w-4" />
              Post New Project
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-32 bg-muted rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : groupedInterests && Object.keys(groupedInterests).length > 0 ? (
          <div className="space-y-6">
            {Object.entries(groupedInterests).map(([projectId, group]) => (
              <Card key={projectId}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      {group.project?.title}
                      <Badge variant="outline">{group.interests.length} interests</Badge>
                    </CardTitle>
                    <Link to={`/opportunities/${projectId}`}>
                      <Button variant="ghost" size="sm">View Project</Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {group.interests.map((interest) => (
                      <div
                        key={interest.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-muted/50 rounded-lg"
                      >
                        <div className="flex items-start gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={interest.investor?.avatar_url || undefined} />
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {(interest.investor?.company_name || interest.investor?.full_name || "I").charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-medium">
                                {interest.investor?.company_name || interest.investor?.full_name || "Investor"}
                              </h3>
                              <Badge className={statusColors[interest.status] || statusColors.pending}>
                                {interest.status}
                              </Badge>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                              {interest.investor?.location && (
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-3 w-3" />
                                  {interest.investor.location}
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {format(new Date(interest.created_at), "MMM d, yyyy")}
                              </span>
                            </div>
                            {(interest.investment_range_min || interest.investment_range_max) && (
                              <p className="text-sm flex items-center gap-1">
                                <DollarSign className="h-3 w-3 text-muted-foreground" />
                                <span className="text-muted-foreground">Range: </span>
                                <span className="font-medium">
                                  ${interest.investment_range_min?.toLocaleString() || "0"} - ${interest.investment_range_max?.toLocaleString() || "N/A"}
                                </span>
                              </p>
                            )}
                            {interest.message && (
                              <p className="text-sm text-muted-foreground mt-2 bg-background p-2 rounded">
                                "{interest.message}"
                              </p>
                            )}
                          </div>
                        </div>
                        <Button
                          onClick={() => handleMessage(interest.investor_id)}
                          disabled={startConversation.isPending}
                        >
                          <MessageSquare className="mr-2 h-4 w-4" />
                          Message
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No Investor Interests Yet</h3>
              <p className="text-muted-foreground text-center max-w-md mb-4">
                No investors have expressed interest in your projects yet.
                Make sure your projects are verified and have complete information.
              </p>
              <div className="flex gap-3">
                <Link to="/dashboard/projects">
                  <Button variant="outline">View My Projects</Button>
                </Link>
                <Link to="/dashboard/projects/new">
                  <Button>Post New Project</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}