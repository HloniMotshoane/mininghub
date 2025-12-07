export interface MiningRoleCategory {
    id: string;
    name: string;
    category_group: string;
}

export interface CandidateProfile {
    id: string;
    email?: string;
    full_name?: string;
    photo_url?: string | null;
    admin_verified?: boolean;
    availability_status: "available" | "employed" | "not_looking";
    total_mining_experience_years: number;
    preferred_locations?: string[];
    role_category_ids?: string[];
    // Add other fields as they appear in your DB
}

export interface TalentSearchFilters {
    roleCategory?: string;
    location?: string;
    minExperience?: number;
    availabilityStatus?: string;
    verifiedOnly?: boolean;
}