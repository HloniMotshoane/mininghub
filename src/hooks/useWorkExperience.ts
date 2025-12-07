import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";

// --- Types ---

export interface WorkExperience {
  id: string;
  candidate_id: string;
  company_name: string;
  mine_name: string | null;
  location: string | null;
  job_title: string;
  mining_type: "underground" | "surface" | "open_pit" | "plant" | "other" | null;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  duties: string | null;
  reason_for_leaving: string | null;
  reference_name: string | null;
  reference_contact: string | null;
  created_at: string;
  updated_at: string;
}

// --- Hooks ---

export function useWorkExperience(candidateId: string | undefined) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: experiences, isLoading } = useQuery({
    queryKey: ["work-experience", candidateId],
    queryFn: async () => {
      if (!candidateId) return [];
      const { data, error } = await supabase
        .from("work_experience")
        .select("*")
        .eq("candidate_id", candidateId)
        .order("start_date", { ascending: false });

      if (error) throw error;
      return data as WorkExperience[];
    },
    enabled: !!candidateId,
  });

  const addExperience = useMutation({
    mutationFn: async (experience: Omit<WorkExperience, "id" | "created_at" | "updated_at">) => {
      const { data, error } = await supabase
        .from("work_experience")
        .insert(experience)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["work-experience", candidateId] });
      toast({
        title: "Experience Added",
        description: "Work experience has been added to your profile.",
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

  const updateExperience = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<WorkExperience> & { id: string }) => {
      const { error } = await supabase
        .from("work_experience")
        .update(updates)
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["work-experience", candidateId] });
      toast({
        title: "Experience Updated",
        description: "Work experience has been updated.",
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

  const deleteExperience = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("work_experience")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["work-experience", candidateId] });
      toast({
        title: "Experience Deleted",
        description: "Work experience has been removed.",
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

  return { experiences, isLoading, addExperience, updateExperience, deleteExperience };
}