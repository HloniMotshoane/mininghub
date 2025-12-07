import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { format } from "date-fns";
import { useQuery } from "@tanstack/react-query";
import {
  MapPin,
  Loader2,
  ArrowLeft,
  Calendar,
  DollarSign,
  ShieldCheck,
  Globe,
  Leaf,
  Mail,
  Phone,
  Briefcase,
  FileText
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useProjectListing } from "@/hooks/useProjects";
import { ContactOwnerButton } from "@/components/ContactOwnerButton";
import { InvestorInterestForm } from "@/components/InvestorInterestForm";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/lib/supabase";

// Types
interface OwnerProfile {
  full_name: string | null;
  company_name: string | null;
  avatar_url: string | null;
  location: string | null;
  verification_status: string;
}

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

export default function OpportunityDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [showInterestForm, setShowInterestForm] = useState(false);

  const { data: project, isLoading } = useProjectListing(id || "");

  // Fetch owner profile
  const { data: ownerProfile } = useQuery({
    queryKey: ["profile", project?.user_id],
    queryFn: async () => {
      if (!project?.user_id) return null;
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", project.user_id)
        .maybeSingle();

      if (error) throw error;
      return data as OwnerProfile;
    },
    enabled: !!project?.user_id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20 flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <div className="container mx-auto px-4 py-12 text-center">
            <h1 className="text-2xl font-bold mb-4">Opportunity Not Found</h1>
            <p className="text-muted-foreground mb-6">
              The opportunity you're looking for doesn't exist or has been removed.
            </p>
            <Link to="/opportunities">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Opportunities
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const isOwner = user?.id === project.user_id;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <Link to="/opportunities" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Opportunities
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardContent className="p-6">
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <Badge className={TYPE_COLORS[project.project_type || "tender"] || TYPE_COLORS.tender}>
                      {project.project_type}
                    </Badge>
                    {project.dra_verification_status === "verified" && (
                      <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">
                        <ShieldCheck className="h-3 w-3 mr-1" />
                        DRA Verified
                      </Badge>
                    )}
                    {project.african_region && (
                      <Badge variant="secondary">
                        <Globe className="h-3 w-3 mr-1" />
                        {REGION_LABELS[project.african_region] || project.african_region}
                      </Badge>
                    )}
                    {project.field_type && (
                      <Badge
                        variant="secondary"
                        className={project.field_type === "greenfield" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}
                      >
                        <Leaf className="h-3 w-3 mr-1" />
                        {project.field_type === "greenfield" ? "Greenfield" : "Brownfield"}
                      </Badge>
                    )}
                  </div>

                  <h1 className="text-2xl font-bold mb-4">{project.title}</h1>

                  <div className="flex items-center gap-2 text-muted-foreground mb-6">
                    <MapPin className="h-4 w-4" />
                    {project.location}
                  </div>

                  <Separator className="my-6" />

                  <h2 className="text-lg font-semibold mb-4">Project Description</h2>
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {project.description || "No description provided."}
                  </p>

                  {/* Requirements */}
                  {(project.required_equipment?.length > 0 || project.required_services?.length > 0) && (
                    <>
                      <Separator className="my-6" />
                      <h2 className="text-lg font-semibold mb-4">Requirements</h2>

                      {project.required_equipment && project.required_equipment.length > 0 && (
                        <div className="mb-4">
                          <h3 className="text-sm font-medium mb-2">Required Equipment</h3>
                          <div className="flex flex-wrap gap-2">
                            {project.required_equipment.map((equip, idx) => (
                              <Badge key={idx} variant="outline">{equip}</Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {project.required_services && project.required_services.length > 0 && (
                        <div>
                          <h3 className="text-sm font-medium mb-2">Required Services</h3>
                          <div className="flex flex-wrap gap-2">
                            {project.required_services.map((svc, idx) => (
                              <Badge key={idx} variant="outline">{svc}</Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Key Details Card */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Key Details</h2>
                  <div className="space-y-4">
                    {(project.budget_min || project.budget_max) && (
                      <div className="flex items-start gap-3">
                        <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Budget Range</p>
                          <p className="font-semibold text-primary">
                            R{(project.budget_min || 0).toLocaleString()} - R{(project.budget_max || 0).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    )}
                    {project.deadline && (
                      <div className="flex items-start gap-3">
                        <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Deadline</p>
                          <p className="font-medium">{format(new Date(project.deadline), "MMMM d, yyyy")}</p>
                        </div>
                      </div>
                    )}
                    <div className="flex items-start gap-3">
                      <Briefcase className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Status</p>
                        <Badge variant={project.status === "open" ? "default" : "secondary"}>
                          {project.status === "open" ? "Accepting Proposals" : project.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  {/* Action Buttons */}
                  {!isOwner && (
                    <div className="space-y-3">
                      <ContactOwnerButton
                        ownerId={project.user_id}
                        ownerName={ownerProfile?.full_name || ownerProfile?.company_name || undefined}
                        listingTitle={project.title}
                        listingType="opportunity"
                        className="w-full"
                      />
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => {
                          if (!user) {
                            // Redirect to auth
                            window.location.href = "/auth";
                            return;
                          }
                          setShowInterestForm(true);
                        }}
                      >
                        <FileText className="mr-2 h-4 w-4" />
                        Express Interest
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Contact Info */}
              {(project.contact_email || project.contact_phone) && (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
                    <div className="space-y-3">
                      {project.contact_email && (
                        <a
                          href={`mailto:${project.contact_email}`}
                          className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Mail className="h-4 w-4" />
                          {project.contact_email}
                        </a>
                      )}
                      {project.contact_phone && (
                        <a
                          href={`tel:${project.contact_phone}`}
                          className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Phone className="h-4 w-4" />
                          {project.contact_phone}
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Project Owner Card */}
              {ownerProfile && (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-semibold mb-4">Project Owner</h2>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                        {ownerProfile.avatar_url ? (
                          <img src={ownerProfile.avatar_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-xl font-bold text-primary">
                            {(ownerProfile.full_name || ownerProfile.company_name || "U")[0].toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold">
                          {ownerProfile.company_name || ownerProfile.full_name || "Unknown"}
                        </p>
                        {ownerProfile.location && (
                          <p className="text-sm text-muted-foreground">{ownerProfile.location}</p>
                        )}
                      </div>
                    </div>
                    {ownerProfile.verification_status === "verified" && (
                      <Badge variant="outline" className="mt-4 text-green-500 border-green-500/30">
                        <ShieldCheck className="mr-1 h-3 w-3" />
                        Verified Company
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Listing Info */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Listing Info</h2>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Posted</span>
                      <span>{format(new Date(project.created_at || new Date()), "MMM d, yyyy")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Updated</span>
                      <span>{format(new Date(project.updated_at || new Date()), "MMM d, yyyy")}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Investor Interest Form */}
      <InvestorInterestForm
        projectId={project.id}
        projectTitle={project.title}
        isOpen={showInterestForm}
        onClose={() => setShowInterestForm(false)}
      />
    </div>
  );
}