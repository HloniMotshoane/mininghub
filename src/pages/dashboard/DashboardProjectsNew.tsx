import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";

import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import {
  useCreateProject,
  type AfricanRegion,
  type FieldType
} from "@/hooks/useProjects";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const AFRICAN_REGIONS: { value: AfricanRegion; label: string }[] = [
  { value: "southern_africa", label: "Southern Africa" },
  { value: "northern_africa", label: "Northern Africa" },
  { value: "eastern_africa", label: "Eastern Africa" },
  { value: "western_africa", label: "Western Africa" },
  { value: "central_africa", label: "Central Africa" },
];

const FIELD_TYPES: { value: FieldType; label: string }[] = [
  { value: "greenfield", label: "Greenfield (New/Undeveloped)" },
  { value: "brownfield", label: "Brownfield (Existing/Expansion)" },
];

export default function DashboardProjectsNew() {
  const navigate = useNavigate();
  const createProject = useCreateProject();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    project_type: "tender",
    location: "",
    african_region: "",
    field_type: "",
    budget_min: "",
    budget_max: "",
    deadline: "",
    contact_email: "",
    contact_phone: "",
  });

  const [isAuthentic, setIsAuthentic] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthentic) {
      return;
    }

    await createProject.mutateAsync({
      title: formData.title,
      description: formData.description || null,
      project_type: formData.project_type,
      location: formData.location,
      // Fix: Cast the string state to the specific union types or null
      african_region: (formData.african_region as AfricanRegion) || null,
      field_type: (formData.field_type as FieldType) || null,
      budget_min: formData.budget_min ? parseFloat(formData.budget_min) : null,
      budget_max: formData.budget_max ? parseFloat(formData.budget_max) : null,
      deadline: formData.deadline || null,
      contact_email: formData.contact_email || null,
      contact_phone: formData.contact_phone || null,
      status: "open",
      required_equipment: [],
      required_services: [],
      is_authentic_confirmed: true,
      dra_verification_status: "unverified",
    });

    navigate("/dashboard/projects");
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Post Project</h1>
            <p className="text-muted-foreground">Create a new mining opportunity.</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Project Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="title">Project Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Underground Mining Development Project"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="project_type">Project Type *</Label>
                  <Select
                    value={formData.project_type}
                    onValueChange={(value) => setFormData({ ...formData, project_type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tender">Tender</SelectItem>
                      <SelectItem value="subcontracting">Subcontracting</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                      <SelectItem value="job">Job Opportunity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="field_type">Field Type</Label>
                  <Select
                    value={formData.field_type}
                    onValueChange={(value) => setFormData({ ...formData, field_type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select field type" />
                    </SelectTrigger>
                    <SelectContent>
                      {FIELD_TYPES.map((ft) => (
                        <SelectItem key={ft.value} value={ft.value}>
                          {ft.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="african_region">African Region *</Label>
                  <Select
                    value={formData.african_region}
                    onValueChange={(value) => setFormData({ ...formData, african_region: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      {AFRICAN_REGIONS.map((region) => (
                        <SelectItem key={region.value} value={region.value}>
                          {region.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Specific Location *</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g., Rustenburg, North West"
                    required
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the project requirements, scope, and any specific needs..."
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
                  <Label htmlFor="deadline">Deadline</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  />
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h3 className="font-medium mb-4">Contact Information (Optional)</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact_email">Contact Email</Label>
                    <Input
                      id="contact_email"
                      type="email"
                      value={formData.contact_email}
                      onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
                      placeholder="projects@company.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact_phone">Contact Phone</Label>
                    <Input
                      id="contact_phone"
                      type="tel"
                      value={formData.contact_phone}
                      onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
                      placeholder="+27 12 345 6789"
                    />
                  </div>
                </div>
              </div>

              {/* Authenticity Confirmation */}
              <div className="border-t border-border pt-6">
                <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <ShieldCheck className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-sm">Project Authenticity Confirmation</h4>
                      <p className="text-sm text-muted-foreground">
                        All projects on OreX must be real and legitimate. Fake or placeholder projects are not permitted.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="authentic"
                        checked={isAuthentic}
                        onCheckedChange={(checked) => setIsAuthentic(checked === true)}
                      />
                      <Label htmlFor="authentic" className="text-sm font-normal cursor-pointer">
                        I confirm this is a real mining project with genuine intent (seeking investment, services, partnerships, or contractors)
                      </Label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => navigate(-1)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={createProject.isPending || !isAuthentic}>
                  {createProject.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Post Project
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}