import { useState } from "react";
import { Loader2 } from "lucide-react";

import { useCreateInvestorInterest } from "@/hooks/useInvestorInterests";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface InvestorInterestFormProps {
  projectId: string;
  projectTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

const INTEREST_TYPES = [
  { value: "full_investment", label: "Full Investment" },
  { value: "partial_investment", label: "Partial Investment" },
  { value: "partnership", label: "Partnership" },
  { value: "joint_venture", label: "Joint Venture" },
];

const CONTACT_PREFERENCES = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "platform_message", label: "Platform Message" },
];

export function InvestorInterestForm({
  projectId,
  projectTitle,
  isOpen,
  onClose,
}: InvestorInterestFormProps) {
  const createInterest = useCreateInvestorInterest();

  const [formData, setFormData] = useState({
    interest_type: "",
    investment_range_min: "",
    investment_range_max: "",
    message: "",
    contact_preference: "email",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await createInterest.mutateAsync({
      project_id: projectId,
      interest_type: formData.interest_type,
      investment_range_min: formData.investment_range_min
        ? parseFloat(formData.investment_range_min)
        : null,
      investment_range_max: formData.investment_range_max
        ? parseFloat(formData.investment_range_max)
        : null,
      message: formData.message || null,
      contact_preference: formData.contact_preference,
    });

    onClose();
    // Reset form
    setFormData({
      interest_type: "",
      investment_range_min: "",
      investment_range_max: "",
      message: "",
      contact_preference: "email",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Express Interest</DialogTitle>
          <DialogDescription>
            Submit your interest in <span className="font-semibold text-foreground">"{projectTitle}"</span>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="interest_type">Interest Type *</Label>
            <Select
              value={formData.interest_type}
              onValueChange={(value) =>
                setFormData({ ...formData, interest_type: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select interest type" />
              </SelectTrigger>
              <SelectContent>
                {INTEREST_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="investment_range_min">Min Investment (R)</Label>
              <Input
                id="investment_range_min"
                type="number"
                min="0"
                value={formData.investment_range_min}
                onChange={(e) =>
                  setFormData({ ...formData, investment_range_min: e.target.value })
                }
                placeholder="0"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="investment_range_max">Max Investment (R)</Label>
              <Input
                id="investment_range_max"
                type="number"
                min="0"
                value={formData.investment_range_max}
                onChange={(e) =>
                  setFormData({ ...formData, investment_range_max: e.target.value })
                }
                placeholder="0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact_preference">Preferred Contact Method</Label>
            <Select
              value={formData.contact_preference}
              onValueChange={(value) =>
                setFormData({ ...formData, contact_preference: value })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CONTACT_PREFERENCES.map((pref) => (
                  <SelectItem key={pref.value} value={pref.value}>
                    {pref.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message (Optional)</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Describe your interest and any questions you have..."
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createInterest.isPending || !formData.interest_type}
            >
              {createInterest.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Submit Interest
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}