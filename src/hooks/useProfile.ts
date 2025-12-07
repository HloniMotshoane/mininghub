import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import type { BusinessCategory, CategoryDetails, Profile } from "@/types/profile";

export function useProfile() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (error) throw error;
      return data as Profile | null;
    },
    enabled: !!user?.id,
  });

  const updateProfile = useMutation({
    mutationFn: async (updates: Partial<Profile>) => {
      if (!user?.id) throw new Error("Not authenticated");

      const updateData: Record<string, unknown> = {};
      if (updates.full_name !== undefined) updateData.full_name = updates.full_name;
      if (updates.company_name !== undefined) updateData.company_name = updates.company_name;
      // if (updates.phone !== undefined) updateData.phone = updates.phone; // Assuming phone exists on profile table
      // if (updates.location !== undefined) updateData.location = updates.location;
      // if (updates.bio !== undefined) updateData.bio = updates.bio;
      if (updates.avatar_url !== undefined) updateData.avatar_url = updates.avatar_url;
      if (updates.user_type !== undefined) updateData.user_type = updates.user_type;
      if (updates.business_category !== undefined) updateData.business_category = updates.business_category;
      if (updates.category_details !== undefined) updateData.category_details = updates.category_details;

      const { error } = await supabase
        .from("profiles")
        .update(updateData)
        .eq("id", user.id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile", user?.id] });
      toast({
        title: "Profile Updated",
        description: "Your profile has been successfully updated.",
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

  return { profile, isLoading, updateProfile };
}