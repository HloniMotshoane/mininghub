import { useParams, Link } from "react-router-dom";
import { format } from "date-fns";
import {
  Loader2,
  Lock,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Briefcase,
  Award,
  CheckCircle,
  XCircle,
  Clock,
  Bookmark,
  BookmarkCheck,
  ArrowLeft,
  FileText,
  Car,
  AlertTriangle,
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCandidateById } from "@/hooks/useCandidateProfile";
import { useWorkExperience } from "@/hooks/useWorkExperience";
import { useCertificates } from "@/hooks/useCertificates";
import { useMiningRoleCategories } from "@/hooks/useTalentSearch";
import { useShortlists } from "@/hooks/useShortlists";
import { useAuth } from "@/contexts/AuthContext";
import { useProfile } from "@/hooks/useProfile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const AVAILABILITY_COLORS: Record<string, string> = {
  available: "bg-green-500/10 text-green-500 border-green-500/20",
  employed: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  not_looking: "bg-muted text-muted-foreground border-muted",
};

export default function CandidateDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { profile } = useProfile();

  const { data: candidate, isLoading } = useCandidateById(id);
  const { experiences } = useWorkExperience(candidate?.id);
  const { certificates } = useCertificates(candidate?.id);
  const { data: roleCategories } = useMiningRoleCategories();
  const { isShortlisted, addToShortlist, removeFromShortlist } = useShortlists();

  const isVerifiedCompany =
    profile?.business_category === "mining_company" &&
    profile?.verification_status === "verified";

  const isBookmarked = candidate ? isShortlisted(candidate.id) : false;

  const getRoleName = (roleId: string) => {
    return roleCategories?.find((r) => r.id === roleId)?.name || "Unknown Role";
  };

  const handleShortlistToggle = () => {
    if (!candidate) return;
    if (isBookmarked) {
      removeFromShortlist.mutate(candidate.id);
    } else {
      addToShortlist.mutate({ candidateId: candidate.id });
    }
  };

  // Access control
  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <section className="py-20">
            <div className="container mx-auto px-4 lg:px-8 text-center">
              <Lock className="h-16 w-16 text-primary mx-auto mb-6" />
              <h1 className="text-2xl font-bold mb-4">Sign in required</h1>
              <p className="text-muted-foreground mb-8">
                Please sign in as a verified mining company to view candidate profiles.
              </p>
              <Button asChild>
                <Link to="/auth">Sign In</Link>
              </Button>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  if (!isVerifiedCompany) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <section className="py-20">
            <div className="container mx-auto px-4 lg:px-8 max-w-2xl">
              <Alert>
                <Lock className="h-4 w-4" />
                <AlertTitle>Access Restricted</AlertTitle>
                <AlertDescription>
                  Only verified mining companies can view candidate profiles. Please
                  complete your company verification to access the talent database.
                </AlertDescription>
              </Alert>
              <div className="flex gap-4 justify-center mt-8">
                <Button asChild>
                  <Link to="/dashboard/verification">Complete Verification</Link>
                </Button>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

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

  if (!candidate) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <section className="py-20 text-center">
            <h1 className="text-2xl font-bold mb-4">Candidate not found</h1>
            <Button asChild>
              <Link to="/talent">Back to Talent Database</Link>
            </Button>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="container mx-auto px-4 lg:px-8 py-8">
          {/* Back Link */}
          <Link
            to="/talent"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Talent Database
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Header */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    <Avatar className="h-24 w-24 border-4 border-border">
                      <AvatarImage src={candidate.photo_url || undefined} />
                      <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                        CV
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-2xl font-bold">
                          Candidate #{candidate.id.slice(0, 8)}
                        </h1>
                        {candidate.admin_verified && (
                          <Badge className="bg-primary">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge
                          variant="outline"
                          className={AVAILABILITY_COLORS[candidate.availability_status]}
                        >
                          {candidate.availability_status === "available" && "Available"}
                          {candidate.availability_status === "employed" && "Currently Employed"}
                          {candidate.availability_status === "not_looking" && "Not Looking"}
                        </Badge>
                        {candidate.total_mining_experience_years > 0 && (
                          <Badge variant="secondary">
                            <Briefcase className="h-3 w-3 mr-1" />
                            {candidate.total_mining_experience_years} years experience
                          </Badge>
                        )}
                      </div>
                      {candidate.bio && (
                        <p className="text-muted-foreground">{candidate.bio}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Work Experience */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    Work Experience
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {experiences && experiences.length > 0 ? (
                    <div className="space-y-6">
                      {experiences.map((exp) => (
                        <div
                          key={exp.id}
                          className="border-l-2 border-primary/30 pl-4 pb-4 last:pb-0"
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold">{exp.job_title}</h4>
                              <p className="text-muted-foreground">
                                {exp.company_name}
                                {exp.mine_name && ` - ${exp.mine_name}`}
                              </p>
                            </div>
                            {exp.is_current && (
                              <Badge variant="outline" className="bg-green-500/10 text-green-500">
                                Current
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {format(new Date(exp.start_date), "MMM yyyy")} -{" "}
                              {exp.end_date
                                ? format(new Date(exp.end_date), "MMM yyyy")
                                : "Present"}
                            </span>
                            {exp.location && (
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {exp.location}
                              </span>
                            )}
                            {exp.mining_type && (
                              <Badge variant="outline" className="text-xs capitalize">
                                {exp.mining_type.replace("_", " ")}
                              </Badge>
                            )}
                          </div>
                          {exp.duties && (
                            <p className="mt-2 text-sm">{exp.duties}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No work experience added yet.</p>
                  )}
                </CardContent>
              </Card>

              {/* Certificates */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Certificates & Qualifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {certificates && certificates.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {certificates.map((cert) => {
                        const isExpired =
                          cert.expiry_date && new Date(cert.expiry_date) < new Date();
                        return (
                          <div
                            key={cert.id}
                            className="border border-border rounded-lg p-4"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-medium">{cert.certificate_name}</h4>
                              {cert.verification_status === "verified" ? (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              ) : cert.verification_status === "rejected" ? (
                                <XCircle className="h-4 w-4 text-destructive" />
                              ) : (
                                <Clock className="h-4 w-4 text-yellow-500" />
                              )}
                            </div>
                            {cert.issuing_institution && (
                              <p className="text-sm text-muted-foreground">
                                {cert.issuing_institution}
                              </p>
                            )}
                            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                              {cert.issue_date && (
                                <span>
                                  Issued: {format(new Date(cert.issue_date), "MMM yyyy")}
                                </span>
                              )}
                              {cert.expiry_date && (
                                <span className={isExpired ? "text-destructive" : ""}>
                                  {isExpired ? (
                                    <span className="flex items-center gap-1">
                                      <AlertTriangle className="h-3 w-3" />
                                      Expired: {format(new Date(cert.expiry_date), "MMM yyyy")}
                                    </span>
                                  ) : (
                                    `Expires: ${format(new Date(cert.expiry_date), "MMM yyyy")}`
                                  )}
                                </span>
                              )}
                            </div>
                            {cert.file_url && (
                              <Button
                                variant="link"
                                size="sm"
                                className="mt-2 h-auto p-0"
                                asChild
                              >
                                <a
                                  href={cert.file_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <FileText className="h-3 w-3 mr-1" />
                                  View Document
                                </a>
                              </Button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No certificates uploaded yet.</p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Actions */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <Button
                    className="w-full"
                    variant={isBookmarked ? "default" : "outline"}
                    onClick={handleShortlistToggle}
                    disabled={addToShortlist.isPending || removeFromShortlist.isPending}
                  >
                    {isBookmarked ? (
                      <>
                        <BookmarkCheck className="h-4 w-4 mr-2" />
                        Shortlisted
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-4 w-4 mr-2" />
                        Add to Shortlist
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {candidate.contact_number && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{candidate.contact_number}</span>
                    </div>
                  )}
                  {candidate.email && (
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{candidate.email}</span>
                    </div>
                  )}
                  {candidate.physical_address && (
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{candidate.physical_address}</span>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  {candidate.nationality && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Nationality</span>
                      <span>{candidate.nationality}</span>
                    </div>
                  )}
                  {candidate.license_code && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Driver's License</span>
                      <span className="flex items-center gap-1">
                        <Car className="h-3 w-3" />
                        {candidate.license_code}
                      </span>
                    </div>
                  )}
                  {candidate.willing_to_relocate !== null && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Willing to Relocate</span>
                      <span>{candidate.willing_to_relocate ? "Yes" : "No"}</span>
                    </div>
                  )}
                  {candidate.available_from && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Available From</span>
                      <span>{format(new Date(candidate.available_from), "dd MMM yyyy")}</span>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Role Categories */}
              {candidate.role_category_ids && candidate.role_category_ids.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Role Categories</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {candidate.role_category_ids.map((roleId) => (
                        <Badge key={roleId} variant="secondary">
                          {getRoleName(roleId)}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Preferred Locations */}
              {candidate.preferred_locations && candidate.preferred_locations.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Preferred Locations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {candidate.preferred_locations.map((location, i) => (
                        <Badge key={i} variant="outline">
                          <MapPin className="h-3 w-3 mr-1" />
                          {location}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}