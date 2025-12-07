export type BusinessCategory =
    | "equipment_owner"
    | "fleet_owner"
    | "service_provider"
    | "mining_company"
    | "contractor"
    | "project_owner"
    | "investor"
    | "candidate";

export type VerificationStatus = "unverified" | "pending" | "verified" | "rejected";

export interface CategoryDetails {
    // Equipment Owner
    specializations?: string[];
    total_equipment?: number;
    years_experience?: number;

    // Fleet Owner
    fleet_size?: number;
    tonnage_capacity?: string;
    routes?: string[];

    // Service Provider
    services_offered?: string[];
    experience_level?: string;
    certifications?: string[];

    // Mining Company
    company_size?: string;
    active_sites?: number;
    mining_types?: string[];

    // Contractor
    contract_types?: string[];
    capacity?: string;
    safety_certifications?: string[];

    // Project Owner
    project_types?: string[];
    typical_budget_range?: string;

    // Generic / Other
    [key: string]: string | number | string[] | undefined;
}

export interface Profile {
    id: string;
    email?: string;
    full_name?: string;
    company_name?: string;
    avatar_url?: string;

    // Contact & Bio
    phone?: string | null;
    location?: string | null;
    bio?: string | null;

    // Business Logic
    business_category?: BusinessCategory;
    user_type?: "individual" | "company";
    category_details?: CategoryDetails;

    // Verification
    verification_status?: VerificationStatus;

    // Timestamps
    created_at?: string;
    updated_at?: string;
}