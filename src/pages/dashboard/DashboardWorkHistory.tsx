import { useState } from "react";
import { Shield, Upload, Check, Clock, X, FileText, Loader2, type LucideIcon } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useProfile } from "@/hooks/useProfile";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface DocumentType {
  id: string;
  label: string;
  description: string;
}

interface VerificationDocument {
  id: string;
  user_id: string;
  document_type: string;
  file_url: string;
  file_name: string;
  status: "pending" | "verified" | "rejected";
  admin_notes?: string;
  uploaded_at: string;
}

const DOCUMENT_TYPES: DocumentType[] = [
  { id: "company_registration", label: "Company Registration (CIPC)", description: "Your company registration certificate" },
  { id: "director_id", label: "Director/Owner ID", description: "Valid ID document of the director or owner" },
  { id: "proof_of_address", label: "Proof of Address", description: "Recent utility bill or bank statement" },
  { id: "safety_documentation", label: "Safety Documentation", description: "Health and safety compliance documents" },
];



export default function DashboardVerification() {
  const { user } = useAuth();
  const { profile } = useProfile();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [uploading, setUploading] = useState<string | null>(null);

  const { data: documents, isLoading } = useQuery({
    queryKey: ["verification-documents", user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      const { data, error } = await supabase
        .from("verification_documents")
        .select("*")
        .eq("user_id", user.id)
        .order("uploaded_at", { ascending: false });

      if (error) throw error;
      return data as VerificationDocument[];
    },
    enabled: !!user?.id,
  });

  const uploadDocument = useMutation({
    mutationFn: async ({ file, documentType }: { file: File; documentType: string }) => {
      if (!user?.id) throw new Error("Not authenticated");

      const fileExt = file.name.split(".").pop();
      const fileName = `${user.id}/${documentType}_${Date.now()}.${fileExt}`;

      // Upload file to storage
      const { error: uploadError } = await supabase.storage
        .from("verification-documents")
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from("verification-documents")
        .getPublicUrl(fileName);

      // Create document record
      const { error: insertError } = await supabase
        .from("verification_documents")
        .insert({
          user_id: user.id,
          document_type: documentType,
          file_url: publicUrl,
          file_name: file.name,
          status: "pending",
        });

      if (insertError) throw insertError;

      // Update profile verification status to pending if currently unverified
      if (profile?.verification_status === "unverified") {
        await supabase
          .from("profiles")
          .update({ verification_status: "pending" })
          .eq("id", user.id);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["verification-documents", user?.id] });
      queryClient.invalidateQueries({ queryKey: ["profile", user?.id] });
      toast({
        title: "Document Uploaded",
        description: "Your document has been submitted for review.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Upload Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleFileUpload = async (documentType: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Maximum file size is 10MB.",
        variant: "destructive",
      });
      return;
    }

    setUploading(documentType);
    await uploadDocument.mutateAsync({ file, documentType });
    setUploading(null);
    e.target.value = "";
  };

  const getDocumentForType = (type: string) => {
    return documents?.find((d) => d.document_type === type);
  };

  const statusConfig: Record<string, { icon: LucideIcon; color: string; bg: string; label: string }> = {
    pending: { icon: Clock, color: "text-yellow-500", bg: "bg-yellow-500/10", label: "Pending Review" },
    verified: { icon: Check, color: "text-green-500", bg: "bg-green-500/10", label: "Verified" },
    rejected: { icon: X, color: "text-destructive", bg: "bg-destructive/10", label: "Rejected" },
  };

  const overallStatusConfig: Record<string, { color: string; label: string }> = {
    unverified: { color: "bg-muted text-muted-foreground", label: "Unverified" },
    pending: { color: "bg-yellow-500/10 text-yellow-500", label: "Pending Review" },
    verified: { color: "bg-green-500/10 text-green-500", label: "Verified" },
    rejected: { color: "bg-destructive/10 text-destructive", label: "Rejected" },
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Verification</h1>
            <p className="text-muted-foreground">Upload documents to verify your account.</p>
          </div>
          <Badge className={overallStatusConfig[profile?.verification_status || "unverified"].color}>
            <Shield className="mr-1 h-3 w-3" />
            {overallStatusConfig[profile?.verification_status || "unverified"].label}
          </Badge>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Why Get Verified?</CardTitle>
            <CardDescription>
              Verified accounts receive a badge on their profile and listings, building trust with potential clients and partners.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="grid gap-2 sm:grid-cols-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                Increased visibility in search results
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                Verification badge on your profile
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                Higher trust from potential clients
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                Access to premium features
              </li>
            </ul>
          </CardContent>
        </Card>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid gap-4">
            {DOCUMENT_TYPES.map((docType) => {
              const existingDoc = getDocumentForType(docType.id);
              const status = existingDoc?.status as keyof typeof statusConfig | undefined;
              const StatusIcon = status ? statusConfig[status].icon : FileText;

              return (
                <Card key={docType.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${status ? statusConfig[status].bg : "bg-muted"}`}>
                          <StatusIcon className={`h-5 w-5 ${status ? statusConfig[status].color : "text-muted-foreground"}`} />
                        </div>
                        <div>
                          <h3 className="font-medium">{docType.label}</h3>
                          <p className="text-sm text-muted-foreground">{docType.description}</p>
                          {existingDoc && (
                            <p className="text-xs text-muted-foreground mt-1">
                              Uploaded: {existingDoc.file_name}
                            </p>
                          )}
                          {existingDoc?.admin_notes && status === "rejected" && (
                            <p className="text-xs text-destructive mt-1">
                              Note: {existingDoc.admin_notes}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {status && (
                          <Badge className={statusConfig[status].bg + " " + statusConfig[status].color}>
                            {statusConfig[status].label}
                          </Badge>
                        )}
                        {(!existingDoc || status === "rejected") && (
                          <div>
                            <Input
                              type="file"
                              id={`upload-${docType.id}`}
                              className="hidden"
                              accept=".pdf,.jpg,.jpeg,.png"
                              onChange={(e) => handleFileUpload(docType.id, e)}
                              disabled={uploading === docType.id}
                            />
                            <Label htmlFor={`upload-${docType.id}`}>
                              <div className={`inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input shadow-sm hover:bg-accent hover:text-accent-foreground h-8 px-3 cursor-pointer ${uploading === docType.id ? "opacity-50 cursor-not-allowed" : ""}`}>
                                {uploading === docType.id ? (
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                  <Upload className="mr-2 h-4 w-4" />
                                )}
                                {existingDoc ? "Re-upload" : "Upload"}
                              </div>
                            </Label>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Accepted File Types</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              PDF, JPG, JPEG, PNG (Maximum 10MB per file)
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}