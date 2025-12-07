import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import type { CandidateProfile } from "./useCandidateProfile";

// --- Types ---

export interface Shortlist {
  id: string;
  company_user_id: string;
  candidate_id: string;
  group_name: string;
  notes: string | null;
  created_at: string;
  candidate?: CandidateProfile;
}

// --- Hooks ---

export function useShortlists() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: shortlists, isLoading } = useQuery({
    queryKey: ["shortlists", user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      const { data, error } = await supabase
        .from("company_shortlists")
        .select(`
          *,
          candidate:candidate_profiles(*)
        `)
        .eq("company_user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      // Use unknown casting to bypass complex join type inference issues
      return data as unknown as Shortlist[];
    },
    enabled: !!user?.id,
  });

  const addToShortlist = useMutation({
    mutationFn: async ({ candidateId, groupName = "General", notes }: { candidateId: string; groupName?: string; notes?: string }) => {
      if (!user?.id) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("company_shortlists")
        .insert({
          company_user_id: user.id,
          candidate_id: candidateId,
          group_name: groupName,
          notes,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shortlists", user?.id] });
      toast({
        title: "Added to Shortlist",
        description: "Candidate has been added to your shortlist.",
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

  const removeFromShortlist = useMutation({
    mutationFn: async (candidateId: string) => {
      if (!user?.id) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("company_shortlists")
        .delete()
        .eq("company_user_id", user.id)
        .eq("candidate_id", candidateId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shortlists", user?.id] });
      toast({
        title: "Removed from Shortlist",
        description: "Candidate has been removed from your shortlist.",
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

  const updateShortlist = useMutation({
    mutationFn: async ({ candidateId, groupName, notes }: { candidateId: string; groupName?: string; notes?: string }) => {
      if (!user?.id) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("company_shortlists")
        .update({ group_name: groupName, notes })
        .eq("company_user_id", user.id)
        .eq("candidate_id", candidateId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shortlists", user?.id] });
      toast({
        title: "Shortlist Updated",
        description: "Shortlist entry has been updated.",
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

  const isShortlisted = (candidateId: string) => {
    return shortlists?.some((s) => s.candidate_id === candidateId) ?? false;
  };

  return { shortlists, isLoading, addToShortlist, removeFromShortlist, updateShortlist, isShortlisted };
}