import { useState } from "react";
import { format } from "date-fns";
import {
  Loader2,
  Plus,
  Award,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Trash2,
  Upload,
  AlertTriangle,
} from "lucide-react";

import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useCandidateProfile } from "@/hooks/useCandidateProfile";
import { useCertificates, CERTIFICATE_TYPES } from "@/hooks/useCertificates";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

export default function DashboardCertificates() {
  const { user } = useAuth();
  const { candidateProfile, isLoading: profileLoading } = useCandidateProfile();
  const { certificates, isLoading, addCertificate, deleteCertificate } = useCertificates(
    candidateProfile?.id
  );

  const [dialogOpen, setDialogOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    certificate_name: "",
    certificate_type: "",
    issuing_institution: "",
    issue_date: "",
    expiry_date: "",
    file_url: "",
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user?.id) return;

    setUploading(true);
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("candidate-documents")
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from("candidate-documents").getPublicUrl(fileName);
      setFormData((prev) => ({ ...prev, file_url: data.publicUrl }));
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateProfile?.id) return;

    await addCertificate.mutateAsync({
      candidate_id: candidateProfile.id,
      certificate_name: formData.certificate_name,
      certificate_type: formData.certificate_type,
      issuing_institution: formData.issuing_institution || null,
      issue_date: formData.issue_date || null,
      expiry_date: formData.expiry_date || null,
      file_url: formData.file_url || null,
    });

    setDialogOpen(false);
    setFormData({
      certificate_name: "",
      certificate_type: "",
      issuing_institution: "",
      issue_date: "",
      expiry_date: "",
      file_url: "",
    });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this certificate?")) {
      await deleteCertificate.mutateAsync(id);
    }
  };

  if (profileLoading || isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  if (!candidateProfile) {
    return (
      <DashboardLayout>
        <Card>
          <CardContent className="py-10 text-center">
            <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-lg font-semibold mb-2">Complete Your Profile First</h2>
            <p className="text-muted-foreground mb-4">
              Please create your candidate profile before adding certificates.
            </p>
            <Button asChild>
              <a href="/dashboard/candidate-profile">Create Profile</a>
            </Button>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Award className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">Certificates & Qualifications</h1>
              <p className="text-muted-foreground">Upload your mining certifications</p>
            </div>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Certificate
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Add Certificate</DialogTitle>
                <DialogDescription>
                  Upload a new certificate or qualification
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="certificate_type">Certificate Type *</Label>
                  <Select
                    value={formData.certificate_type}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, certificate_type: value }))
                    }
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {CERTIFICATE_TYPES.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="certificate_name">Certificate Name *</Label>
                  <Input
                    id="certificate_name"
                    value={formData.certificate_name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, certificate_name: e.target.value }))
                    }
                    placeholder="e.g., LHD Operator Certificate"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="issuing_institution">Issuing Institution</Label>
                  <Input
                    id="issuing_institution"
                    value={formData.issuing_institution}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, issuing_institution: e.target.value }))
                    }
                    placeholder="e.g., Mining Qualifications Authority"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="issue_date">Issue Date</Label>
                    <Input
                      id="issue_date"
                      type="date"
                      value={formData.issue_date}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, issue_date: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expiry_date">Expiry Date</Label>
                    <Input
                      id="expiry_date"
                      type="date"
                      value={formData.expiry_date}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, expiry_date: e.target.value }))
                      }
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Upload Document (PDF/JPG)</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                    {formData.file_url ? (
                      <div className="flex items-center justify-center gap-2 text-green-600">
                        <CheckCircle className="h-5 w-5" />
                        <span>Document uploaded</span>
                      </div>
                    ) : (
                      <>
                        <Input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={handleFileUpload}
                          disabled={uploading}
                          className="hidden"
                          id="file-upload"
                        />
                        <label htmlFor="file-upload" className="cursor-pointer">
                          {uploading ? (
                            <div className="flex items-center justify-center gap-2">
                              <Loader2 className="h-5 w-5 animate-spin" />
                              <span>Uploading...</span>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center gap-2">
                              <Upload className="h-8 w-8 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">
                                Click to upload document
                              </span>
                            </div>
                          )}
                        </label>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={addCertificate.isPending}>
                    {addCertificate.isPending && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    Add Certificate
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {certificates && certificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certificates.map((cert) => {
              const isExpired = cert.expiry_date && new Date(cert.expiry_date) < new Date();
              const statusIcon = {
                verified: <CheckCircle className="h-4 w-4 text-green-500" />,
                rejected: <XCircle className="h-4 w-4 text-destructive" />,
                pending: <Clock className="h-4 w-4 text-yellow-500" />,
              };

              return (
                <Card key={cert.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{cert.certificate_name}</h3>
                          {statusIcon[cert.verification_status]}
                        </div>
                        <Badge variant="outline" className="mt-1">
                          {CERTIFICATE_TYPES.find((t) => t.value === cert.certificate_type)
                            ?.label || cert.certificate_type}
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(cert.id)}
                        disabled={deleteCertificate.isPending}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                    {cert.issuing_institution && (
                      <p className="text-sm text-muted-foreground">{cert.issuing_institution}</p>
                    )}
                    <div className="flex flex-wrap gap-3 mt-3 text-xs text-muted-foreground">
                      {cert.issue_date && (
                        <span>Issued: {format(new Date(cert.issue_date), "MMM yyyy")}</span>
                      )}
                      {cert.expiry_date && (
                        <span className={isExpired ? "text-destructive flex items-center gap-1" : ""}>
                          {isExpired && <AlertTriangle className="h-3 w-3" />}
                          Expires: {format(new Date(cert.expiry_date), "MMM yyyy")}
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
                        <a href={cert.file_url} target="_blank" rel="noopener noreferrer">
                          <FileText className="h-3 w-3 mr-1" />
                          View Document
                        </a>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="py-10 text-center">
              <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-lg font-semibold mb-2">No Certificates Yet</h2>
              <p className="text-muted-foreground mb-4">
                Upload your mining qualifications and certifications.
              </p>
              <Button onClick={() => setDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add First Certificate
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}