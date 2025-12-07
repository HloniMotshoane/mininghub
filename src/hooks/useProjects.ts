import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export type AfricanRegion = "southern_africa" | "northern_africa" | "eastern_africa" | "western_africa" | "central_africa";
export type FieldType = "greenfield" | "brownfield";
export type DraVerificationStatus = "unverified" | "pending" | "verified" | "rejected";

export interface ProjectListing {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  project_type: string | null;
  location: string;
  budget_min: number | null;
  budget_max: number | null;
  required_equipment: string[];
  required_services: string[];
  deadline: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  status: string | null;
  created_at: string;
  updated_at: string;
  field_type: FieldType | null;
  african_region: AfricanRegion | null;
  is_authentic_confirmed: boolean | null;
  dra_verification_status: DraVerificationStatus | null;
  dra_verified_at: string | null;
  dra_verified_by: string | null;
  dra_notes: string | null;
}

export function useProjectListings(filters?: {
  type?: string;
  location?: string;
  userId?: string;
  status?: string;
  african_region?: string;
  field_type?: string;
  dra_verification_status?: string;
}) {
  return useQuery({
    queryKey: ["project-listings", filters],
    queryFn: async () => {
      let query = supabase
        .from("project_listings")
        .select("*")
        .order("created_at", { ascending: false });

      if (filters?.type) {
        query = query.eq("project_type", filters.type);
      }
      if (filters?.location) {
        query = query.ilike("location", `%${filters.location}%`);
      }
      if (filters?.userId) {
        query = query.eq("user_id", filters.userId);
      }
      if (filters?.status) {
        query = query.eq("status", filters.status);
      }
      if (filters?.african_region) {
        query = query.eq("african_region", filters.african_region);
      }
      if (filters?.field_type) {
        query = query.eq("field_type", filters.field_type);
      }
      if (filters?.dra_verification_status) {
        query = query.eq("dra_verification_status", filters.dra_verification_status);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as ProjectListing[];
    },
  });
}

export function useProjectListing(id: string) {
  return useQuery({
    queryKey: ["project-listing", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("project_listings")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;
      return data as ProjectListing | null;
    },
    enabled: !!id,
  });
}

export function useMyProjects() {
  const { user } = useAuth();
  return useProjectListings({ userId: user?.id });
}

export function useCreateProject() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Partial<ProjectListing>) => {
      if (!user?.id) throw new Error("Not authenticated");

      const insertData = {
        ...data,
        user_id: user.id,
      };

      const { error } = await supabase
        .from("project_listings")
        .insert(insertData);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project-listings"] });
      toast({
        title: "Project Posted",
        description: "Your project has been successfully posted.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Post Project",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useUpdateProject() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...data }: Partial<ProjectListing> & { id: string }) => {
      const { error } = await supabase
        .from("project_listings")
        .update(data)
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project-listings"] });
      toast({
        title: "Project Updated",
        description: "Your project has been updated.",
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
}

export function useDeleteProject() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("project_listings")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project-listings"] });
      toast({
        title: "Project Deleted",
        description: "Your project has been removed.",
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
}