import type React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Briefcase,
  CheckCircle,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// You will need to ensure these hooks exist or are created
import { useMiningRoleCategories } from "@/hooks/useTalentSearch";
import { useShortlists } from "@/hooks/useShortlists";
import type { CandidateProfile } from "@/types/talent";

interface CandidateCardProps {
  candidate: CandidateProfile;
}

const AVAILABILITY_STYLES = {
  available: "bg-green-500/10 text-green-500 border-green-500/20",
  employed: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  not_looking: "bg-muted text-muted-foreground border-muted",
} as const;

export function CandidateCard({ candidate }: CandidateCardProps) {
  const { data: roleCategories } = useMiningRoleCategories();
  const { isShortlisted, addToShortlist, removeFromShortlist } = useShortlists();

  const isBookmarked = isShortlisted(candidate.id);

  const getRoleName = (roleId: string) => {
    return roleCategories?.find((r) => r.id === roleId)?.name || "Unknown Role";
  };

  const handleShortlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isBookmarked) {
      removeFromShortlist.mutate(candidate.id);
    } else {
      addToShortlist.mutate({ candidateId: candidate.id });
    }
  };

  const statusStyle =
    AVAILABILITY_STYLES[candidate.availability_status] ||
    AVAILABILITY_STYLES.not_looking;

  return (
    <Card className="group hover:border-primary/30 transition-all duration-200">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16 border-2 border-border">
            <AvatarImage src={candidate.photo_url || undefined} />
            <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
              {candidate.email?.slice(0, 2).toUpperCase() || "CV"}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-lg truncate">
                Candidate #{candidate.id.slice(0, 8)}
              </h3>
              {candidate.admin_verified && (
                <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="outline" className={statusStyle}>
                {candidate.availability_status === "available" && "Available"}
                {candidate.availability_status === "employed" &&
                  "Currently Employed"}
                {candidate.availability_status === "not_looking" &&
                  "Not Looking"}
              </Badge>
              {candidate.total_mining_experience_years > 0 && (
                <Badge variant="secondary">
                  <Briefcase className="h-3 w-3 mr-1" />
                  {candidate.total_mining_experience_years} years exp.
                </Badge>
              )}
            </div>

            {candidate.preferred_locations &&
              candidate.preferred_locations.length > 0 && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                  <MapPin className="h-3 w-3" />
                  <span className="truncate">
                    {candidate.preferred_locations.slice(0, 2).join(", ")}
                  </span>
                </div>
              )}

            {candidate.role_category_ids &&
              candidate.role_category_ids.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {candidate.role_category_ids.slice(0, 3).map((roleId) => (
                    <Badge key={roleId} variant="outline" className="text-xs">
                      {getRoleName(roleId)}
                    </Badge>
                  ))}
                  {candidate.role_category_ids.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{candidate.role_category_ids.length - 3} more
                    </Badge>
                  )}
                </div>
              )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="px-6 py-4 border-t border-border bg-muted/30 flex gap-2">
        <Button asChild className="flex-1">
          <Link to={`/talent/${candidate.id}`}>View Full CV</Link>
        </Button>
        <Button
          variant={isBookmarked ? "default" : "outline"}
          size="icon"
          onClick={handleShortlistToggle}
          disabled={addToShortlist.isPending || removeFromShortlist.isPending}
        >
          {isBookmarked ? (
            <BookmarkCheck className="h-4 w-4" />
          ) : (
            <Bookmark className="h-4 w-4" />
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}