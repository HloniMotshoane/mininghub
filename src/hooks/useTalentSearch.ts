import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { CandidateProfile } from "./useCandidateProfile";

// --- Types ---

export interface TalentSearchFilters {
  roleCategory?: string;
  minExperience?: number;
  location?: string;
  availabilityStatus?: string;
  verifiedOnly?: boolean;
}

export interface MiningRoleCategory {
  id: string;
  category_group: string;
  name: string;
}

// --- Hooks ---

export function useTalentSearch(filters: TalentSearchFilters) {
  return useQuery({
    queryKey: ["talent-search", filters],
    queryFn: async () => {
      let query = supabase
        .from("candidate_profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (filters.minExperience) {
        query = query.gte("total_mining_experience_years", filters.minExperience);
      }

      if (filters.availabilityStatus) {
        query = query.eq("availability_status", filters.availabilityStatus);
      }

      if (filters.verifiedOnly) {
        query = query.eq("admin_verified", true);
      }

      const { data, error } = await query;

      if (error) throw error;

      let results = data as CandidateProfile[];

      // Filter by location on client side (for partial text matching)
      if (filters.location) {
        const locationLower = filters.location.toLowerCase();
        results = results.filter(
          (c) =>
            c.preferred_locations?.some((l) => l.toLowerCase().includes(locationLower)) ||
            c.physical_address?.toLowerCase().includes(locationLower)
        );
      }

      // Filter by role category on client side (array contains check)
      if (filters.roleCategory) {
        results = results.filter((c) =>
          c.role_category_ids?.includes(filters.roleCategory!)
        );
      }

      return results;
    },
  });
}

export function useMiningRoleCategories() {
  return useQuery({
    queryKey: ["mining-role-categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("mining_role_categories")
        .select("*")
        .order("category_group", { ascending: true });

      if (error) throw error;
      return data as MiningRoleCategory[];
    },
  });
}