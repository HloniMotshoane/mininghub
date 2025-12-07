import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export interface InvestorInterest {
  id: string;
  project_id: string;
  investor_id: string;
  interest_type: string;
  investment_range_min: number | null;
  investment_range_max: number | null;
  message: string | null;
  contact_preference: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

export function useInvestorInterests(projectId?: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["investor-interests", projectId, user?.id],
    queryFn: async () => {
      let query = supabase
        .from("investor_interests")
        .select("*")
        .order("created_at", { ascending: false });

      if (projectId) {
        query = query.eq("project_id", projectId);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as InvestorInterest[];
    },
    enabled: !!user,
  });
}

export function useMyInvestorInterests() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["my-investor-interests", user?.id],
    queryFn: async () => {
      if (!user?.id) return [];

      const { data, error } = await supabase
        .from("investor_interests")
        .select("*")
        .eq("investor_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as InvestorInterest[];
    },
    enabled: !!user?.id,
  });
}

export function useCreateInvestorInterest() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Omit<InvestorInterest, "id" | "investor_id" | "status" | "created_at" | "updated_at">) => {
      if (!user?.id) throw new Error("Not authenticated");

      // Get investor profile info
      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, company_name")
        .eq("id", user.id)
        .single();

      const investorName = profile?.company_name || profile?.full_name || user.email || "Unknown Investor";

      // Insert the interest record
      const { error } = await supabase
        .from("investor_interests")
        .insert({ ...data, investor_id: user.id });

      if (error) throw error;

      // Send email notification to project owner
      try {
        await supabase.functions.invoke("notify-project-interest", {
          body: {
            projectId: data.project_id,
            investorName,
            investorEmail: user.email,
            interestType: data.interest_type,
            investmentRangeMin: data.investment_range_min,
            investmentRangeMax: data.investment_range_max,
            message: data.message,
            contactPreference: data.contact_preference,
          },
        });
      } catch (notifyError) {
        console.error("Failed to send notification:", notifyError);
        // Don't fail the whole operation if notification fails
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["investor-interests"] });
      queryClient.invalidateQueries({ queryKey: ["my-investor-interests"] });
      toast({
        title: "Interest Submitted",
        description: "Your interest has been submitted and the project owner has been notified.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}