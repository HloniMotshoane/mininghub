import { useState } from "react";
import { format } from "date-fns";
import {
  Loader2,
  ShieldCheck,
  ShieldX,
  Clock,
  CheckCircle,
  XCircle
} from "lucide-react";

import { AdminLayout } from "./AdminLayout";
import { useAllProjectsForAdmin, useUpdateProjectDRAStatus } from "@/hooks/useAdmin";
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

// Define strict structure for what the hook returns
interface AdminProject {
  id: string;
  title: string;
  project_type: string | null;
  african_region: string | null;
  dra_verification_status: string | null;
  created_at: string;
  profiles: {
    full_name: string | null;
    company_name: string | null;
  } | null;
}

export default function AdminProjects() {
  // Cast the hook return to the strict interface
  const { data, isLoading } = useAllProjectsForAdmin();
  const projects = data as unknown as AdminProject[] | undefined;

  const updateDRAStatus = useUpdateProjectDRAStatus();

  const [selectedProject, setSelectedProject] = useState<AdminProject | null>(null);
  const [actionType, setActionType] = useState<"verify" | "reject" | null>(null);
  const [notes, setNotes] = useState("");

  const getStatusBadge = (status: string | null) => {
    switch (status) {
      case "verified":
        return <Badge className="bg-green-500/10 text-green-600 hover:bg-green-500/20"><ShieldCheck className="h-3 w-3 mr-1" /> Verified</Badge>;
      case "pending":
        return <Badge className="bg-amber-500/10 text-amber-600 hover:bg-amber-500/20"><Clock className="h-3 w-3 mr-1" /> Pending</Badge>;
      case "rejected":
        return <Badge className="bg-red-500/10 text-red-600 hover:bg-red-500/20"><ShieldX className="h-3 w-3 mr-1" /> Rejected</Badge>;
      default:
        return <Badge variant="secondary">Unverified</Badge>;
    }
  };

  const handleAction = async () => {
    if (!selectedProject || !actionType) return;

    await updateDRAStatus.mutateAsync({
      projectId: selectedProject.id,
      status: actionType === "verify" ? "verified" : "rejected",
      notes: notes || undefined,
    });

    setSelectedProject(null);
    setActionType(null);
    setNotes("");
  };

  const regionLabels: Record<string, string> = {
    southern_africa: "Southern Africa",
    northern_africa: "Northern Africa",
    eastern_africa: "Eastern Africa",
    western_africa: "Western Africa",
    central_africa: "Central Africa",
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Project DRA Verification</h1>
          <p className="text-muted-foreground">
            Review and verify project legitimacy
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Projects</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : projects && projects.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Owner</TableHead>
                      <TableHead>Region</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>DRA Status</TableHead>
                      <TableHead>Posted</TableHead>
                      <TableHead className="w-[120px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {projects.map((project) => (
                      <TableRow key={project.id}>
                        <TableCell className="font-medium max-w-[200px] truncate">
                          {project.title}
                        </TableCell>
                        <TableCell>
                          {project.profiles?.company_name || project.profiles?.full_name || "-"}
                        </TableCell>
                        <TableCell>
                          {project.african_region ? regionLabels[project.african_region] || project.african_region : "-"}
                        </TableCell>
                        <TableCell className="capitalize">{project.project_type}</TableCell>
                        <TableCell>{getStatusBadge(project.dra_verification_status)}</TableCell>
                        <TableCell>
                          {format(new Date(project.created_at), "MMM d, yyyy")}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setSelectedProject(project);
                                setActionType("verify");
                              }}
                              title="Verify"
                            >
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setSelectedProject(project);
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
                No projects found
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Action Dialog */}
      <Dialog
        open={!!selectedProject && !!actionType}
        onOpenChange={() => {
          setSelectedProject(null);
          setActionType(null);
          setNotes("");
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === "verify" ? "Verify Project" : "Reject Project"}
            </DialogTitle>
            <DialogDescription>
              {actionType === "verify"
                ? "Confirm DRA verification for this project. This will award the DRA Verified badge."
                : "Reject this project's DRA verification. Please provide a reason."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-1">Project</p>
              <p className="text-sm text-muted-foreground">{selectedProject?.title}</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Notes {actionType === "reject" && "*"}</p>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  actionType === "verify"
                    ? "Optional notes about the verification..."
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
                setSelectedProject(null);
                setActionType(null);
                setNotes("");
              }}
            >
              Cancel
            </Button>
            <Button
              variant={actionType === "verify" ? "default" : "destructive"}
              onClick={handleAction}
              disabled={updateDRAStatus.isPending || (actionType === "reject" && !notes)}
            >
              {updateDRAStatus.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {actionType === "verify" ? "Verify Project" : "Reject Project"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}