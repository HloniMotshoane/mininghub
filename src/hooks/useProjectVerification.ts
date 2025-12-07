import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export interface ProjectVerificationDocument {
  id: string;
  project_id: string;
  document_type: string;
  file_url: string;
  file_name: string | null;
  status: "pending" | "verified" | "rejected" | "unverified";
  admin_notes: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  uploaded_at: string;
}

export const PROJECT_DOCUMENT_TYPES = [
  { value: "mining_permit", label: "Mining Permit / License" },
  { value: "environmental_auth", label: "Environmental Authorization" },
  { value: "land_access", label: "Land Access / Usage Agreement" },
  { value: "ownership_proof", label: "Ownership / Title Documentation" },
  { value: "compliance_cert", label: "Local Compliance Certificate" },
  { value: "site_assessment", label: "Site Assessment Report" },
];

export function useProjectVerificationDocs(projectId: string) {
  return useQuery({
    queryKey: ["project-verification-docs", projectId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("project_verification_documents")
        .select("*")
        .eq("project_id", projectId)
        .order("uploaded_at", { ascending: false });

      if (error) throw error;
      return data as ProjectVerificationDocument[];
    },
    enabled: !!projectId,
  });
}

export function useUploadProjectVerificationDoc() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      projectId,
      documentType,
      file,
    }: {
      projectId: string;
      documentType: string;
      file: File;
    }) => {
      if (!user?.id) throw new Error("Not authenticated");

      const fileExt = file.name.split(".").pop();
      const filePath = `${projectId}/${documentType}-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("verification-documents")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("verification-documents")
        .getPublicUrl(filePath);

      const { error: insertError } = await supabase
        .from("project_verification_documents")
        .insert({
          project_id: projectId,
          document_type: documentType,
          file_url: publicUrl,
          file_name: file.name,
        });

      if (insertError) throw insertError;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project-verification-docs"] });
      toast({
        title: "Document Uploaded",
        description: "Your verification document has been submitted for review.",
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
}