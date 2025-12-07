import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { BusinessCategory, CategoryDetails } from "@/types/profile";

interface CategoryOnboardingFormProps {
  category: BusinessCategory;
  details: CategoryDetails;
  onChange: (details: CategoryDetails) => void;
}

// --- Constants (Kept in-file as requested) ---

export const EQUIPMENT_SPECIALIZATIONS = [
  "Excavators",
  "Loaders",
  "Dozers",
  "Drill Rigs",
  "Crushers",
  "Conveyors",
  "Graders",
  "Dump Trucks",
];

export const FLEET_ROUTES = [
  "Gauteng",
  "Mpumalanga",
  "Limpopo",
  "North West",
  "Free State",
  "KwaZulu-Natal",
  "Northern Cape",
  "Western Cape",
  "Eastern Cape",
];

export const SERVICE_CATEGORIES = [
  "Drilling & Blasting",
  "Earthmoving",
  "Crushing & Screening",
  "Logistics & Transport",
  "Technical Consulting",
  "Safety Training",
  "Environmental Services",
  "Maintenance & Repairs",
];

export const SAFETY_CERTIFICATIONS = [
  "SAMTRAC",
  "COMSOC",
  "ISO 45001",
  "NOSA Grade",
  "Mining Qualification Authority",
  "First Aid Certificate",
];

export const MINING_TYPES = [
  "Open-pit Mining",
  "Underground Mining",
  "Quarrying",
  "Alluvial Mining",
  "Coal Mining",
  "Gold Mining",
  "Platinum Mining",
  "Chrome Mining",
];

export const CONTRACT_TYPES = [
  "Drilling",
  "Blasting",
  "Load & Haul",
  "Crushing",
  "Rehabilitation",
  "Infrastructure Development",
  "Maintenance",
];

// --- Main Component ---

