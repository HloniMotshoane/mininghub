import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useCandidateProfile } from "./useCandidateProfile";

export function useCandidateShortlistStatus() {
  const { user } = useAuth();
  const { candidateProfile } = useCandidateProfile();

  return useQuery({
    queryKey: ["candidate-shortlist-status", candidateProfile?.id],
    queryFn: async () => {
      if (!candidateProfile?.id) return [];

      // First get shortlists where candidate is the current user
      const { data: shortlists, error } = await supabase
        .from("company_shortlists")
        .select("*")
        .eq("candidate_id", candidateProfile.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      if (!shortlists || shortlists.length === 0) return [];

      // Get unique company user IDs
      const companyUserIds = [...new Set(shortlists.map(s => s.company_user_id))];

      // Fetch company profiles
      const { data: profiles, error: profilesError } = await supabase
        .from("profiles")
        .select("id, full_name, company_name, avatar_url")
        .in("id", companyUserIds);

      if (profilesError) throw profilesError;

      // Map profiles to shortlists
      const profilesMap = new Map(profiles?.map(p => [p.id, p]) || []);

      return shortlists.map(shortlist => ({
        ...shortlist,
        company: profilesMap.get(shortlist.company_user_id) || null
      }));
    },
    enabled: !!user?.id && !!candidateProfile?.id,
  });
}