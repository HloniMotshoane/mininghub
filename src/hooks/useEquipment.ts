import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import type { Json } from "@/types/database";

export interface EquipmentCategory {
  id: string;
  name: string;
  icon: string | null;
  description: string | null;
}

export interface EquipmentListing {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  category_id: string | null;
  equipment_type: string;
  make: string | null;
  model: string | null;
  year: number | null;
  capacity: string | null;
  specifications: Json;
  location: string;
  availability_status: "available" | "busy" | "offline";
  price_hourly: number | null;
  price_daily: number | null;
  price_monthly: number | null;
  images: string[];
  created_at: string;
  updated_at: string;
  profiles?: {
    full_name: string | null;
    company_name: string | null;
    avatar_url: string | null;
    verification_status: string;
  } | null;
  equipment_categories?: {
    name: string;
    icon: string | null;
  } | null;
}

export function useEquipmentCategories() {
  return useQuery({
    queryKey: ["equipment-categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("equipment_categories")
        .select("*")
        .order("name");

      if (error) throw error;
      return data as EquipmentCategory[];
    },
  });
}

export function useEquipmentListings(filters?: { category?: string; location?: string; userId?: string }) {
  return useQuery({
    queryKey: ["equipment-listings", filters],
    queryFn: async () => {
      let query = supabase
        .from("equipment_listings")
        .select(`
          *,
          equipment_categories (
            name,
            icon
          )
        `)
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
      return data as EquipmentListing[];
    },
  });
}

export function useEquipmentListing(id: string) {
  return useQuery({
    queryKey: ["equipment-listing", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("equipment_listings")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;
      return data as EquipmentListing | null;
    },
    enabled: !!id,
  });
}

export function useMyEquipment() {
  const { user } = useAuth();
  return useEquipmentListings({ userId: user?.id });
}

export function useCreateEquipment() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      title: string;
      description: string | null;
      category_id: string | null;
      equipment_type: string;
      make: string | null;
      model: string | null;
      year: number | null;
      capacity: string | null;
      location: string;
      availability_status: "available" | "busy" | "offline";
      price_hourly: number | null;
      price_daily: number | null;
      price_monthly: number | null;
      specifications: Json;
      images: string[];
    }) => {
      if (!user?.id) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("equipment_listings")
        .insert({ ...data, user_id: user.id });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["equipment-listings"] });
      toast({
        title: "Equipment Listed",
        description: "Your equipment has been successfully listed.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to List Equipment",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useUpdateEquipment() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...data }: { id: string } & Partial<Omit<EquipmentListing, "id" | "user_id" | "created_at" | "updated_at" | "profiles" | "equipment_categories">>) => {
      const { error } = await supabase
        .from("equipment_listings")
        .update(data)
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["equipment-listings"] });
      toast({
        title: "Equipment Updated",
        description: "Your equipment listing has been updated.",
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

export function useDeleteEquipment() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("equipment_listings")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["equipment-listings"] });
      toast({
        title: "Equipment Deleted",
        description: "Your equipment listing has been removed.",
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