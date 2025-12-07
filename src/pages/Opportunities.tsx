import { useState } from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import {
  MapPin,
  Search,
  Loader2,
  Calendar,
  DollarSign,
  ShieldCheck,
  Globe,
  Leaf,
  Lock,
  type LucideIcon
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useProjectListings } from "@/hooks/useProjects";
import { useAuth } from "@/contexts/AuthContext";
import { useProfile } from "@/hooks/useProfile";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PROJECT_TYPES = [
  { value: "tender", label: "Tender" },
  { value: "subcontracting", label: "Subcontracting" },
  { value: "partnership", label: "Partnership" },
  { value: "job", label: "Job Opportunity" },
];

const AFRICAN_REGIONS = [
  { value: "southern_africa", label: "Southern Africa" },
  { value: "northern_africa", label: "Northern Africa" },
  { value: "eastern_africa", label: "Eastern Africa" },
  { value: "western_africa", label: "Western Africa" },
  { value: "central_africa", label: "Central Africa" },
];

const FIELD_TYPES = [
  { value: "greenfield", label: "Greenfield" },
  { value: "brownfield", label: "Brownfield" },
];

const TYPE_COLORS: Record<string, string> = {
  tender: "bg-blue-500/10 text-blue-500",
  subcontracting: "bg-purple-500/10 text-purple-500",
  partnership: "bg-green-500/10 text-green-500",
  job: "bg-orange-500/10 text-orange-500",
};

const REGION_LABELS: Record<string, string> = {
  southern_africa: "Southern Africa",
  northern_africa: "Northern Africa",
  eastern_africa: "Eastern Africa",
  western_africa: "Western Africa",
  central_africa: "Central Africa",
};

export default function Opportunities() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState<string>("");
  const [location, setLocation] = useState("");
  const [region, setRegion] = useState<string>("");
  const [fieldType, setFieldType] = useState<string>("");

  const { user } = useAuth();
  const { profile } = useProfile();

  // Check if user can see sensitive details (authenticated + verified)
  const canViewSensitiveDetails = user && profile?.verification_status === "verified";

  const { data: projects, isLoading } = useProjectListings({
    type: type && type !== "all" ? type : undefined,
    location: location || undefined,
    status: "open",
    african_region: region && region !== "all" ? region : undefined,
    field_type: fieldType && fieldType !== "all" ? fieldType : undefined,
    dra_verification_status: "verified", // Only show admin-approved projects
  });

  const filteredProjects = projects?.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Mining Opportunities</h1>
            <p className="text-muted-foreground">
              Discover verified projects, tenders, and partnership opportunities across Africa.
            </p>
          </div>

          {/* Filters */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search opportunities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger>
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {PROJECT_TYPES.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger>
                <SelectValue placeholder="All Regions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {AFRICAN_REGIONS.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={fieldType} onValueChange={setFieldType}>
              <SelectTrigger>
                <SelectValue placeholder="All Field Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Field Types</SelectItem>
                {FIELD_TYPES.map((ft) => (
                  <SelectItem key={ft.value} value={ft.value}>
                    {ft.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Location..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-9"
              />
            </div>
            <Link to="/dashboard/projects/new">
              <Button className="w-full">Post an Opportunity</Button>
            </Link>
          </div>

          {/* Results */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredProjects && filteredProjects.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((item) => (
                <Link key={item.id} to={`/opportunities/${item.id}`}>
                  <Card className="h-full hover:border-primary/50 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-2 mb-4 flex-wrap">
                        <Badge className={TYPE_COLORS[item.project_type || "tender"] || TYPE_COLORS.tender}>
                          {item.project_type}
                        </Badge>
                        {item.dra_verification_status === "verified" && (
                          <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">
                            <ShieldCheck className="h-3 w-3 mr-1" />
                            DRA Verified
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {item.description || "No description provided."}
                      </p>

                      {/* Region & Field Type Badges */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.african_region && (
                          <Badge variant="secondary" className="text-xs">
                            <Globe className="h-3 w-3 mr-1" />
                            {REGION_LABELS[item.african_region] || item.african_region}
                          </Badge>
                        )}
                        {item.field_type && (
                          <Badge
                            variant="secondary"
                            className={`text-xs ${item.field_type === "greenfield" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}`}
                          >
                            <Leaf className="h-3 w-3 mr-1" />
                            {item.field_type === "greenfield" ? "Greenfield" : "Brownfield"}
                          </Badge>
                        )}
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {canViewSensitiveDetails ? (
                            item.location
                          ) : (
                            <span className="flex items-center gap-1 text-amber-600">
                              <Lock className="h-3 w-3" />
                              Sign up & verify to view
                            </span>
                          )}
                        </div>
                        {(item.budget_min || item.budget_max) && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <DollarSign className="h-3 w-3" />
                            {canViewSensitiveDetails ? (
                              <>R{(item.budget_min || 0).toLocaleString()} - R{(item.budget_max || 0).toLocaleString()}</>
                            ) : (
                              <span className="flex items-center gap-1 text-amber-600">
                                <Lock className="h-3 w-3" />
                                Sign up & verify to view
                              </span>
                            )}
                          </div>
                        )}
                        {item.deadline && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            Deadline: {format(new Date(item.deadline), "MMM d, yyyy")}
                          </div>
                        )}
                      </div>
                      <div className="pt-4 border-t border-border">
                        <span className="text-sm text-muted-foreground">
                          {item.status === "open" ? "Accepting Proposals" : item.status}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No opportunities found matching your criteria.</p>
              <Link to="/dashboard/projects/new">
                <Button>Post an Opportunity</Button>
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}