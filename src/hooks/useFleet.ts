import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export interface FleetCategory {
  id: string;
  name: string;
  icon: string | null;
  description: string | null;
}

export interface FleetListing {
  id: string;
  user_id: string;
  category_id: string | null;
  title: string;
  description: string | null;
  vehicle_type: string;
  make: string | null;
  model: string | null;
  year: number | null;
  tonnage: string;
  registration_number: string | null;
  routes: string[];
  roadworthy_valid_until: string | null;
  availability_status: "available" | "busy" | "offline";
  price_per_km: number | null;
  price_per_load: number | null;
  price_per_day: number | null;
  images: string[];
  location: string;
  created_at: string;
  updated_at: string;
}

export function useFleetCategories() {
  return useQuery({
    queryKey: ["fleet-categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("fleet_categories")
        .select("*")
        .order("name");

      if (error) throw error;
      return data as FleetCategory[];
    },
  });
}

export function useFleetListings(filters?: { category?: string; location?: string; userId?: string }) {
  return useQuery({
    queryKey: ["fleet-listings", filters],
    queryFn: async () => {
      let query = supabase
        .from("fleet_listings")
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
      return data as FleetListing[];
    },
  });
}

export function useFleetListing(id: string) {
  return useQuery({
    queryKey: ["fleet-listing", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("fleet_listings")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;
      return data as FleetListing | null;
    },
    enabled: !!id,
  });
}

export function useMyFleet() {
  const { user } = useAuth();
  return useFleetListings({ userId: user?.id });
}

export function useCreateFleet() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Omit<FleetListing, "id" | "user_id" | "created_at" | "updated_at">) => {
      if (!user?.id) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("fleet_listings")
        .insert([{
          ...data,
          user_id: user.id
        }]);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fleet-listings"] });
      toast({
        title: "Vehicle Listed",
        description: "Your vehicle has been successfully listed.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to List Vehicle",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useUpdateFleet() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...data }: Partial<FleetListing> & { id: string }) => {
      const { error } = await supabase
        .from("fleet_listings")
        .update(data)
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fleet-listings"] });
      toast({
        title: "Vehicle Updated",
        description: "Your vehicle listing has been updated.",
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

export function useDeleteFleet() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("fleet_listings")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fleet-listings"] });
      toast({
        title: "Vehicle Deleted",
        description: "Your vehicle listing has been removed.",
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