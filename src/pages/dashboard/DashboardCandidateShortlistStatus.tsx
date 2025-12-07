import { Link } from "react-router-dom";
import { format } from "date-fns";
import { Building2, MessageSquare, Calendar, Users } from "lucide-react";

import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useCandidateShortlistStatus } from "@/hooks/useCandidateShortlistStatus";
import { useStartConversation } from "@/hooks/useMessages";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Define a strict type for the joined shortlist data
interface ShortlistWithCompany {
  id: string;
  company_user_id: string;
  group_name: string;
  notes: string | null;
  created_at: string;
  company?: {
    id: string;
    full_name: string | null;
    company_name: string | null;
    avatar_url: string | null;
  } | null;
}

export default function DashboardCandidateShortlistStatus() {
  const { data, isLoading } = useCandidateShortlistStatus();
  // Cast data to the strict type since the hook returns a joined structure
  const shortlists = data as unknown as ShortlistWithCompany[] | undefined;

  const startConversation = useStartConversation();

  const handleMessage = (companyUserId: string) => {
    startConversation.mutate(companyUserId);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Who Shortlisted Me</h1>
          <p className="text-muted-foreground">
            Companies that have added you to their shortlists
          </p>
        </div>

        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-20 bg-muted rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : shortlists && shortlists.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {shortlists.map((shortlist) => (
              <Card key={shortlist.id} className="hover:border-primary/50 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={shortlist.company?.avatar_url || undefined} />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          <Building2 className="h-6 w-6" />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">
                          {shortlist.company?.company_name || shortlist.company?.full_name || "Company"}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Added to shortlist
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary">{shortlist.group_name || "General"}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Added {format(new Date(shortlist.created_at), "MMM d, yyyy")}</span>
                  </div>

                  {shortlist.notes && (
                    <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                      "{shortlist.notes}"
                    </p>
                  )}

                  <Button
                    onClick={() => handleMessage(shortlist.company_user_id)}
                    disabled={startConversation.isPending}
                    className="w-full"
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Message Company
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No Shortlists Yet</h3>
              <p className="text-muted-foreground text-center max-w-md mb-4">
                Companies haven't added you to their shortlists yet. Make sure your profile
                is complete and your certificates are uploaded to increase visibility.
              </p>
              <div className="flex gap-3">
                <Link to="/dashboard/candidate-profile">
                  <Button variant="outline">Complete Profile</Button>
                </Link>
                <Link to="/dashboard/certificates">
                  <Button>Upload Certificates</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}