import { useParams, Link } from "react-router-dom";
import { format } from "date-fns";
import { useQuery } from "@tanstack/react-query";
import {
  MapPin,
  Loader2,
  Shield,
  ArrowLeft,
  Calendar,
  Wrench,
  Building2,
  Gauge
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useEquipmentListing } from "@/hooks/useEquipment";
import { ContactOwnerButton } from "@/components/ContactOwnerButton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/lib/supabase";

// Define a type for the joined profile data
interface OwnerProfile {
  full_name: string | null;
  company_name: string | null;
  avatar_url: string | null;
  location: string | null;
  verification_status: string;
}

const STATUS_COLORS: Record<string, string> = {
  available: "bg-green-500/10 text-green-500",
  busy: "bg-yellow-500/10 text-yellow-500",
  offline: "bg-muted text-muted-foreground",
};

export default function EquipmentDetail() {
  const { id } = useParams<{ id: string }>();

  const { data: equipment, isLoading } = useEquipmentListing(id || "");

  // Fetch owner profile
  const { data: ownerProfile } = useQuery({
    queryKey: ["profile", equipment?.user_id],
    queryFn: async () => {
      if (!equipment?.user_id) return null;
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", equipment.user_id)
        .maybeSingle();

      if (error) throw error;
      return data as OwnerProfile;
    },
    enabled: !!equipment?.user_id,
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

  if (!equipment) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <div className="container mx-auto px-4 py-12 text-center">
            <h1 className="text-2xl font-bold mb-4">Equipment Not Found</h1>
            <p className="text-muted-foreground mb-6">
              The equipment listing you're looking for doesn't exist or has been removed.
            </p>
            <Link to="/equipment">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Equipment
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
          <Link to="/equipment" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Equipment
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image Gallery */}
              <div className="aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
                {equipment.images && equipment.images.length > 0 ? (
                  <img
                    src={equipment.images[0]}
                    alt={equipment.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-6xl">🚜</span>
                )}
              </div>

              {/* Additional Images */}
              {equipment.images && equipment.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {equipment.images.slice(1, 5).map((img, idx) => (
                    <div key={idx} className="aspect-square bg-muted rounded-lg overflow-hidden">
                      <img src={img} alt={`${equipment.title} ${idx + 2}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}

              {/* Details */}
              <Card>
                <CardContent className="p-6">
                  <h1 className="text-2xl font-bold mb-2">{equipment.title}</h1>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <Badge className={STATUS_COLORS[equipment.availability_status || "available"]}>
                      {equipment.availability_status}
                    </Badge>
                    <Badge variant="secondary">{equipment.equipment_type}</Badge>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground mb-6">
                    <MapPin className="h-4 w-4" />
                    {equipment.location}
                  </div>

                  <Separator className="my-6" />

                  <h2 className="text-lg font-semibold mb-4">Description</h2>
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {equipment.description || "No description provided."}
                  </p>

                  <Separator className="my-6" />

                  <h2 className="text-lg font-semibold mb-4">Specifications</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {equipment.make && (
                      <div className="flex items-center gap-3">
                        <Building2 className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Make</p>
                          <p className="font-medium">{equipment.make}</p>
                        </div>
                      </div>
                    )}
                    {equipment.model && (
                      <div className="flex items-center gap-3">
                        <Wrench className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Model</p>
                          <p className="font-medium">{equipment.model}</p>
                        </div>
                      </div>
                    )}
                    {equipment.year && (
                      <div className="flex items-center gap-3">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Year</p>
                          <p className="font-medium">{equipment.year}</p>
                        </div>
                      </div>
                    )}
                    {equipment.capacity && (
                      <div className="flex items-center gap-3">
                        <Gauge className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Capacity</p>
                          <p className="font-medium">{equipment.capacity}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Pricing Card */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Pricing</h2>
                  <div className="space-y-3">
                    {equipment.price_hourly && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Hourly Rate</span>
                        <span className="font-semibold text-primary">R{equipment.price_hourly.toLocaleString()}</span>
                      </div>
                    )}
                    {equipment.price_daily && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Daily Rate</span>
                        <span className="font-semibold text-primary">R{equipment.price_daily.toLocaleString()}</span>
                      </div>
                    )}
                    {equipment.price_monthly && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monthly Rate</span>
                        <span className="font-semibold text-primary">R{equipment.price_monthly.toLocaleString()}</span>
                      </div>
                    )}
                    {!equipment.price_hourly && !equipment.price_daily && !equipment.price_monthly && (
                      <p className="text-muted-foreground">Contact for pricing</p>
                    )}
                  </div>

                  <Separator className="my-6" />

                  <ContactOwnerButton
                    ownerId={equipment.user_id}
                    ownerName={ownerProfile?.full_name || ownerProfile?.company_name || undefined}
                    listingTitle={equipment.title}
                    listingType="equipment"
                    className="w-full"
                  />
                </CardContent>
              </Card>

              {/* Owner Card */}
              {ownerProfile && (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-lg font-semibold mb-4">Listed By</h2>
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
                        <Shield className="mr-1 h-3 w-3" />
                        Verified Owner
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
                      <span>{format(new Date(equipment.created_at || new Date()), "MMM d, yyyy")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Updated</span>
                      <span>{format(new Date(equipment.updated_at || new Date()), "MMM d, yyyy")}</span>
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