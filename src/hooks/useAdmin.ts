import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

// --- Types ---

interface VerificationDoc {
  id: string;
  user_id: string;
  uploaded_at: string;
  status: "pending" | "verified" | "rejected";
  profiles?: {
    full_name: string | null;
    company_name: string | null;
    email: string;
  };
}

// --- Hooks ---

export function useIsAdmin() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["is-admin", user?.id],
    queryFn: async () => {
      if (!user?.id) return false;

      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .maybeSingle();

      if (error) return false;
      return !!data;
    },
    enabled: !!user?.id,
  });
}

export function useAllUsers() {
  return useQuery({
    queryKey: ["all-users"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });
}

export function useAllVerificationDocs() {
  return useQuery({
    queryKey: ["all-verification-docs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("verification_documents")
        .select(`
          *,
          profiles:user_id (full_name, company_name, email:id)
        `)
        .order("uploaded_at", { ascending: false });

      if (error) throw error;
      return data as unknown as VerificationDoc[];
    },
  });
}

export function useAllProjectsForAdmin() {
  return useQuery({
    queryKey: ["admin-all-projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("project_listings")
        .select(`
          *,
          profiles:user_id (full_name, company_name)
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });
}

export function useUpdateVerificationStatus() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      docId,
      status,
      adminNotes,
    }: {
      docId: string;
      status: "pending" | "verified" | "rejected";
      adminNotes?: string;
    }) => {
      const { error } = await supabase
        .from("verification_documents")
        .update({
          status,
          admin_notes: adminNotes,
          reviewed_at: new Date().toISOString(),
        })
        .eq("id", docId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["all-verification-docs"] });
      toast({
        title: "Status Updated",
        description: "Verification document status has been updated.",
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

export function useUpdateProjectDRAStatus() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      projectId,
      status,
      notes,
    }: {
      projectId: string;
      status: "unverified" | "pending" | "verified" | "rejected";
      notes?: string;
    }) => {
      const updateData: Record<string, unknown> = {
        dra_verification_status: status,
        dra_notes: notes,
      };

      if (status === "verified" || status === "rejected") {
        updateData.dra_verified_at = new Date().toISOString();
        updateData.dra_verified_by = user?.id;
      }

      const { error } = await supabase
        .from("project_listings")
        .update(updateData)
        .eq("id", projectId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-all-projects"] });
      queryClient.invalidateQueries({ queryKey: ["project-listings"] });
      toast({
        title: "DRA Status Updated",
        description: "Project DRA verification status has been updated.",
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

export function useUpdateProfileVerification() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      status,
    }: {
      userId: string;
      status: "unverified" | "pending" | "verified" | "rejected";
    }) => {
      const { error } = await supabase
        .from("profiles")
        .update({ verification_status: status })
        .eq("id", userId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["all-users"] });
      toast({
        title: "Profile Updated",
        description: "User verification status has been updated.",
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