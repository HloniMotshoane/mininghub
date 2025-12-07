import { format } from "date-fns";
import {
  Loader2,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Clock
} from "lucide-react";

import { AdminLayout } from "./AdminLayout";
import { useAllUsers, useUpdateProfileVerification } from "@/hooks/useAdmin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function AdminUsers() {
  const { data: users, isLoading } = useAllUsers();
  const updateVerification = useUpdateProfileVerification();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return <Badge className="bg-green-500/10 text-green-600 hover:bg-green-500/20"><CheckCircle className="h-3 w-3 mr-1" /> Verified</Badge>;
      case "pending":
        return <Badge className="bg-amber-500/10 text-amber-600 hover:bg-amber-500/20"><Clock className="h-3 w-3 mr-1" /> Pending</Badge>;
      case "rejected":
        return <Badge className="bg-red-500/10 text-red-600 hover:bg-red-500/20"><XCircle className="h-3 w-3 mr-1" /> Rejected</Badge>;
      default:
        return <Badge variant="secondary">Unverified</Badge>;
    }
  };

  const getCategoryLabel = (category: string | null) => {
    if (!category) return "-";
    return category.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-muted-foreground">
            View and manage all registered users
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Users</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : users && users.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">
                          {user.full_name || "-"}
                        </TableCell>
                        <TableCell>{user.company_name || "-"}</TableCell>
                        <TableCell>{getCategoryLabel(user.business_category)}</TableCell>
                        <TableCell className="capitalize">{user.user_type}</TableCell>
                        <TableCell>{getStatusBadge(user.verification_status)}</TableCell>
                        <TableCell>
                          {format(new Date(user.created_at), "MMM d, yyyy")}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() =>
                                  updateVerification.mutate({
                                    userId: user.id,
                                    status: "verified",
                                  })
                                }
                              >
                                <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                                Mark Verified
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() =>
                                  updateVerification.mutate({
                                    userId: user.id,
                                    status: "pending",
                                  })
                                }
                              >
                                <Clock className="h-4 w-4 mr-2 text-amber-500" />
                                Mark Pending
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() =>
                                  updateVerification.mutate({
                                    userId: user.id,
                                    status: "rejected",
                                  })
                                }
                              >
                                <XCircle className="h-4 w-4 mr-2 text-red-500" />
                                Mark Rejected
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No users found
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}