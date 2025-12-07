import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageSquare, Loader2 } from "lucide-react";

import { useAuth } from "@/contexts/AuthContext";
import { useStartConversation } from "@/hooks/useMessages";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export type ListingType = "equipment" | "service" | "opportunity";

interface ContactOwnerButtonProps {
  ownerId: string;
  ownerName?: string;
  listingTitle: string;
  listingType: ListingType;
  className?: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "link";
}

export function ContactOwnerButton({
  ownerId,
  ownerName,
  listingTitle,
  listingType,
  className,
  variant = "default",
}: ContactOwnerButtonProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const startConversation = useStartConversation();
  const [showLoginDialog, setShowLoginDialog] = useState(false);

  const handleContact = async () => {
    if (!user) {
      setShowLoginDialog(true);
      return;
    }

    if (user.id === ownerId) {
      return; // Can't message yourself
    }

    try {
      const conversationId = await startConversation.mutateAsync(ownerId);
      // Pass context so the message screen knows what this is about
      navigate(
        `/dashboard/messages?conversation=${conversationId}&context=${listingType}:${encodeURIComponent(
          listingTitle
        )}`
      );
    } catch (error) {
      console.error("Failed to start conversation:", error);
    }
  };

  const getButtonLabel = () => {
    switch (listingType) {
      case "opportunity":
        return "Contact Project Owner";
      case "service":
        return "Message Provider";
      default:
        return "Contact Owner";
    }
  };

  // Don't render anything if the user is looking at their own listing
  if (user?.id === ownerId) {
    return null;
  }

  return (
    <>
      <Button
        onClick={handleContact}
        disabled={startConversation.isPending}
        variant={variant}
        className={className}
      >
        {startConversation.isPending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <MessageSquare className="mr-2 h-4 w-4" />
        )}
        {getButtonLabel()}
      </Button>

      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sign in Required</DialogTitle>
            <DialogDescription>
              You need to sign in to contact {ownerName || "the owner"}.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLoginDialog(false)}>
              Cancel
            </Button>
            <Button onClick={() => navigate("/auth")}>Sign In</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}