import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Loader2, ShieldAlert, ShieldCheck } from "lucide-react";

import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useCreateRfq } from "@/hooks/useRfq";
import { useProfile } from "@/hooks/useProfile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CATEGORIES = [
  "Heavy Equipment",
  "Spare Parts",
  "Safety Equipment",
  "Mining Tools",
  "Transportation",
  "Electrical Equipment",
  "Drilling Equipment",
  "Processing Equipment",
  "Laboratory Equipment",
  "Other",
];

export default function DashboardRfqNew() {
  const navigate = useNavigate();
  const createRfq = useCreateRfq();
  const { profile } = useProfile();

  const isVerified = profile?.verification_status === "verified";

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    quantity: "",
    budget_min: "",
    budget_max: "",
    submission_deadline: "",
    delivery_deadline: "",
    delivery_location: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isVerified) {
      return;
    }

    await createRfq.mutateAsync({
      title: formData.title,
      description: formData.description || null,
      // The API expects specific budget fields that match your table schema
      budget_min: formData.budget_min ? parseFloat(formData.budget_min) : null,
      budget_max: formData.budget_max ? parseFloat(formData.budget_max) : null,
      deadline: formData.submission_deadline || null,
      // Add custom data handling for category/quantity if your table supports it, 
      // otherwise map them to description or custom JSON fields
    });

    navigate("/dashboard/rfq");
  };

  if (!isVerified) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Create RFQ</h1>
              <p className="text-muted-foreground">Submit a Request for Quotation.</p>
            </div>
          </div>

          <Alert variant="destructive" className="border-amber-500/50 bg-amber-500/10">
            <ShieldAlert className="h-4 w-4" />
            <AlertTitle>Verification Required</AlertTitle>
            <AlertDescription>
              Only verified users can submit RFQs. This ensures the integrity and trustworthiness of all quotation requests on our platform.
            </AlertDescription>
          </Alert>

          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <ShieldAlert className="h-16 w-16 text-amber-500 mb-4" />
              <h3 className="font-semibold text-xl mb-2">Account Not Verified</h3>
              <p className="text-muted-foreground text-center mb-6 max-w-md">
                To protect our suppliers and ensure quality requests, RFQ submission is only available to verified members. Please complete your account verification to access this feature.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => navigate(-1)}>
                  Go Back
                </Button>
                <Button asChild>
                  <Link to="/dashboard/verification">Complete Verification</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Create RFQ</h1>
            <p className="text-muted-foreground">Submit a Request for Quotation.</p>
          </div>
        </div>

        <Alert className="border-green-500/50 bg-green-500/10">
          <ShieldCheck className="h-4 w-4 text-green-500" />
          <AlertTitle className="text-green-600">Verified Account</AlertTitle>
          <AlertDescription className="text-green-600/80">
            Your account is verified. Your RFQ will be visible to all verified suppliers.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle>RFQ Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="title">RFQ Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Mining Truck Spare Parts Required"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    placeholder="e.g., 50 units"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe what you're looking for, specifications, quality requirements..."
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget_min">Budget Min (R)</Label>
                  <Input
                    id="budget_min"
                    type="number"
                    value={formData.budget_min}
                    onChange={(e) => setFormData({ ...formData, budget_min: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget_max">Budget Max (R)</Label>
                  <Input
                    id="budget_max"
                    type="number"
                    value={formData.budget_max}
                    onChange={(e) => setFormData({ ...formData, budget_max: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="submission_deadline">Submission Deadline *</Label>
                  <Input
                    id="submission_deadline"
                    type="date"
                    value={formData.submission_deadline}
                    onChange={(e) => setFormData({ ...formData, submission_deadline: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="delivery_deadline">Delivery Deadline</Label>
                  <Input
                    id="delivery_deadline"
                    type="date"
                    value={formData.delivery_deadline}
                    onChange={(e) => setFormData({ ...formData, delivery_deadline: e.target.value })}
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="delivery_location">Delivery Location</Label>
                  <Input
                    id="delivery_location"
                    value={formData.delivery_location}
                    onChange={(e) => setFormData({ ...formData, delivery_location: e.target.value })}
                    placeholder="e.g., Johannesburg, Gauteng"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <Button type="button" variant="outline" onClick={() => navigate(-1)}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createRfq.isPending || !formData.title || !formData.category || !formData.submission_deadline}
                >
                  {createRfq.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Submit RFQ
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}