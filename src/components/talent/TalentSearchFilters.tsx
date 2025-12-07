import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

import { useMiningRoleCategories } from "@/hooks/useTalentSearch";
import type { TalentSearchFilters, MiningRoleCategory } from "@/types/talent";

interface TalentSearchFiltersProps {
  filters: TalentSearchFilters;
  onChange: (filters: TalentSearchFilters) => void;
}

export function TalentSearchFilters({
  filters,
  onChange,
}: TalentSearchFiltersProps) {
  const { data: roleCategories } = useMiningRoleCategories();

  // Group categories safely
  const groupedCategories = roleCategories?.reduce(
    (acc, cat) => {
      const group = cat.category_group || "Other";
      if (!acc[group]) {
        acc[group] = [];
      }
      acc[group].push(cat);
      return acc;
    },
    {} as Record<string, MiningRoleCategory[]>
  );

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
      <h3 className="font-semibold text-lg">Filter Candidates</h3>

      <div className="space-y-4">
        {/* Role Category Filter */}
        <div className="space-y-2">
          <Label>Role Category</Label>
          <Select
            value={filters.roleCategory || "all"}
            onValueChange={(value) =>
              onChange({
                ...filters,
                roleCategory: value === "all" ? undefined : value,
              })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {groupedCategories &&
                Object.entries(groupedCategories).map(([group, categories]) => (
                  <div key={group}>
                    <div className="px-2 py-1 text-xs font-semibold text-muted-foreground bg-muted">
                      {group}
                    </div>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </div>
                ))}
            </SelectContent>
          </Select>
        </div>

        {/* Location Filter */}
        <div className="space-y-2">
          <Label>Location</Label>
          <Input
            placeholder="e.g., Gauteng, Johannesburg"
            value={filters.location || ""}
            onChange={(e) =>
              onChange({ ...filters, location: e.target.value || undefined })
            }
          />
        </div>

        {/* Experience Filter */}
        <div className="space-y-2">
          <Label>Minimum Experience (years)</Label>
          <Select
            value={filters.minExperience?.toString() || "any"}
            onValueChange={(value) =>
              onChange({
                ...filters,
                minExperience: value === "any" ? undefined : parseInt(value),
              })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Any Experience" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any Experience</SelectItem>
              <SelectItem value="1">1+ years</SelectItem>
              <SelectItem value="3">3+ years</SelectItem>
              <SelectItem value="5">5+ years</SelectItem>
              <SelectItem value="10">10+ years</SelectItem>
              <SelectItem value="15">15+ years</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Availability Filter */}
        <div className="space-y-2">
          <Label>Availability Status</Label>
          <Select
            value={filters.availabilityStatus || "any"}
            onValueChange={(value) =>
              onChange({
                ...filters,
                availabilityStatus: value === "any" ? undefined : value,
              })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Any Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any Status</SelectItem>
              <SelectItem value="available">Available</SelectItem>
              <SelectItem value="employed">Currently Employed</SelectItem>
              <SelectItem value="not_looking">Not Looking</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Verified Filter */}
        <div className="flex items-center space-x-2">
          <Checkbox
            id="verified"
            checked={filters.verifiedOnly || false}
            onCheckedChange={(checked) =>
              onChange({ ...filters, verifiedOnly: checked === true })
            }
          />
          <Label
            htmlFor="verified"
            className="text-sm font-normal cursor-pointer"
          >
            Verified profiles only
          </Label>
        </div>
      </div>
    </div>
  );
}