export function CategoryOnboardingForm({
  category,
  details,
  onChange,
}: CategoryOnboardingFormProps) {

  const handleCheckboxChange = (
    field: keyof CategoryDetails,
    value: string,
    checked: boolean
  ) => {
    const currentValues = details[field];

    // Strict Type Guard: Ensure we are working with an array to prevent runtime errors
    const currentArray = Array.isArray(currentValues)
      ? (currentValues as string[])
      : [];

    const newArray = checked
      ? [...currentArray, value]
      : currentArray.filter((v) => v !== value);

    onChange({ ...details, [field]: newArray });
  };

  const handleNumberChange = (field: keyof CategoryDetails, value: string) => {
    // Handle empty string as undefined, otherwise parse to number
    // This prevents "NaN" issues in the database
    const numberValue = value === "" ? undefined : Number(value);
    onChange({ ...details, [field]: numberValue });
  };

  switch (category) {
    case "equipment_owner":
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Types of Equipment You Own</Label>
            <div className="grid grid-cols-2 gap-2">
              {EQUIPMENT_SPECIALIZATIONS.map((spec) => (
                <div key={spec} className="flex items-center space-x-2">
                  <Checkbox
                    id={`spec-${spec}`}
                    checked={(details.specializations || []).includes(spec)}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange("specializations", spec, checked as boolean)
                    }
                  />
                  <Label htmlFor={`spec-${spec}`} className="text-sm cursor-pointer font-normal">
                    {spec}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="total_equipment">Total Equipment Count</Label>
              <Input
                id="total_equipment"
                type="number"
                min="1"
                value={details.total_equipment ?? ""}
                onChange={(e) => handleNumberChange("total_equipment", e.target.value)}
                placeholder="e.g., 5"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="years_experience">Years in Business</Label>
              <Input
                id="years_experience"
                type="number"
                min="0"
                value={details.years_experience ?? ""}
                onChange={(e) => handleNumberChange("years_experience", e.target.value)}
                placeholder="e.g., 10"
              />
            </div>
          </div>
        </div>
      );

    case "fleet_owner":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fleet_size">Fleet Size (Vehicles)</Label>
              <Input
                id="fleet_size"
                type="number"
                min="1"
                value={details.fleet_size ?? ""}
                onChange={(e) => handleNumberChange("fleet_size", e.target.value)}
                placeholder="e.g., 10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tonnage_capacity">Total Tonnage Capacity</Label>
              <Input
                id="tonnage_capacity"
                value={details.tonnage_capacity || ""}
                onChange={(e) => onChange({ ...details, tonnage_capacity: e.target.value })}
                placeholder="e.g., 500 tons"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Operating Routes/Regions</Label>
            <div className="grid grid-cols-3 gap-2">
              {FLEET_ROUTES.map((route) => (
                <div key={route} className="flex items-center space-x-2">
                  <Checkbox
                    id={`route-${route}`}
                    checked={(details.routes || []).includes(route)}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange("routes", route, checked as boolean)
                    }
                  />
                  <Label htmlFor={`route-${route}`} className="text-sm cursor-pointer font-normal">
                    {route}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "service_provider":
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Services You Offer</Label>
            <div className="grid grid-cols-2 gap-2">
              {SERVICE_CATEGORIES.map((service) => (
                <div key={service} className="flex items-center space-x-2">
                  <Checkbox
                    id={`service-${service}`}
                    checked={(details.services_offered || []).includes(service)}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange("services_offered", service, checked as boolean)
                    }
                  />
                  <Label htmlFor={`service-${service}`} className="text-sm cursor-pointer font-normal">
                    {service}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="experience_level">Experience Level</Label>
            <Select
              value={details.experience_level || ""}
              onValueChange={(value) => onChange({ ...details, experience_level: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select experience level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1-5">1-5 Years</SelectItem>
                <SelectItem value="5-10">5-10 Years</SelectItem>
                <SelectItem value="10+">10+ Years</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Safety Certifications</Label>
            <div className="grid grid-cols-2 gap-2">
              {SAFETY_CERTIFICATIONS.map((cert) => (
                <div key={cert} className="flex items-center space-x-2">
                  <Checkbox
                    id={`cert-${cert}`}
                    checked={(details.certifications || []).includes(cert)}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange("certifications", cert, checked as boolean)
                    }
                  />
                  <Label htmlFor={`cert-${cert}`} className="text-sm cursor-pointer font-normal">
                    {cert}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "mining_company":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company_size">Company Size</Label>
              <Select
                value={details.company_size || ""}
                onValueChange={(value) => onChange({ ...details, company_size: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select company size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small (1-50 employees)</SelectItem>
                  <SelectItem value="medium">Medium (51-200 employees)</SelectItem>
                  <SelectItem value="large">Large (201-1000 employees)</SelectItem>
                  <SelectItem value="enterprise">Enterprise (1000+ employees)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="active_sites">Number of Active Sites</Label>
              <Input
                id="active_sites"
                type="number"
                min="0"
                value={details.active_sites ?? ""}
                onChange={(e) => handleNumberChange("active_sites", e.target.value)}
                placeholder="e.g., 3"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Types of Mining Operations</Label>
            <div className="grid grid-cols-2 gap-2">
              {MINING_TYPES.map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={`mining-${type}`}
                    checked={(details.mining_types || []).includes(type)}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange("mining_types", type, checked as boolean)
                    }
                  />
                  <Label htmlFor={`mining-${type}`} className="text-sm cursor-pointer font-normal">
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "contractor":
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Contract Specializations</Label>
            <div className="grid grid-cols-2 gap-2">
              {CONTRACT_TYPES.map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={`contract-${type}`}
                    checked={(details.contract_types || []).includes(type)}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange("contract_types", type, checked as boolean)
                    }
                  />
                  <Label htmlFor={`contract-${type}`} className="text-sm cursor-pointer font-normal">
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="capacity">Team Capacity</Label>
            <Select
              value={details.capacity || ""}
              onValueChange={(value) => onChange({ ...details, capacity: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select team capacity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1-10">1-10 Workers</SelectItem>
                <SelectItem value="11-50">11-50 Workers</SelectItem>
                <SelectItem value="51-200">51-200 Workers</SelectItem>
                <SelectItem value="200+">200+ Workers</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Safety Certifications</Label>
            <div className="grid grid-cols-2 gap-2">
              {SAFETY_CERTIFICATIONS.map((cert) => (
                <div key={cert} className="flex items-center space-x-2">
                  <Checkbox
                    id={`contractor-cert-${cert}`}
                    checked={(details.safety_certifications || []).includes(cert)}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange("safety_certifications", cert, checked as boolean)
                    }
                  />
                  <Label htmlFor={`contractor-cert-${cert}`} className="text-sm cursor-pointer font-normal">
                    {cert}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "project_owner":
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Types of Projects You Post</Label>
            <div className="grid grid-cols-2 gap-2">
              {["Tenders", "Subcontracting", "Partnerships", "Job Opportunities"].map(
                (type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={`project-${type}`}
                      checked={(details.project_types || []).includes(type)}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange("project_types", type, checked as boolean)
                      }
                    />
                    <Label htmlFor={`project-${type}`} className="text-sm cursor-pointer font-normal">
                      {type}
                    </Label>
                  </div>
                )
              )}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="typical_budget_range">Typical Budget Range</Label>
            <Select
              value={details.typical_budget_range || ""}
              onValueChange={(value) =>
                onChange({ ...details, typical_budget_range: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select budget range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="under-100k">Under R100,000</SelectItem>
                <SelectItem value="100k-500k">R100,000 - R500,000</SelectItem>
                <SelectItem value="500k-1m">R500,000 - R1 Million</SelectItem>
                <SelectItem value="1m-10m">R1 Million - R10 Million</SelectItem>
                <SelectItem value="over-10m">Over R10 Million</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    default:
      return null;
  }
}