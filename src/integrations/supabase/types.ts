export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      candidate_certificates: {
        Row: {
          admin_notes: string | null
          candidate_id: string
          certificate_name: string
          certificate_type: string
          created_at: string
          expiry_date: string | null
          file_url: string | null
          id: string
          issue_date: string | null
          issuing_institution: string | null
          updated_at: string
          verification_status: string | null
        }
        Insert: {
          admin_notes?: string | null
          candidate_id: string
          certificate_name: string
          certificate_type: string
          created_at?: string
          expiry_date?: string | null
          file_url?: string | null
          id?: string
          issue_date?: string | null
          issuing_institution?: string | null
          updated_at?: string
          verification_status?: string | null
        }
        Update: {
          admin_notes?: string | null
          candidate_id?: string
          certificate_name?: string
          certificate_type?: string
          created_at?: string
          expiry_date?: string | null
          file_url?: string | null
          id?: string
          issue_date?: string | null
          issuing_institution?: string | null
          updated_at?: string
          verification_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidate_certificates_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_profile_views: {
        Row: {
          candidate_id: string
          id: string
          viewed_at: string
          viewer_user_id: string
        }
        Insert: {
          candidate_id: string
          id?: string
          viewed_at?: string
          viewer_user_id: string
        }
        Update: {
          candidate_id?: string
          id?: string
          viewed_at?: string
          viewer_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_profile_views_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_profiles: {
        Row: {
          admin_verified: boolean | null
          availability_status: string | null
          available_from: string | null
          bio: string | null
          contact_number: string | null
          created_at: string
          email: string | null
          emergency_contact_name: string | null
          emergency_contact_number: string | null
          id: string
          id_number: string | null
          license_code: string | null
          nationality: string | null
          passport_number: string | null
          photo_url: string | null
          physical_address: string | null
          preferred_locations: string[] | null
          profile_completion_percentage: number | null
          role_category_ids: string[] | null
          total_mining_experience_years: number | null
          updated_at: string
          user_id: string
          verified_at: string | null
          willing_to_relocate: boolean | null
        }
        Insert: {
          admin_verified?: boolean | null
          availability_status?: string | null
          available_from?: string | null
          bio?: string | null
          contact_number?: string | null
          created_at?: string
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_number?: string | null
          id?: string
          id_number?: string | null
          license_code?: string | null
          nationality?: string | null
          passport_number?: string | null
          photo_url?: string | null
          physical_address?: string | null
          preferred_locations?: string[] | null
          profile_completion_percentage?: number | null
          role_category_ids?: string[] | null
          total_mining_experience_years?: number | null
          updated_at?: string
          user_id: string
          verified_at?: string | null
          willing_to_relocate?: boolean | null
        }
        Update: {
          admin_verified?: boolean | null
          availability_status?: string | null
          available_from?: string | null
          bio?: string | null
          contact_number?: string | null
          created_at?: string
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_number?: string | null
          id?: string
          id_number?: string | null
          license_code?: string | null
          nationality?: string | null
          passport_number?: string | null
          photo_url?: string | null
          physical_address?: string | null
          preferred_locations?: string[] | null
          profile_completion_percentage?: number | null
          role_category_ids?: string[] | null
          total_mining_experience_years?: number | null
          updated_at?: string
          user_id?: string
          verified_at?: string | null
          willing_to_relocate?: boolean | null
        }
        Relationships: []
      }
      company_shortlists: {
        Row: {
          candidate_id: string
          company_user_id: string
          created_at: string
          group_name: string | null
          id: string
          notes: string | null
        }
        Insert: {
          candidate_id: string
          company_user_id: string
          created_at?: string
          group_name?: string | null
          id?: string
          notes?: string | null
        }
        Update: {
          candidate_id?: string
          company_user_id?: string
          created_at?: string
          group_name?: string | null
          id?: string
          notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_shortlists_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          created_at: string | null
          id: string
          last_message_at: string | null
          participant_one: string
          participant_two: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          last_message_at?: string | null
          participant_one: string
          participant_two: string
        }
        Update: {
          created_at?: string | null
          id?: string
          last_message_at?: string | null
          participant_one?: string
          participant_two?: string
        }
        Relationships: []
      }
      data_room_access_log: {
        Row: {
          accessed_by: string
          action: string
          created_at: string | null
          document_id: string
          id: string
          ip_address: string | null
        }
        Insert: {
          accessed_by: string
          action: string
          created_at?: string | null
          document_id: string
          id?: string
          ip_address?: string | null
        }
        Update: {
          accessed_by?: string
          action?: string
          created_at?: string | null
          document_id?: string
          id?: string
          ip_address?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "data_room_access_log_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "data_room_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      data_room_documents: {
        Row: {
          access_level: string | null
          created_at: string | null
          document_name: string
          document_type: string
          download_count: number | null
          file_size: number | null
          file_url: string
          id: string
          project_id: string
          updated_at: string | null
          uploaded_by: string
          watermark_enabled: boolean | null
        }
        Insert: {
          access_level?: string | null
          created_at?: string | null
          document_name: string
          document_type: string
          download_count?: number | null
          file_size?: number | null
          file_url: string
          id?: string
          project_id: string
          updated_at?: string | null
          uploaded_by: string
          watermark_enabled?: boolean | null
        }
        Update: {
          access_level?: string | null
          created_at?: string | null
          document_name?: string
          document_type?: string
          download_count?: number | null
          file_size?: number | null
          file_url?: string
          id?: string
          project_id?: string
          updated_at?: string | null
          uploaded_by?: string
          watermark_enabled?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "data_room_documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_categories: {
        Row: {
          created_at: string | null
          description: string | null
          icon: string | null
          id: string
          name: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      equipment_listings: {
        Row: {
          availability_status:
          | Database["public"]["Enums"]["availability_status"]
          | null
          capacity: string | null
          category_id: string | null
          created_at: string | null
          description: string | null
          equipment_type: string
          id: string
          images: string[] | null
          location: string
          make: string | null
          model: string | null
          price_daily: number | null
          price_hourly: number | null
          price_monthly: number | null
          specifications: Json | null
          title: string
          updated_at: string | null
          user_id: string
          year: number | null
        }
        Insert: {
          availability_status?:
          | Database["public"]["Enums"]["availability_status"]
          | null
          capacity?: string | null
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          equipment_type: string
          id?: string
          images?: string[] | null
          location: string
          make?: string | null
          model?: string | null
          price_daily?: number | null
          price_hourly?: number | null
          price_monthly?: number | null
          specifications?: Json | null
          title: string
          updated_at?: string | null
          user_id: string
          year?: number | null
        }
        Update: {
          availability_status?:
          | Database["public"]["Enums"]["availability_status"]
          | null
          capacity?: string | null
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          equipment_type?: string
          id?: string
          images?: string[] | null
          location?: string
          make?: string | null
          model?: string | null
          price_daily?: number | null
          price_hourly?: number | null
          price_monthly?: number | null
          specifications?: Json | null
          title?: string
          updated_at?: string | null
          user_id?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "equipment_listings_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "equipment_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      esg_metrics: {
        Row: {
          carbon_emissions_tonnes: number | null
          community_investment_amount: number | null
          created_at: string | null
          energy_consumption_kwh: number | null
          id: string
          land_rehabilitated_hectares: number | null
          local_employment_count: number | null
          local_procurement_percentage: number | null
          notes: string | null
          project_id: string
          reporting_period: string
          safety_incidents: number | null
          training_hours: number | null
          updated_at: string | null
          waste_generated_tonnes: number | null
          waste_recycled_percentage: number | null
          water_usage_m3: number | null
        }
        Insert: {
          carbon_emissions_tonnes?: number | null
          community_investment_amount?: number | null
          created_at?: string | null
          energy_consumption_kwh?: number | null
          id?: string
          land_rehabilitated_hectares?: number | null
          local_employment_count?: number | null
          local_procurement_percentage?: number | null
          notes?: string | null
          project_id: string
          reporting_period: string
          safety_incidents?: number | null
          training_hours?: number | null
          updated_at?: string | null
          waste_generated_tonnes?: number | null
          waste_recycled_percentage?: number | null
          water_usage_m3?: number | null
        }
        Update: {
          carbon_emissions_tonnes?: number | null
          community_investment_amount?: number | null
          created_at?: string | null
          energy_consumption_kwh?: number | null
          id?: string
          land_rehabilitated_hectares?: number | null
          local_employment_count?: number | null
          local_procurement_percentage?: number | null
          notes?: string | null
          project_id?: string
          reporting_period?: string
          safety_incidents?: number | null
          training_hours?: number | null
          updated_at?: string | null
          waste_generated_tonnes?: number | null
          waste_recycled_percentage?: number | null
          water_usage_m3?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "esg_metrics_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      fleet_categories: {
        Row: {
          created_at: string | null
          description: string | null
          icon: string | null
          id: string
          name: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      fleet_listings: {
        Row: {
          availability_status:
          | Database["public"]["Enums"]["availability_status"]
          | null
          category_id: string | null
          created_at: string | null
          description: string | null
          id: string
          images: string[] | null
          location: string
          make: string | null
          model: string | null
          price_per_day: number | null
          price_per_km: number | null
          price_per_load: number | null
          registration_number: string | null
          roadworthy_valid_until: string | null
          routes: string[] | null
          title: string
          tonnage: string
          updated_at: string | null
          user_id: string
          vehicle_type: string
          year: number | null
        }
        Insert: {
          availability_status?:
          | Database["public"]["Enums"]["availability_status"]
          | null
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          images?: string[] | null
          location: string
          make?: string | null
          model?: string | null
          price_per_day?: number | null
          price_per_km?: number | null
          price_per_load?: number | null
          registration_number?: string | null
          roadworthy_valid_until?: string | null
          routes?: string[] | null
          title: string
          tonnage: string
          updated_at?: string | null
          user_id: string
          vehicle_type: string
          year?: number | null
        }
        Update: {
          availability_status?:
          | Database["public"]["Enums"]["availability_status"]
          | null
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          images?: string[] | null
          location?: string
          make?: string | null
          model?: string | null
          price_per_day?: number | null
          price_per_km?: number | null
          price_per_load?: number | null
          registration_number?: string | null
          roadworthy_valid_until?: string | null
          routes?: string[] | null
          title?: string
          tonnage?: string
          updated_at?: string | null
          user_id?: string
          vehicle_type?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fleet_listings_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "fleet_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      incident_reports: {
        Row: {
          attachments: string[] | null
          corrective_actions: string | null
          created_at: string | null
          description: string
          fatalities: number | null
          id: string
          incident_date: string
          incident_type: string
          injuries: number | null
          location: string | null
          persons_involved: number | null
          project_id: string | null
          reported_by: string
          root_cause: string | null
          severity: string
          status: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          attachments?: string[] | null
          corrective_actions?: string | null
          created_at?: string | null
          description: string
          fatalities?: number | null
          id?: string
          incident_date: string
          incident_type: string
          injuries?: number | null
          location?: string | null
          persons_involved?: number | null
          project_id?: string | null
          reported_by: string
          root_cause?: string | null
          severity: string
          status?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          attachments?: string[] | null
          corrective_actions?: string | null
          created_at?: string | null
          description?: string
          fatalities?: number | null
          id?: string
          incident_date?: string
          incident_type?: string
          injuries?: number | null
          location?: string | null
          persons_involved?: number | null
          project_id?: string | null
          reported_by?: string
          root_cause?: string | null
          severity?: string
          status?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "incident_reports_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      investment_terms: {
        Row: {
          created_at: string | null
          equity_percentage: number | null
          id: string
          investment_type: string
          investor_id: string
          notes: string | null
          project_id: string
          proposed_amount: number
          status: string | null
          terms_document_url: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          equity_percentage?: number | null
          id?: string
          investment_type: string
          investor_id: string
          notes?: string | null
          project_id: string
          proposed_amount: number
          status?: string | null
          terms_document_url?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          equity_percentage?: number | null
          id?: string
          investment_type?: string
          investor_id?: string
          notes?: string | null
          project_id?: string
          proposed_amount?: number
          status?: string | null
          terms_document_url?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "investment_terms_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      investor_interests: {
        Row: {
          contact_preference: string | null
          created_at: string | null
          id: string
          interest_type: string
          investment_range_max: number | null
          investment_range_min: number | null
          investor_id: string
          message: string | null
          project_id: string
          status: string | null
          updated_at: string | null
        }
        Insert: {
          contact_preference?: string | null
          created_at?: string | null
          id?: string
          interest_type: string
          investment_range_max?: number | null
          investment_range_min?: number | null
          investor_id: string
          message?: string | null
          project_id: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          contact_preference?: string | null
          created_at?: string | null
          id?: string
          interest_type?: string
          investment_range_max?: number | null
          investment_range_min?: number | null
          investor_id?: string
          message?: string | null
          project_id?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "investor_interests_investor_id_fkey"
            columns: ["investor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "investor_interests_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          content: string | null
          conversation_id: string
          created_at: string | null
          file_type: string | null
          file_url: string | null
          id: string
          is_read: boolean | null
          sender_id: string
        }
        Insert: {
          content?: string | null
          conversation_id: string
          created_at?: string | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          is_read?: boolean | null
          sender_id: string
        }
        Update: {
          content?: string | null
          conversation_id?: string
          created_at?: string | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          is_read?: boolean | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      mining_role_categories: {
        Row: {
          category_group: string
          created_at: string
          description: string | null
          id: string
          name: string
        }
        Insert: {
          category_group: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          category_group?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      procurement_audit_log: {
        Row: {
          action: string
          created_at: string | null
          details: Json | null
          entity_id: string
          entity_type: string
          id: string
          ip_address: string | null
          performed_by: string
        }
        Insert: {
          action: string
          created_at?: string | null
          details?: Json | null
          entity_id: string
          entity_type: string
          id?: string
          ip_address?: string | null
          performed_by: string
        }
        Update: {
          action?: string
          created_at?: string | null
          details?: Json | null
          entity_id?: string
          entity_type?: string
          id?: string
          ip_address?: string | null
          performed_by?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          business_category:
          | Database["public"]["Enums"]["business_category"]
          | null
          category_details: Json | null
          company_name: string | null
          created_at: string | null
          full_name: string | null
          id: string
          location: string | null
          phone: string | null
          updated_at: string | null
          user_type: Database["public"]["Enums"]["user_type"]
          verification_status:
          | Database["public"]["Enums"]["verification_status"]
          | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          business_category?:
          | Database["public"]["Enums"]["business_category"]
          | null
          category_details?: Json | null
          company_name?: string | null
          created_at?: string | null
          full_name?: string | null
          id: string
          location?: string | null
          phone?: string | null
          updated_at?: string | null
          user_type?: Database["public"]["Enums"]["user_type"]
          verification_status?:
          | Database["public"]["Enums"]["verification_status"]
          | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          business_category?:
          | Database["public"]["Enums"]["business_category"]
          | null
          category_details?: Json | null
          company_name?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string
          location?: string | null
          phone?: string | null
          updated_at?: string | null
          user_type?: Database["public"]["Enums"]["user_type"]
          verification_status?:
          | Database["public"]["Enums"]["verification_status"]
          | null
        }
        Relationships: []
      }
      project_listings: {
        Row: {
          african_region: Database["public"]["Enums"]["african_region"] | null
          budget_max: number | null
          budget_min: number | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string | null
          deadline: string | null
          description: string | null
          dra_notes: string | null
          dra_verification_status:
          | Database["public"]["Enums"]["dra_verification_status"]
          | null
          dra_verified_at: string | null
          dra_verified_by: string | null
          field_type: Database["public"]["Enums"]["field_type"] | null
          id: string
          is_authentic_confirmed: boolean | null
          location: string
          project_type: string | null
          required_equipment: string[] | null
          required_services: string[] | null
          status: string | null
          title: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          african_region?: Database["public"]["Enums"]["african_region"] | null
          budget_max?: number | null
          budget_min?: number | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          deadline?: string | null
          description?: string | null
          dra_notes?: string | null
          dra_verification_status?:
          | Database["public"]["Enums"]["dra_verification_status"]
          | null
          dra_verified_at?: string | null
          dra_verified_by?: string | null
          field_type?: Database["public"]["Enums"]["field_type"] | null
          id?: string
          is_authentic_confirmed?: boolean | null
          location: string
          project_type?: string | null
          required_equipment?: string[] | null
          required_services?: string[] | null
          status?: string | null
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          african_region?: Database["public"]["Enums"]["african_region"] | null
          budget_max?: number | null
          budget_min?: number | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          deadline?: string | null
          description?: string | null
          dra_notes?: string | null
          dra_verification_status?:
          | Database["public"]["Enums"]["dra_verification_status"]
          | null
          dra_verified_at?: string | null
          dra_verified_by?: string | null
          field_type?: Database["public"]["Enums"]["field_type"] | null
          id?: string
          is_authentic_confirmed?: boolean | null
          location?: string
          project_type?: string | null
          required_equipment?: string[] | null
          required_services?: string[] | null
          status?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      project_verification_documents: {
        Row: {
          admin_notes: string | null
          document_type: string
          file_name: string | null
          file_url: string
          id: string
          project_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["verification_status"] | null
          uploaded_at: string | null
        }
        Insert: {
          admin_notes?: string | null
          document_type: string
          file_name?: string | null
          file_url: string
          id?: string
          project_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["verification_status"] | null
          uploaded_at?: string | null
        }
        Update: {
          admin_notes?: string | null
          document_type?: string
          file_name?: string | null
          file_url?: string
          id?: string
          project_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["verification_status"] | null
          uploaded_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_verification_documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      project_viability_metrics: {
        Row: {
          capex_required: number | null
          commodity_type: string | null
          created_at: string | null
          grade_percentage: number | null
          id: string
          irr: number | null
          mine_life_years: number | null
          npv: number | null
          opex_per_tonne: number | null
          payback_period_months: number | null
          project_id: string
          resource_estimate_tonnes: number | null
          risk_factors: Json | null
          risk_score: number | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          capex_required?: number | null
          commodity_type?: string | null
          created_at?: string | null
          grade_percentage?: number | null
          id?: string
          irr?: number | null
          mine_life_years?: number | null
          npv?: number | null
          opex_per_tonne?: number | null
          payback_period_months?: number | null
          project_id: string
          resource_estimate_tonnes?: number | null
          risk_factors?: Json | null
          risk_score?: number | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          capex_required?: number | null
          commodity_type?: string | null
          created_at?: string | null
          grade_percentage?: number | null
          id?: string
          irr?: number | null
          mine_life_years?: number | null
          npv?: number | null
          opex_per_tonne?: number | null
          payback_period_months?: number | null
          project_id?: string
          resource_estimate_tonnes?: number | null
          risk_factors?: Json | null
          risk_score?: number | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_viability_metrics_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "project_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_orders: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          buyer_id: string
          created_at: string | null
          currency: string | null
          delivery_address: string | null
          delivery_date: string | null
          id: string
          items: Json
          po_number: string
          rfq_id: string | null
          status: string | null
          supplier_id: string
          terms: string | null
          total_amount: number
          updated_at: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          buyer_id: string
          created_at?: string | null
          currency?: string | null
          delivery_address?: string | null
          delivery_date?: string | null
          id?: string
          items?: Json
          po_number: string
          rfq_id?: string | null
          status?: string | null
          supplier_id: string
          terms?: string | null
          total_amount: number
          updated_at?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          buyer_id?: string
          created_at?: string | null
          currency?: string | null
          delivery_address?: string | null
          delivery_date?: string | null
          id?: string
          items?: Json
          po_number?: string
          rfq_id?: string | null
          status?: string | null
          supplier_id?: string
          terms?: string | null
          total_amount?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "purchase_orders_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfq_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      rfq_requests: {
        Row: {
          awarded_to: string | null
          budget_max: number | null
          budget_min: number | null
          category: string
          created_at: string | null
          delivery_deadline: string | null
          delivery_location: string | null
          description: string | null
          id: string
          quantity: string | null
          required_items: Json | null
          status: Database["public"]["Enums"]["rfq_status"] | null
          submission_deadline: string
          title: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          awarded_to?: string | null
          budget_max?: number | null
          budget_min?: number | null
          category: string
          created_at?: string | null
          delivery_deadline?: string | null
          delivery_location?: string | null
          description?: string | null
          id?: string
          quantity?: string | null
          required_items?: Json | null
          status?: Database["public"]["Enums"]["rfq_status"] | null
          submission_deadline: string
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          awarded_to?: string | null
          budget_max?: number | null
          budget_min?: number | null
          category?: string
          created_at?: string | null
          delivery_deadline?: string | null
          delivery_location?: string | null
          description?: string | null
          id?: string
          quantity?: string | null
          required_items?: Json | null
          status?: Database["public"]["Enums"]["rfq_status"] | null
          submission_deadline?: string
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      rfq_responses: {
        Row: {
          attachments: string[] | null
          created_at: string | null
          delivery_date: string | null
          id: string
          notes: string | null
          quoted_price: number
          rfq_id: string
          status: string | null
          supplier_id: string
          updated_at: string | null
          validity_period: number | null
        }
        Insert: {
          attachments?: string[] | null
          created_at?: string | null
          delivery_date?: string | null
          id?: string
          notes?: string | null
          quoted_price: number
          rfq_id: string
          status?: string | null
          supplier_id: string
          updated_at?: string | null
          validity_period?: number | null
        }
        Update: {
          attachments?: string[] | null
          created_at?: string | null
          delivery_date?: string | null
          id?: string
          notes?: string | null
          quoted_price?: number
          rfq_id?: string
          status?: string | null
          supplier_id?: string
          updated_at?: string | null
          validity_period?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "rfq_responses_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfq_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      service_categories: {
        Row: {
          created_at: string | null
          description: string | null
          icon: string | null
          id: string
          name: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      service_listings: {
        Row: {
          availability: string | null
          category_id: string | null
          created_at: string | null
          description: string | null
          id: string
          location: string
          price_description: string | null
          service_type: string
          title: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          availability?: string | null
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          location: string
          price_description?: string | null
          service_type: string
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          availability?: string | null
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          location?: string
          price_description?: string | null
          service_type?: string
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_listings_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      stakeholder_communications: {
        Row: {
          attachments: string[] | null
          communication_type: string
          content: string
          created_at: string | null
          id: string
          project_id: string | null
          recipients: string[] | null
          response_deadline: string | null
          response_required: boolean | null
          sentiment: string | null
          stakeholder_type: string
          status: string | null
          subject: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          attachments?: string[] | null
          communication_type: string
          content: string
          created_at?: string | null
          id?: string
          project_id?: string | null
          recipients?: string[] | null
          response_deadline?: string | null
          response_required?: boolean | null
          sentiment?: string | null
          stakeholder_type: string
          status?: string | null
          subject: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          attachments?: string[] | null
          communication_type?: string
          content?: string
          created_at?: string | null
          id?: string
          project_id?: string | null
          recipients?: string[] | null
          response_deadline?: string | null
          response_required?: boolean | null
          sentiment?: string | null
          stakeholder_type?: string
          status?: string | null
          subject?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stakeholder_communications_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      verification_documents: {
        Row: {
          admin_notes: string | null
          document_type: string
          file_name: string | null
          file_url: string
          id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["verification_status"] | null
          uploaded_at: string | null
          user_id: string
        }
        Insert: {
          admin_notes?: string | null
          document_type: string
          file_name?: string | null
          file_url: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["verification_status"] | null
          uploaded_at?: string | null
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          document_type?: string
          file_name?: string | null
          file_url?: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["verification_status"] | null
          uploaded_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      work_experience: {
        Row: {
          candidate_id: string
          company_name: string
          created_at: string
          duties: string | null
          end_date: string | null
          id: string
          is_current: boolean | null
          job_title: string
          location: string | null
          mine_name: string | null
          mining_type: string | null
          reason_for_leaving: string | null
          reference_contact: string | null
          reference_name: string | null
          start_date: string
          updated_at: string
        }
        Insert: {
          candidate_id: string
          company_name: string
          created_at?: string
          duties?: string | null
          end_date?: string | null
          id?: string
          is_current?: boolean | null
          job_title: string
          location?: string | null
          mine_name?: string | null
          mining_type?: string | null
          reason_for_leaving?: string | null
          reference_contact?: string | null
          reference_name?: string | null
          start_date: string
          updated_at?: string
        }
        Update: {
          candidate_id?: string
          company_name?: string
          created_at?: string
          duties?: string | null
          end_date?: string | null
          id?: string
          is_current?: boolean | null
          job_title?: string
          location?: string | null
          mine_name?: string | null
          mining_type?: string | null
          reason_for_leaving?: string | null
          reference_contact?: string | null
          reference_name?: string | null
          start_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_experience_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      african_region:
      | "southern_africa"
      | "northern_africa"
      | "eastern_africa"
      | "western_africa"
      | "central_africa"
      app_role: "admin" | "moderator" | "user"
      availability_status: "available" | "busy" | "offline"
      business_category:
      | "equipment_owner"
      | "fleet_owner"
      | "service_provider"
      | "mining_company"
      | "contractor"
      | "project_owner"
      | "investor"
      | "candidate"
      dra_verification_status:
      | "unverified"
      | "pending"
      | "verified"
      | "rejected"
      field_type: "greenfield" | "brownfield"
      rfq_status: "draft" | "open" | "closed" | "awarded" | "cancelled"
      user_type: "individual" | "company"
      verification_status: "unverified" | "pending" | "verified" | "rejected"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
  | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
    DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
  : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
    DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
  ? R
  : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
    DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] &
    DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
  ? R
  : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
  | keyof DefaultSchema["Tables"]
  | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
  : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
    Insert: infer I
  }
  ? I
  : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
    Insert: infer I
  }
  ? I
  : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
  | keyof DefaultSchema["Tables"]
  | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
  : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
    Update: infer U
  }
  ? U
  : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
    Update: infer U
  }
  ? U
  : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
  | keyof DefaultSchema["Enums"]
  | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
  : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
  | keyof DefaultSchema["CompositeTypes"]
  | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
  : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  public: {
    Enums: {
      african_region: [
        "southern_africa",
        "northern_africa",
        "eastern_africa",
        "western_africa",
        "central_africa",
      ],
      app_role: ["admin", "moderator", "user"],
      availability_status: ["available", "busy", "offline"],
      business_category: [
        "equipment_owner",
        "fleet_owner",
        "service_provider",
        "mining_company",
        "contractor",
        "project_owner",
        "investor",
        "candidate",
      ],
      dra_verification_status: [
        "unverified",
        "pending",
        "verified",
        "rejected",
      ],
      field_type: ["greenfield", "brownfield"],
      rfq_status: ["draft", "open", "closed", "awarded", "cancelled"],
      user_type: ["individual", "company"],
      verification_status: ["unverified", "pending", "verified", "rejected"],
    },
  },
} as const
