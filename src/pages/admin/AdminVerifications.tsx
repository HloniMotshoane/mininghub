import { useState } from "react";
import { format } from "date-fns";
import {
  Loader2,
  CheckCircle,
  XCircle,
  Clock,
  ExternalLink
} from "lucide-react";

import { AdminLayout } from "./AdminLayout";
import { useAllVerificationDocs, useUpdateVerificationStatus } from "@/hooks/useAdmin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Interface for what the hook returns
interface VerificationDoc {
  id: string;
  document_type: string;
  file_url: string;
  file_name: string | null;
  status: "pending" | "verified" | "rejected";
  uploaded_at: string;
  profiles: {
    full_name: string | null;
    company_name: string | null;
    email: string;
  } | null;
}

export default function AdminVerifications() {
  const { data, isLoading } = useAllVerificationDocs();
  const docs = data as unknown as VerificationDoc[] | undefined;

  const updateStatus = useUpdateVerificationStatus();

  const [selectedDoc, setSelectedDoc] = useState<VerificationDoc | null>(null);
  const [actionType, setActionType] = useState<"verify" | "reject" | null>(null);
  const [notes, setNotes] = useState("");

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return <Badge className="bg-green-500/10 text-green-600 hover:bg-green-500/20"><CheckCircle className="h-3 w-3 mr-1" /> Verified</Badge>;
      case "pending":
        return <Badge className="bg-amber-500/10 text-amber-600 hover:bg-amber-500/20"><Clock className="h-3 w-3 mr-1" /> Pending</Badge>;
      case "rejected":
        return <Badge className="bg-red-500/10 text-red-600 hover:bg-red-500/20"><XCircle className="h-3 w-3 mr-1" /> Rejected</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const handleAction = async () => {
    if (!selectedDoc || !actionType) return;

    await updateStatus.mutateAsync({
      docId: selectedDoc.id,
      status: actionType === "verify" ? "verified" : "rejected",
      adminNotes: notes || undefined,
    });

    setSelectedDoc(null);
    setActionType(null);
    setNotes("");
  };

  const getDocumentTypeLabel = (type: string) => {
    return type.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Verification Documents</h1>
          <p className="text-muted-foreground">
            Review and approve user verification documents
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Documents</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : docs && docs.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Document Type</TableHead>
                      <TableHead>File</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Uploaded</TableHead>
                      <TableHead className="w-[120px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {docs.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell className="font-medium">
                          {doc.profiles?.company_name || doc.profiles?.full_name || "-"}
                        </TableCell>
                        <TableCell>{getDocumentTypeLabel(doc.document_type)}</TableCell>
                        <TableCell>
                          <a
                            href={doc.file_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-primary hover:underline"
                          >
                            {doc.file_name || "View"}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </TableCell>
                        <TableCell>{getStatusBadge(doc.status)}</TableCell>
                        <TableCell>
                          {format(new Date(doc.uploaded_at), "MMM d, yyyy")}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setSelectedDoc(doc);
                                setActionType("verify");
                              }}
                              title="Approve"
                            >
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setSelectedDoc(doc);
                                setActionType("reject");
                              }}
                              title="Reject"
                            >
                              <XCircle className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No verification documents found
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Action Dialog */}
      <Dialog
        open={!!selectedDoc && !!actionType}
        onOpenChange={() => {
          setSelectedDoc(null);
          setActionType(null);
          setNotes("");
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === "verify" ? "Approve Document" : "Reject Document"}
            </DialogTitle>
            <DialogDescription>
              {actionType === "verify"
                ? "Confirm this verification document is valid."
                : "Reject this document. Please provide a reason."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-1">Document Type</p>
              <p className="text-sm text-muted-foreground">
                {selectedDoc ? getDocumentTypeLabel(selectedDoc.document_type) : ""}
              </p>
            </div>

            {selectedDoc?.file_url && (
              <div>
                <a
                  href={selectedDoc.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  View Document <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}

            <div className="space-y-2">
              <p className="text-sm font-medium">Notes {actionType === "reject" && "*"}</p>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  actionType === "verify"
                    ? "Optional notes..."
                    : "Reason for rejection..."
                }
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedDoc(null);
                setActionType(null);
                setNotes("");
              }}
            >
              Cancel
            </Button>
            <Button
              variant={actionType === "verify" ? "default" : "destructive"}
              onClick={handleAction}
              disabled={updateStatus.isPending || (actionType === "reject" && !notes)}
            >
              {updateStatus.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {actionType === "verify" ? "Approve" : "Reject"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}