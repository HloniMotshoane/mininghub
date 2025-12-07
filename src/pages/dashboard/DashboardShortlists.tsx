import { Link } from "react-router-dom";
import {
  Loader2,
  Bookmark,
  Briefcase,
  MapPin,
  CheckCircle,
  Trash2,
  ExternalLink,
  Lock,
} from "lucide-react";

import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useShortlists, type Shortlist } from "@/hooks/useShortlists";
import { useMiningRoleCategories } from "@/hooks/useTalentSearch";
import { useProfile } from "@/hooks/useProfile";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { CandidateProfile } from "@/hooks/useCandidateProfile";

// Define the shape of the data returned by the join
interface ShortlistWithCandidate extends Shortlist {
  candidate?: CandidateProfile;
}

export default function DashboardShortlists() {
  const { profile } = useProfile();
  const { shortlists, isLoading, removeFromShortlist } = useShortlists();
  const { data: roleCategories } = useMiningRoleCategories();

  // Cast the hook result to our specific joined type
  const items = shortlists as unknown as ShortlistWithCandidate[] | undefined;

  const isVerifiedCompany =
    profile?.business_category === "mining_company" &&
    profile?.verification_status === "verified";

  const getRoleName = (roleId: string) => {
    return roleCategories?.find((r) => r.id === roleId)?.name || "Unknown Role";
  };

  // Group by group_name
  const groupedShortlists = items?.reduce((acc, item) => {
    const group = item.group_name || "General";
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push(item);
    return acc;
  }, {} as Record<string, ShortlistWithCandidate[]>);

  if (!isVerifiedCompany) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <Alert>
            <Lock className="h-4 w-4" />
            <AlertTitle>Access Restricted</AlertTitle>
            <AlertDescription>
              Only verified mining companies can access the talent shortlist feature.
              Please complete your company verification to use this feature.
            </AlertDescription>
          </Alert>
          <div className="flex gap-4 justify-center mt-8">
            <Button asChild>
              <Link to="/dashboard/verification">Complete Verification</Link>
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Bookmark className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">Candidate Shortlists</h1>
              <p className="text-muted-foreground">
                Manage your shortlisted mining candidates
              </p>
            </div>
          </div>
          <Button asChild>
            <Link to="/talent">Browse Talent</Link>
          </Button>
        </div>

        {items && items.length > 0 ? (
          <div className="space-y-8">
            {groupedShortlists &&
              Object.entries(groupedShortlists).map(([groupName, groupItems]) => (
                <div key={groupName}>
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {groupName}
                    <Badge variant="secondary" className="ml-2">
                      {groupItems?.length || 0}
                    </Badge>
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {groupItems?.map((item) => {
                      const candidate = item.candidate;
                      if (!candidate) return null;

                      return (
                        <Card key={item.id}>
                          <CardContent className="p-4">
                            <div className="flex items-start gap-4">
                              <Avatar className="h-12 w-12">
                                <AvatarImage src={candidate.photo_url || undefined} />
                                <AvatarFallback className="bg-primary/10 text-primary">
                                  CV
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <h3 className="font-semibold truncate">
                                    Candidate #{candidate.id.slice(0, 8)}
                                  </h3>
                                  {candidate.admin_verified && (
                                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                                  )}
                                </div>
                                <div className="flex flex-wrap items-center gap-2 mt-1 text-sm text-muted-foreground">
                                  {candidate.total_mining_experience_years > 0 && (
                                    <span className="flex items-center gap-1">
                                      <Briefcase className="h-3 w-3" />
                                      {candidate.total_mining_experience_years} years
                                    </span>
                                  )}
                                  {candidate.preferred_locations?.[0] && (
                                    <span className="flex items-center gap-1">
                                      <MapPin className="h-3 w-3" />
                                      {candidate.preferred_locations[0]}
                                    </span>
                                  )}
                                </div>
                                {candidate.role_category_ids?.length > 0 && (
                                  <div className="flex flex-wrap gap-1 mt-2">
                                    {candidate.role_category_ids.slice(0, 2).map((roleId: string) => (
                                      <Badge key={roleId} variant="outline" className="text-xs">
                                        {getRoleName(roleId)}
                                      </Badge>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex gap-2 mt-4">
                              <Button asChild size="sm" className="flex-1">
                                <Link to={`/talent/${candidate.id}`}>
                                  <ExternalLink className="h-3 w-3 mr-1" />
                                  View CV
                                </Link>
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFromShortlist.mutate(candidate.id)}
                                disabled={removeFromShortlist.isPending}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-10 text-center">
              <Bookmark className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-lg font-semibold mb-2">No Shortlisted Candidates</h2>
              <p className="text-muted-foreground mb-4">
                Browse the talent database and bookmark candidates for your shortlist.
              </p>
              <Button asChild>
                <Link to="/talent">Browse Talent Database</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}