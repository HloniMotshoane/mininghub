import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

// --- Types ---

export interface CandidateProfile {
  id: string;
  user_id: string;
  photo_url: string | null;
  id_number: string | null;
  passport_number: string | null;
  nationality: string | null;
  contact_number: string | null;
  email: string | null;
  physical_address: string | null;
  emergency_contact_name: string | null;
  emergency_contact_number: string | null;
  bio: string | null;
  role_category_ids: string[];
  availability_status: "available" | "employed" | "not_looking";
  available_from: string | null;
  preferred_locations: string[] | null;
  willing_to_relocate: boolean;
  license_code: string | null;
  total_mining_experience_years: number;
  admin_verified: boolean;
  verified_at: string | null;
  profile_completion_percentage: number;
  created_at: string;
  updated_at: string;
}

// --- Hooks ---

export function useCandidateProfile() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: candidateProfile, isLoading } = useQuery({
    queryKey: ["candidate-profile", user?.id],
    queryFn: async () => {
      if (!user?.id) return null;

      const { data, error } = await supabase
        .from("candidate_profiles")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error) throw error;
      return data as CandidateProfile | null;
    },
    enabled: !!user?.id,
  });

  const createCandidateProfile = useMutation({
    mutationFn: async (profileData: Partial<CandidateProfile>) => {
      if (!user?.id) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("candidate_profiles")
        .insert({
          user_id: user.id,
          ...profileData,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["candidate-profile", user?.id] });
      toast({
        title: "Profile Created",
        description: "Your candidate profile has been created.",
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

  const updateCandidateProfile = useMutation({
    mutationFn: async (updates: Partial<CandidateProfile>) => {
      if (!user?.id) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("candidate_profiles")
        .update(updates)
        .eq("user_id", user.id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["candidate-profile", user?.id] });
      toast({
        title: "Profile Updated",
        description: "Your candidate profile has been updated.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Update Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return {
    candidateProfile,
    isLoading,
    createCandidateProfile,
    updateCandidateProfile
  };
}

export function useCandidateById(candidateId: string | undefined) {
  return useQuery({
    queryKey: ["candidate", candidateId],
    queryFn: async () => {
      if (!candidateId) return null;

      const { data, error } = await supabase
        .from("candidate_profiles")
        .select("*")
        .eq("id", candidateId)
        .maybeSingle();

      if (error) throw error;
      return data as CandidateProfile | null;
    },
    enabled: !!candidateId,
  });
}