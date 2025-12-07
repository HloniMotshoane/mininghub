import {
  Users,
  FolderKanban,
  FileCheck,
  ShieldCheck,
  Clock,
  AlertTriangle
} from "lucide-react";

import { AdminLayout } from "./AdminLayout";
import { useAllUsers, useAllProjectsForAdmin, useAllVerificationDocs } from "@/hooks/useAdmin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminOverview() {
  const { data: users } = useAllUsers();
  const { data: projects } = useAllProjectsForAdmin();
  const { data: verificationDocs } = useAllVerificationDocs();

  // Helper to safely count items
  const safeCount = (arr: unknown[] | undefined) => arr?.length || 0;

  const stats = {
    totalUsers: safeCount(users),
    verifiedUsers: users?.filter((u) => u.verification_status === "verified").length || 0,
    pendingVerifications: verificationDocs?.filter((d) => d.status === "pending").length || 0,
    totalProjects: safeCount(projects),
    draVerifiedProjects: projects?.filter((p) => p.dra_verification_status === "verified").length || 0,
    pendingDRA: projects?.filter((p) => p.dra_verification_status === "pending").length || 0,
    totalDocs: safeCount(verificationDocs),
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Admin Overview</h1>
          <p className="text-muted-foreground">
            Platform statistics and quick actions
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">
                {stats.verifiedUsers} verified accounts
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pending Verifications</CardTitle>
              <Clock className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-500">{stats.pendingVerifications}</div>
              <p className="text-xs text-muted-foreground">
                Documents awaiting review
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
              <FolderKanban className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalProjects}</div>
              <p className="text-xs text-muted-foreground">
                {stats.draVerifiedProjects} DRA verified
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">DRA Verified Projects</CardTitle>
              <ShieldCheck className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">{stats.draVerifiedProjects}</div>
              <p className="text-xs text-muted-foreground">
                Fully verified listings
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pending DRA Review</CardTitle>
              <AlertTriangle className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-500">{stats.pendingDRA}</div>
              <p className="text-xs text-muted-foreground">
                Projects awaiting verification
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Verification Docs</CardTitle>
              <FileCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalDocs}</div>
              <p className="text-xs text-muted-foreground">
                Total uploaded documents
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}