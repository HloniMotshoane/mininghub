import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

// --- Types ---

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string | null;
  description: string | null;
}

export interface ServiceListing {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  category_id: string | null;
  service_type: string;
  location: string;
  price_description: string | null;
  availability: string | null;
  created_at: string;
  updated_at: string;
}

// --- Hooks ---

export function useServiceCategories() {
  return useQuery({
    queryKey: ["service-categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("service_categories")
        .select("*")
        .order("name");

      if (error) throw error;
      return data as ServiceCategory[];
    },
  });
}

export function useServiceListings(filters?: { category?: string; location?: string; userId?: string }) {
  return useQuery({
    queryKey: ["service-listings", filters],
    queryFn: async () => {
      let query = supabase
        .from("service_listings")
        .select("*")
        .order("created_at", { ascending: false });

      if (filters?.category) {
        query = query.eq("category_id", filters.category);
      }
      if (filters?.location) {
        query = query.ilike("location", `%${filters.location}%`);
      }
      if (filters?.userId) {
        query = query.eq("user_id", filters.userId);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as ServiceListing[];
    },
  });
}

export function useServiceListing(id: string) {
  return useQuery({
    queryKey: ["service-listing", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("service_listings")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;
      return data as ServiceListing | null;
    },
    enabled: !!id,
  });
}

export function useMyServices() {
  const { user } = useAuth();
  return useServiceListings({ userId: user?.id });
}

export function useCreateService() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Omit<ServiceListing, "id" | "user_id" | "created_at" | "updated_at">) => {
      if (!user?.id) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("service_listings")
        .insert({ ...data, user_id: user.id });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["service-listings"] });
      toast({
        title: "Service Listed",
        description: "Your service has been successfully listed.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to List Service",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useUpdateService() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...data }: Partial<ServiceListing> & { id: string }) => {
      const { error } = await supabase
        .from("service_listings")
        .update(data)
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["service-listings"] });
      toast({
        title: "Service Updated",
        description: "Your service listing has been updated.",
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

export function useDeleteService() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("service_listings")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["service-listings"] });
      toast({
        title: "Service Deleted",
        description: "Your service listing has been removed.",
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