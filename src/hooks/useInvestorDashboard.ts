import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";

export function useInvestorInterestsDashboard() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["investor-interests-dashboard", user?.id],
    queryFn: async () => {
      if (!user?.id) return [];

      const { data, error } = await supabase
        .from("investor_interests")
        .select(`
          *,
          project:project_listings(
            id,
            title,
            location,
            project_type,
            dra_verification_status,
            african_region,
            field_type,
            budget_min,
            budget_max
          )
        `)
        .eq("investor_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
    enabled: !!user?.id,
  });
}

export function useProjectOwnerInterests() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["project-owner-interests", user?.id],
    queryFn: async () => {
      if (!user?.id) return [];

      // First get user's projects
      const { data: projects, error: projectsError } = await supabase
        .from("project_listings")
        .select("id")
        .eq("user_id", user.id);

      if (projectsError) throw projectsError;
      if (!projects || projects.length === 0) return [];

      const projectIds = projects.map(p => p.id);

      // Then get interests for those projects
      const { data, error } = await supabase
        .from("investor_interests")
        .select(`
          *,
          project:project_listings(
            id,
            title,
            location
          ),
          investor:profiles!investor_interests_investor_id_fkey(
            id,
            full_name,
            company_name,
            avatar_url,
            location
          )
        `)
        .in("project_id", projectIds)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
    enabled: !!user?.id,
  });
}