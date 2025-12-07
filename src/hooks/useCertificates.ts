import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";

export interface CandidateCertificate {
  id: string;
  candidate_id: string;
  certificate_name: string;
  certificate_type: string;
  issuing_institution: string | null;
  issue_date: string | null;
  expiry_date: string | null;
  file_url: string | null;
  verification_status: "pending" | "verified" | "rejected";
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export const CERTIFICATE_TYPES = [
  { value: "mining_competency", label: "Mining Competency Certificate" },
  { value: "blasting", label: "Blasting Certificate" },
  { value: "machinery_operator", label: "Machinery Operator Certificate" },
  { value: "first_aid", label: "First Aid Certificate" },
  { value: "firefighting", label: "Firefighting Certificate" },
  { value: "health_safety", label: "Health & Safety Certificate" },
  { value: "medical_fitness", label: "Medical Fitness Certificate" },
  { value: "trade_test", label: "Trade Test Certificate" },
  { value: "induction", label: "Underground/Surface Induction Certificate" },
  { value: "id_document", label: "ID / Passport Document" },
  { value: "matric", label: "Matric / Highest Grade Certificate" },
  { value: "other", label: "Other Certificate" },
];

export function useCertificates(candidateId: string | undefined) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: certificates, isLoading } = useQuery({
    queryKey: ["certificates", candidateId],
    queryFn: async () => {
      if (!candidateId) return [];
      const { data, error } = await supabase
        .from("candidate_certificates")
        .select("*")
        .eq("candidate_id", candidateId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as CandidateCertificate[];
    },
    enabled: !!candidateId,
  });

  const addCertificate = useMutation({
    mutationFn: async (certificate: Omit<CandidateCertificate, "id" | "created_at" | "updated_at" | "verification_status" | "admin_notes">) => {
      const { data, error } = await supabase
        .from("candidate_certificates")
        .insert(certificate)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["certificates", candidateId] });
      toast({
        title: "Certificate Added",
        description: "Certificate has been added to your profile.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteCertificate = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("candidate_certificates")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["certificates", candidateId] });
      toast({
        title: "Certificate Deleted",
        description: "Certificate has been removed.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Delete Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return { certificates, isLoading, addCertificate, deleteCertificate };
}