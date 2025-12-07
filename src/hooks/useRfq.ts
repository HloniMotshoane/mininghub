import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

// --- Types ---

export type RfqStatus = "draft" | "open" | "closed" | "awarded" | "cancelled";

export interface RfqRequest {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  budget_min: number | null;
  budget_max: number | null;
  deadline: string | null;
  status: RfqStatus;
  created_at: string;
  updated_at: string;
}

export interface RfqResponse {
  id: string;
  rfq_id: string;
  supplier_id: string;
  quoted_price: number;
  delivery_date: string | null;
  notes: string | null;
  status: string; // e.g., 'pending', 'accepted', 'rejected'
  created_at: string;
  updated_at: string;
}

// --- Hooks ---

export function useRfqRequests(filters?: { status?: RfqStatus }) {
  return useQuery({
    queryKey: ["rfq_requests", filters],
    queryFn: async () => {
      let query = supabase
        .from("rfq_requests")
        .select("*")
        .order("created_at", { ascending: false });

      if (filters?.status) {
        query = query.eq("status", filters.status);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as RfqRequest[];
    },
  });
}

export function useMyRfqRequests() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["my_rfq_requests", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("rfq_requests")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as RfqRequest[];
    },
    enabled: !!user,
  });
}

export function useRfqRequest(id: string) {
  return useQuery({
    queryKey: ["rfq_request", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("rfq_requests")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      return data as RfqRequest;
    },
    enabled: !!id,
  });
}

export function useCreateRfq() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (data: Omit<RfqRequest, "id" | "user_id" | "created_at" | "updated_at" | "status">) => {
      if (!user) throw new Error("Not authenticated");

      const { data: rfq, error } = await supabase
        .from("rfq_requests")
        .insert({
          ...data,
          user_id: user.id,
          status: "open" // Default status
        })
        .select()
        .single();

      if (error) throw error;
      return rfq;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rfq_requests"] });
      queryClient.invalidateQueries({ queryKey: ["my_rfq_requests"] });
      toast({
        title: "RFQ Created",
        description: "Your Request for Quotation has been submitted successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useUpdateRfq() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...data }: Partial<RfqRequest> & { id: string }) => {
      const { data: rfq, error } = await supabase
        .from("rfq_requests")
        .update(data)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return rfq;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rfq_requests"] });
      queryClient.invalidateQueries({ queryKey: ["my_rfq_requests"] });
      toast({
        title: "RFQ Updated",
        description: "Your RFQ has been updated successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useDeleteRfq() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("rfq_requests")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rfq_requests"] });
      queryClient.invalidateQueries({ queryKey: ["my_rfq_requests"] });
      toast({
        title: "RFQ Deleted",
        description: "Your RFQ has been deleted.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

// --- RFQ Responses ---

export function useRfqResponses(rfqId: string) {
  return useQuery({
    queryKey: ["rfq_responses", rfqId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("rfq_responses")
        .select("*")
        .eq("rfq_id", rfqId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as RfqResponse[];
    },
    enabled: !!rfqId,
  });
}

export function useSubmitRfqResponse() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (data: { rfq_id: string; quoted_price: number; delivery_date?: string; notes?: string }) => {
      if (!user) throw new Error("Not authenticated");

      const { data: response, error } = await supabase
        .from("rfq_responses")
        .insert({
          ...data,
          supplier_id: user.id
        })
        .select()
        .single();

      if (error) throw error;
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rfq_responses"] });
      toast({
        title: "Quote Submitted",
        description: "Your quotation has been submitted successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}