import { Link } from "react-router-dom";
import {
  Truck, Wrench, FolderKanban, Shield, Plus, ArrowRight,
  FileText, Users, TrendingUp, Heart, Briefcase, UserSearch,
  CheckCircle2, Clock
} from "lucide-react";

import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useProfile } from "@/hooks/useProfile";
import { useMyEquipment } from "@/hooks/useEquipment";
import { useMyServices } from "@/hooks/useServices";
import { useMyProjects } from "@/hooks/useProjects";
import { useCandidateProfile } from "@/hooks/useCandidateProfile";
import { useCandidateShortlistStatus } from "@/hooks/useCandidateShortlistStatus";
import { useInvestorInterestsDashboard, useProjectOwnerInterests } from "@/hooks/useInvestorDashboard";
import { useShortlists } from "@/hooks/useShortlists";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// --- Sub Components ---

function CandidateOverview() {
  const { candidateProfile } = useCandidateProfile();
  const { data: shortlists } = useCandidateShortlistStatus();

  const stats = [
    {
      label: "Profile Completion",
      value: `${candidateProfile?.profile_completion_percentage || 0}%`,
      icon: FileText,
      href: "/dashboard/candidate-profile",
      color: "text-blue-500",
    },
    {
      label: "Times Shortlisted",
      value: shortlists?.length || 0,
      icon: Heart,
      href: "/dashboard/shortlist-status",
      color: "text-pink-500",
    },
    {
      label: "Verification Status",
      value: candidateProfile?.admin_verified ? "Verified" : "Pending",
      icon: Shield,
      href: "/dashboard/certificates",
      color: candidateProfile?.admin_verified ? "text-green-500" : "text-yellow-500",
    },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="hover:border-primary/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">{stat.value}</span>
                <Link to={stat.href}>
                  <Button variant="ghost" size="sm">
                    View <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/dashboard/candidate-profile">
              <FileText className="mr-2 h-4 w-4" />
              Complete Profile
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/dashboard/certificates">
              <Shield className="mr-2 h-4 w-4" />
              Upload Certificates
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/dashboard/work-history">
              <Briefcase className="mr-2 h-4 w-4" />
              Add Work Experience
            </Link>
          </Button>
        </CardContent>
      </Card>
    </>
  );
}

// Define the interface for the interest data we expect
interface DashboardInterest {
  status: string;
}

function InvestorOverview() {
  const { data } = useInvestorInterestsDashboard();
  const interests = data as unknown as DashboardInterest[] | undefined;

  const pendingCount = interests?.filter((i) => i.status === "pending").length || 0;
  const acceptedCount = interests?.filter((i) => i.status === "accepted").length || 0;

  const stats = [
    {
      label: "Total Interests",
      value: interests?.length || 0,
      icon: TrendingUp,
      href: "/dashboard/investor-interests",
      color: "text-blue-500",
    },
    {
      label: "Pending",
      value: pendingCount,
      icon: Clock,
      href: "/dashboard/investor-interests",
      color: "text-yellow-500",
    },
    {
      label: "Accepted",
      value: acceptedCount,
      icon: CheckCircle2,
      href: "/dashboard/investor-interests",
      color: "text-green-500",
    },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="hover:border-primary/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">{stat.value}</span>
                <Link to={stat.href}>
                  <Button variant="ghost" size="sm">
                    View <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/opportunities">
              <Briefcase className="mr-2 h-4 w-4" />
              Browse Opportunities
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/dashboard/investor-interests">
              <TrendingUp className="mr-2 h-4 w-4" />
              View My Interests
            </Link>
          </Button>
        </CardContent>
      </Card>
    </>
  );
}

function MiningCompanyOverview() {
  const { profile } = useProfile();
  const { shortlists } = useShortlists();
  const { data: projects } = useMyProjects();

  const stats = [
    {
      label: "Shortlisted Candidates",
      value: shortlists?.length || 0,
      icon: Users,
      href: "/dashboard/shortlists",
      color: "text-blue-500",
    },
    {
      label: "Active Projects",
      value: projects?.length || 0,
      icon: FolderKanban,
      href: "/dashboard/projects",
      color: "text-purple-500",
    },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="hover:border-primary/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">{stat.value}</span>
                <Link to={stat.href}>
                  <Button variant="ghost" size="sm">
                    View <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/talent">
              <UserSearch className="mr-2 h-4 w-4" />
              Search Talent
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/dashboard/projects/new">
              <Plus className="mr-2 h-4 w-4" />
              Post Project
            </Link>
          </Button>
          {profile?.verification_status === "unverified" && (
            <Button variant="secondary" asChild>
              <Link to="/dashboard/verification">
                <Shield className="mr-2 h-4 w-4" />
                Get Verified
              </Link>
            </Button>
          )}
        </CardContent>
      </Card>
    </>
  );
}

