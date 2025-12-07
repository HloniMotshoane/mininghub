import { useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, Lock, UserSearch } from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CandidateCard } from "@/components/talent/CandidateCard";
import { TalentSearchFilters } from "@/components/talent/TalentSearchFilters";
import { useTalentSearch, type TalentSearchFilters as Filters } from "@/hooks/useTalentSearch";
import { useAuth } from "@/contexts/AuthContext";
import { useProfile } from "@/hooks/useProfile";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Talent() {
  const { user } = useAuth();
  const { profile } = useProfile();
  const [filters, setFilters] = useState<Filters>({});

  const isVerifiedCompany =
    profile?.business_category === "mining_company" &&
    profile?.verification_status === "verified";

  const { data: candidates, isLoading } = useTalentSearch(filters);

  // If not logged in, show login prompt
  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <section className="py-20 bg-gradient-to-b from-background to-muted/30">
            <div className="container mx-auto px-4 lg:px-8 text-center">
              <div className="max-w-2xl mx-auto">
                <Lock className="h-16 w-16 text-primary mx-auto mb-6" />
                <h1 className="text-4xl font-bold mb-4">
                  Mining Talent Database
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Access our database of qualified mining professionals. Sign in as a
                  verified mining company to browse CVs and shortlist candidates.
                </p>
                <div className="flex gap-4 justify-center">
                  <Button asChild>
                    <Link to="/auth">Sign In</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link to="/auth?mode=signup">Create Account</Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  // If logged in but not verified company
  if (!isVerifiedCompany) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <section className="py-20 bg-gradient-to-b from-background to-muted/30">
            <div className="container mx-auto px-4 lg:px-8">
              <div className="max-w-2xl mx-auto text-center">
                <Lock className="h-16 w-16 text-primary mx-auto mb-6" />
                <h1 className="text-4xl font-bold mb-4">
                  Mining Talent Database
                </h1>
                <Alert className="text-left mb-8">
                  <AlertTitle>Access Restricted</AlertTitle>
                  <AlertDescription>
                    Only verified mining companies can access the talent database. Please
                    ensure your account is registered as a mining company and complete
                    verification to browse candidate CVs.
                  </AlertDescription>
                </Alert>
                <div className="flex gap-4 justify-center">
                  <Button asChild>
                    <Link to="/dashboard/verification">Complete Verification</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link to="/dashboard/settings">Update Profile</Link>
                  </Button>
                </div>
              </div>
            </div>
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
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-background to-muted/30 border-b border-border">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex items-center gap-4 mb-4">
              <UserSearch className="h-10 w-10 text-primary" />
              <h1 className="text-4xl font-bold">Mining Talent Database</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Browse verified mining professionals. Search by role, experience, location,
              and certifications.
            </p>
          </div>
        </section>

        {/* Search Results */}
        <section className="py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              <aside className="lg:col-span-1">
                <TalentSearchFilters filters={filters} onChange={setFilters} />
              </aside>

              {/* Results */}
              <div className="lg:col-span-3">
                {isLoading ? (
                  <div className="flex items-center justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : candidates && candidates.length > 0 ? (
                  <>
                    <p className="text-sm text-muted-foreground mb-6">
                      Showing {candidates.length} candidate{candidates.length !== 1 && "s"}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {candidates.map((candidate) => (
                        <CandidateCard key={candidate.id} candidate={candidate} />
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-20">
                    <UserSearch className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No candidates found</h3>
                    <p className="text-muted-foreground">
                      Try adjusting your filters to see more results.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}