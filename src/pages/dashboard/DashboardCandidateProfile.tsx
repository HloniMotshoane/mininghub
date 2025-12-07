import { useState, useEffect } from "react";
import { Loader2, Save, User } from "lucide-react";

import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useCandidateProfile } from "@/hooks/useCandidateProfile";
import { useMiningRoleCategories, type MiningRoleCategory } from "@/hooks/useTalentSearch";
import { useAuth } from "@/contexts/AuthContext";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardCandidateProfile() {
  const { user } = useAuth();
  const { candidateProfile, isLoading, createCandidateProfile, updateCandidateProfile } =
    useCandidateProfile();
  const { data: roleCategories } = useMiningRoleCategories();

  const [formData, setFormData] = useState({
    id_number: "",
    passport_number: "",
    nationality: "",
    contact_number: "",
    email: "",
    physical_address: "",
    emergency_contact_name: "",
    emergency_contact_number: "",
    bio: "",
    role_category_ids: [] as string[],
    availability_status: "available" as "available" | "employed" | "not_looking",
    available_from: "",
    preferred_locations: [] as string[],
    willing_to_relocate: false,
    license_code: "",
  });

  const [locationInput, setLocationInput] = useState("");

  useEffect(() => {
    if (candidateProfile) {
      setFormData({
        id_number: candidateProfile.id_number || "",
        passport_number: candidateProfile.passport_number || "",
        nationality: candidateProfile.nationality || "",
        contact_number: candidateProfile.contact_number || "",
        email: candidateProfile.email || user?.email || "",
        physical_address: candidateProfile.physical_address || "",
        emergency_contact_name: candidateProfile.emergency_contact_name || "",
        emergency_contact_number: candidateProfile.emergency_contact_number || "",
        bio: candidateProfile.bio || "",
        role_category_ids: candidateProfile.role_category_ids || [],
        availability_status: candidateProfile.availability_status || "available",
        available_from: candidateProfile.available_from || "",
        preferred_locations: candidateProfile.preferred_locations || [],
        willing_to_relocate: candidateProfile.willing_to_relocate || false,
        license_code: candidateProfile.license_code || "",
      });
    } else if (user?.email) {
      setFormData((prev) => ({ ...prev, email: user.email || "" }));
    }
  }, [candidateProfile, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (candidateProfile) {
      updateCandidateProfile.mutate(formData);
    } else {
      createCandidateProfile.mutate(formData);
    }
  };

  const handleRoleCategoryToggle = (roleId: string) => {
    setFormData((prev) => ({
      ...prev,
      role_category_ids: prev.role_category_ids.includes(roleId)
        ? prev.role_category_ids.filter((id) => id !== roleId)
        : [...prev.role_category_ids, roleId],
    }));
  };

  const handleAddLocation = () => {
    if (locationInput.trim() && !formData.preferred_locations.includes(locationInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        preferred_locations: [...prev.preferred_locations, locationInput.trim()],
      }));
      setLocationInput("");
    }
  };

  const handleRemoveLocation = (location: string) => {
    setFormData((prev) => ({
      ...prev,
      preferred_locations: prev.preferred_locations.filter((l) => l !== location),
    }));
  };

  // Group categories safely
  const groupedCategories = roleCategories?.reduce((acc, cat) => {
    const group = cat.category_group || "Other";
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push(cat);
    return acc;
  }, {} as Record<string, MiningRoleCategory[]>);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <div className="flex items-center gap-3 mb-6">
          <User className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-2xl font-bold">Candidate Profile</h1>
            <p className="text-muted-foreground">
              Complete your mining CV to be visible to verified employers
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Your basic contact and identification details</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="id_number">ID Number</Label>
                <Input
                  id="id_number"
                  value={formData.id_number}
                  onChange={(e) => setFormData((prev) => ({ ...prev, id_number: e.target.value }))}
                  placeholder="South African ID number"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="passport_number">Passport Number (if applicable)</Label>
                <Input
                  id="passport_number"
                  value={formData.passport_number}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, passport_number: e.target.value }))
                  }
                  placeholder="For foreign workers"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nationality">Nationality</Label>
                <Input
                  id="nationality"
                  value={formData.nationality}
                  onChange={(e) => setFormData((prev) => ({ ...prev, nationality: e.target.value }))}
                  placeholder="e.g., South African"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact_number">Contact Number *</Label>
                <Input
                  id="contact_number"
                  value={formData.contact_number}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, contact_number: e.target.value }))
                  }
                  placeholder="+27 xx xxx xxxx"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="license_code">Driver's License Code</Label>
                <Select
                  value={formData.license_code}
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, license_code: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select license code" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="A">Code A (Motorcycle)</SelectItem>
                    <SelectItem value="B">Code B (Light Motor Vehicle)</SelectItem>
                    <SelectItem value="C1">Code C1 (Heavy Vehicle)</SelectItem>
                    <SelectItem value="C">Code C (Extra Heavy Vehicle)</SelectItem>
                    <SelectItem value="EC1">Code EC1 (Articulated)</SelectItem>
                    <SelectItem value="EC">Code EC (Extra Heavy Articulated)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="physical_address">Physical Address</Label>
                <Input
                  id="physical_address"
                  value={formData.physical_address}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, physical_address: e.target.value }))
                  }
                  placeholder="Street address, City, Province"
                />
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Emergency Contact</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="emergency_contact_name">Emergency Contact Name</Label>
                <Input
                  id="emergency_contact_name"
                  value={formData.emergency_contact_name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, emergency_contact_name: e.target.value }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergency_contact_number">Emergency Contact Number</Label>
                <Input
                  id="emergency_contact_number"
                  value={formData.emergency_contact_number}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, emergency_contact_number: e.target.value }))
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* Role Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Mining Role Categories</CardTitle>
              <CardDescription>Select all roles that match your skills and experience</CardDescription>
            </CardHeader>
            <CardContent>
              {groupedCategories &&
                Object.entries(groupedCategories).map(([group, categories]) => (
                  <div key={group} className="mb-6 last:mb-0">
                    <h4 className="font-semibold text-sm text-muted-foreground mb-3">{group}</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {categories.map((cat) => (
                        <div key={cat.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={cat.id}
                            checked={formData.role_category_ids.includes(cat.id)}
                            onCheckedChange={() => handleRoleCategoryToggle(cat.id)}
                          />
                          <Label htmlFor={cat.id} className="text-sm font-normal cursor-pointer">
                            {cat.name}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </CardContent>
          </Card>

          {/* Availability & Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Availability & Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Availability Status</Label>
                  <Select
                    value={formData.availability_status}
                    onValueChange={(value: "available" | "employed" | "not_looking") =>
                      setFormData((prev) => ({ ...prev, availability_status: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Available for Work</SelectItem>
                      <SelectItem value="employed">Currently Employed</SelectItem>
                      <SelectItem value="not_looking">Not Looking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="available_from">Available From</Label>
                  <Input
                    id="available_from"
                    type="date"
                    value={formData.available_from}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, available_from: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Preferred Work Locations</Label>
                <div className="flex gap-2">
                  <Input
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    placeholder="e.g., Gauteng, Limpopo"
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddLocation())}
                  />
                  <Button type="button" variant="outline" onClick={handleAddLocation}>
                    Add
                  </Button>
                </div>
                {formData.preferred_locations.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.preferred_locations.map((location) => (
                      <span
                        key={location}
                        className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm flex items-center gap-2"
                      >
                        {location}
                        <button
                          type="button"
                          onClick={() => handleRemoveLocation(location)}
                          className="hover:text-destructive"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="willing_to_relocate"
                  checked={formData.willing_to_relocate}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, willing_to_relocate: checked === true }))
                  }
                />
                <Label htmlFor="willing_to_relocate" className="font-normal cursor-pointer">
                  I am willing to relocate for work
                </Label>
              </div>
            </CardContent>
          </Card>

          {/* Bio */}
          <Card>
            <CardHeader>
              <CardTitle>Professional Summary</CardTitle>
              <CardDescription>Brief summary of your mining experience and goals</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={formData.bio}
                onChange={(e) => setFormData((prev) => ({ ...prev, bio: e.target.value }))}
                placeholder="Describe your mining experience, key skills, and career objectives..."
                rows={4}
              />
            </CardContent>
          </Card>

          <Button
            type="submit"
            size="lg"
            disabled={createCandidateProfile.isPending || updateCandidateProfile.isPending}
          >
            {(createCandidateProfile.isPending || updateCandidateProfile.isPending) && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            <Save className="mr-2 h-4 w-4" />
            {candidateProfile ? "Update Profile" : "Create Profile"}
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
}