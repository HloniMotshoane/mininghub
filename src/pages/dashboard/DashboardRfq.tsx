import { Link } from "react-router-dom";
import { format } from "date-fns";
import {
  Plus,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  type LucideIcon
} from "lucide-react";

import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useMyRfqRequests } from "@/hooks/useRfq";
import { useProfile } from "@/hooks/useProfile";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// Interface for RFQ data shape
interface Rfq {
  id: string;
  status: string;
  title: string;
  description: string | null;
  budget_min: number | null;
  budget_max: number | null;
  deadline: string | null;
  delivery_location?: string | null;
  category?: string | null;
}

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: LucideIcon }> = {
  draft: { label: "Draft", variant: "secondary", icon: FileText },
  open: { label: "Open", variant: "default", icon: Clock },
  closed: { label: "Closed", variant: "outline", icon: XCircle },
  awarded: { label: "Awarded", variant: "default", icon: CheckCircle },
  cancelled: { label: "Cancelled", variant: "destructive", icon: XCircle },
};

export default function DashboardRfq() {
  // Cast hook return to expected type
  const { data, isLoading } = useMyRfqRequests();
  const rfqs = data as unknown as Rfq[] | undefined;

  const { profile } = useProfile();

  const isVerified = profile?.verification_status === "verified";

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Request for Quotations</h1>
            <p className="text-muted-foreground">Manage your RFQ submissions.</p>
          </div>
          {isVerified ? (
            <Button asChild>
              <Link to="/dashboard/rfq/new">
                <Plus className="mr-2 h-4 w-4" />
                Create RFQ
              </Link>
            </Button>
          ) : (
            <Button disabled variant="secondary">
              <Plus className="mr-2 h-4 w-4" />
              Create RFQ
            </Button>
          )}
        </div>

        {!isVerified && (
          <Alert variant="destructive" className="border-amber-500/50 bg-amber-500/10">
            <ShieldAlert className="h-4 w-4" />
            <AlertTitle>Verification Required</AlertTitle>
            <AlertDescription>
              Only verified users can submit RFQs. Please complete your{" "}
              <Link to="/dashboard/verification" className="underline font-medium">
                account verification
              </Link>{" "}
              to access this feature.
            </AlertDescription>
          </Alert>
        )}

        {isVerified && (
          <Alert className="border-green-500/50 bg-green-500/10">
            <ShieldCheck className="h-4 w-4 text-green-500" />
            <AlertTitle className="text-green-600">Verified Account</AlertTitle>
            <AlertDescription className="text-green-600/80">
              Your account is verified. You can create and manage RFQs.
            </AlertDescription>
          </Alert>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : rfqs && rfqs.length > 0 ? (
          <div className="grid gap-4">
            {rfqs.map((rfq) => {
              const status = statusConfig[rfq.status || "draft"];
              const StatusIcon = status.icon;
              return (
                <Card key={rfq.id} className="hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge variant={status.variant} className="gap-1">
                            <StatusIcon className="h-3 w-3" />
                            {status.label}
                          </Badge>
                          {rfq.category && <Badge variant="outline">{rfq.category}</Badge>}
                        </div>
                        <h3 className="font-semibold text-lg">{rfq.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {rfq.description || "No description provided."}
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          {rfq.deadline && (
                            <span>Deadline: {format(new Date(rfq.deadline), "MMM d, yyyy")}</span>
                          )}
                          {rfq.budget_min && rfq.budget_max && (
                            <span>Budget: R{rfq.budget_min.toLocaleString()} - R{rfq.budget_max.toLocaleString()}</span>
                          )}
                          {rfq.delivery_location && <span>Location: {rfq.delivery_location}</span>}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link to={`/dashboard/rfq/${rfq.id}`}>View Details</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="font-semibold text-lg mb-2">No RFQs yet</h3>
              <p className="text-muted-foreground text-center mb-4">
                {isVerified
                  ? "Create your first Request for Quotation to start receiving quotes from suppliers."
                  : "Complete your verification to start creating RFQs."}
              </p>
              {isVerified ? (
                <Button asChild>
                  <Link to="/dashboard/rfq/new">
                    <Plus className="mr-2 h-4 w-4" />
                    Create RFQ
                  </Link>
                </Button>
              ) : (
                <Button asChild>
                  <Link to="/dashboard/verification">Complete Verification</Link>
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}