function ProjectOwnerOverview() {
  const { profile } = useProfile();
  const { data: projects } = useMyProjects();
  const { data: interests } = useProjectOwnerInterests();

  // Cast interests to the known DashboardInterest[] type to avoid `any`
  const interestsTyped = interests as DashboardInterest[] | undefined;

  const stats = [
    {
      label: "My Projects",
      value: projects?.length || 0,
      icon: FolderKanban,
      href: "/dashboard/projects",
      color: "text-purple-500",
    },
    {
      label: "Investor Interests",
      value: interestsTyped?.length || 0,
      icon: TrendingUp,
      href: "/dashboard/investor-interests-received",
      color: "text-green-500",
    },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="hover:border-primary/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">{stat.value}</span>
                <Link to={stat.href}>
                  <Button variant="ghost" size="sm">
                    View <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/dashboard/projects/new">
              <Plus className="mr-2 h-4 w-4" />
              Post New Project
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/dashboard/investor-interests-received">
              <TrendingUp className="mr-2 h-4 w-4" />
              View Investor Interests
            </Link>
          </Button>
          {profile?.verification_status === "unverified" && (
            <Button variant="secondary" asChild>
              <Link to="/dashboard/verification">
                <Shield className="mr-2 h-4 w-4" />
                Get Verified
              </Link>
            </Button>
          )}
        </CardContent>
      </Card>
    </>
  );
}

function DefaultOverview() {
  const { profile } = useProfile();
  const { data: equipment } = useMyEquipment();
  const { data: services } = useMyServices();
  const { data: projects } = useMyProjects();

  const stats = [
    {
      label: "Equipment Listings",
      value: equipment?.length || 0,
      icon: Truck,
      href: "/dashboard/equipment",
      color: "text-blue-500",
    },
    {
      label: "Service Listings",
      value: services?.length || 0,
      icon: Wrench,
      href: "/dashboard/services",
      color: "text-green-500",
    },
    {
      label: "Project Posts",
      value: projects?.length || 0,
      icon: FolderKanban,
      href: "/dashboard/projects",
      color: "text-purple-500",
    },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="hover:border-primary/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">{stat.value}</span>
                <Link to={stat.href}>
                  <Button variant="ghost" size="sm">
                    View <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/dashboard/equipment/new">
              <Plus className="mr-2 h-4 w-4" />
              Add Equipment
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/dashboard/services/new">
              <Plus className="mr-2 h-4 w-4" />
              Add Service
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/dashboard/projects/new">
              <Plus className="mr-2 h-4 w-4" />
              Post Project
            </Link>
          </Button>
          {profile?.verification_status === "unverified" && (
            <Button variant="secondary" asChild>
              <Link to="/dashboard/verification">
                <Shield className="mr-2 h-4 w-4" />
                Get Verified
              </Link>
            </Button>
          )}
        </CardContent>
      </Card>
    </>
  );
}

// --- Main Page Component ---

export default function DashboardOverview() {
  const { profile } = useProfile();
  const businessCategory = profile?.business_category;

  const verificationStatusColor: Record<string, string> = {
    unverified: "bg-muted text-muted-foreground",
    pending: "bg-yellow-500/10 text-yellow-500",
    verified: "bg-green-500/10 text-green-500",
    rejected: "bg-destructive/10 text-destructive",
  };

  const renderOverviewContent = () => {
    switch (businessCategory) {
      case "candidate":
        return <CandidateOverview />;
      case "investor":
        return <InvestorOverview />;
      case "mining_company":
        return <MiningCompanyOverview />;
      case "project_owner":
        return <ProjectOwnerOverview />;
      default:
        return <DefaultOverview />;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              Welcome back, {profile?.full_name || profile?.company_name || "User"}!
            </h1>
            <p className="text-muted-foreground">Here's an overview of your activity.</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={verificationStatusColor[profile?.verification_status || "unverified"]}>
              <Shield className="mr-1 h-3 w-3" />
              {profile?.verification_status || "Unverified"}
            </Badge>
          </div>
        </div>

        {renderOverviewContent()}
      </div>
    </DashboardLayout>
  );
}