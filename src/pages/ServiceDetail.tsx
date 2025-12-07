import { useParams, Link } from "react-router-dom";
import { format } from "date-fns";
import { useQuery } from "@tanstack/react-query";
import {
  MapPin,
  Loader2,
  Shield,
  ArrowLeft,
  Clock,
  DollarSign
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useServiceListing } from "@/hooks/useServices";
import { ContactOwnerButton } from "@/components/ContactOwnerButton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/lib/supabase";

// Define shape of owner profile for type safety
interface OwnerProfile {
  full_name: string | null;
  company_name: string | null;
  avatar_url: string | null;
  location: string | null;
  bio: string | null;
  verification_status: string;
}

export default function ServiceDetail() {
  const { id } = useParams<{ id: string }>();

  const { data: service, isLoading } = useServiceListing(id || "");

  // Fetch owner profile
  const { data: ownerProfile } = useQuery({
    queryKey: ["profile", service?.user_id],
    queryFn: async () => {
      if (!service?.user_id) return null;
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", service.user_id)
        .maybeSingle();

      if (error) throw error;
      return data as OwnerProfile;
    },
    enabled: !!service?.user_id,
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

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <div className="container mx-auto px-4 py-12 text-center">
            <h1 className="text-2xl font-bold mb-4">Service Not Found</h1>
            <p className="text-muted-foreground mb-6">
              The service listing you're looking for doesn't exist or has been removed.
            </p>
            <Link to="/services">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Services
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <Link to="/services" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Services
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <Badge variant="secondary">{service.service_type}</Badge>
                  </div>

                  <h1 className="text-2xl font-bold mb-4">{service.title}</h1>

                  <div className="flex items-center gap-2 text-muted-foreground mb-6">
                    <MapPin className="h-4 w-4" />
                    {service.location}
                  </div>

                  <Separator className="my-6" />

                  <h2 className="text-lg font-semibold mb-4">Service Description</h2>
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {service.description || "No description provided."}
                  </p>

                  <Separator className="my-6" />

                  <h2 className="text-lg font-semibold mb-4">Service Details</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <DollarSign className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Pricing</p>
                        <p className="font-medium">{service.price_description || "Contact for pricing"}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Availability</p>
                        <p className="font-medium">{service.availability || "Available"}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Interested in this service?</h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Contact the service provider to discuss your requirements and get a quote.
                  </p>

                  <ContactOwnerButton
                    ownerId={service.user_id}
                    ownerName={ownerProfile?.full_name || ownerProfile?.company_name || undefined}
                    listingTitle={service.title}
                    listingType="service"
                    className="w-full"
                  />
                </CardContent>
              </Card>

              {/* Provider Card */}
              {ownerProfile && (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-semibold mb-4">Service Provider</h2>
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
                    {ownerProfile.bio && (
                      <p className="text-sm text-muted-foreground mt-4 line-clamp-3">
                        {ownerProfile.bio}
                      </p>
                    )}
                    {ownerProfile.verification_status === "verified" && (
                      <Badge variant="outline" className="mt-4 text-green-500 border-green-500/30">
                        <Shield className="mr-1 h-3 w-3" />
                        Verified Provider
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
                      <span className="text-muted-foreground">Listed</span>
                      <span>{format(new Date(service.created_at || new Date()), "MMM d, yyyy")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Updated</span>
                      <span>{format(new Date(service.updated_at || new Date()), "MMM d, yyyy")}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}