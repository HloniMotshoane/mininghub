import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Truck,
  Wrench,
  FolderKanban,
  MessageSquare,
  Shield,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  FileText,
  Users,
  TrendingUp,
  Briefcase,
  UserSearch,
  Heart,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { useAuth } from "@/contexts/AuthContext";
import { useProfile } from "@/hooks/useProfile";
import { useIsAdmin } from "@/hooks/useAdmin";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// --- Types Defined Locally ---

export type BusinessCategory =
  | "equipment_owner"
  | "fleet_owner"
  | "service_provider"
  | "mining_company"
  | "contractor"
  | "project_owner"
  | "investor"
  | "candidate";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
}

// --- Navigation Configuration ---

const COMMON_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
];

const MESSAGE_ITEM: NavItem = {
  href: "/dashboard/messages",
  label: "Messages",
  icon: MessageSquare,
};

const SETTINGS_ITEM: NavItem = {
  href: "/dashboard/settings",
  label: "Settings",
  icon: Settings,
};

const VERIFICATION_ITEM: NavItem = {
  href: "/dashboard/verification",
  label: "Verification",
  icon: Shield,
};

const RFQ_ITEM: NavItem = {
  href: "/dashboard/rfq",
  label: "RFQ Requests",
  icon: FileText,
};

const CATEGORY_NAV_ITEMS: Record<BusinessCategory, NavItem[]> = {
  candidate: [
    { href: "/dashboard/candidate-profile", label: "My CV Profile", icon: FileText },
    { href: "/dashboard/work-history", label: "Work History", icon: FolderKanban },
    { href: "/dashboard/certificates", label: "Certificates", icon: Shield },
    { href: "/dashboard/shortlist-status", label: "Who Shortlisted Me", icon: Heart },
  ],
  investor: [
    { href: "/dashboard/investor-interests", label: "My Interests", icon: TrendingUp },
    { href: "/opportunities", label: "Browse Opportunities", icon: Briefcase },
  ],
  mining_company: [
    { href: "/talent", label: "Search Talent", icon: UserSearch },
    { href: "/dashboard/shortlists", label: "My Shortlists", icon: Users },
    { href: "/dashboard/projects", label: "My Projects", icon: FolderKanban },
    RFQ_ITEM,
    VERIFICATION_ITEM,
  ],
  project_owner: [
    { href: "/dashboard/projects", label: "My Projects", icon: FolderKanban },
    { href: "/dashboard/investor-interests-received", label: "Investor Interests", icon: TrendingUp },
    RFQ_ITEM,
    VERIFICATION_ITEM,
  ],
  equipment_owner: [
    { href: "/dashboard/equipment", label: "My Equipment", icon: Truck },
    RFQ_ITEM,
    VERIFICATION_ITEM,
  ],
  fleet_owner: [
    { href: "/dashboard/equipment", label: "My Fleet", icon: Truck },
    RFQ_ITEM,
    VERIFICATION_ITEM,
  ],
  service_provider: [
    { href: "/dashboard/services", label: "My Services", icon: Wrench },
    RFQ_ITEM,
    VERIFICATION_ITEM,
  ],
  contractor: [
    { href: "/dashboard/projects", label: "My Projects", icon: FolderKanban },
    { href: "/dashboard/services", label: "My Services", icon: Wrench },
    RFQ_ITEM,
    VERIFICATION_ITEM,
  ],
};

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { href: "/dashboard/equipment", label: "My Equipment", icon: Truck },
  { href: "/dashboard/services", label: "My Services", icon: Wrench },
  { href: "/dashboard/projects", label: "My Projects", icon: FolderKanban },
  RFQ_ITEM,
  VERIFICATION_ITEM,
];

// --- Component ---

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const { user, signOut } = useAuth();
  const { profile } = useProfile();
  const { data: isAdmin } = useIsAdmin();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const displayName =
    profile?.company_name || profile?.full_name || user?.email || "User";

  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const businessCategory = profile?.business_category as BusinessCategory | undefined;

  const getNavItems = (): NavItem[] => {
    const specificItems = businessCategory
      ? CATEGORY_NAV_ITEMS[businessCategory] || DEFAULT_NAV_ITEMS
      : DEFAULT_NAV_ITEMS;

    return [...COMMON_ITEMS, ...specificItems, MESSAGE_ITEM, SETTINGS_ITEM];
  };

  const navItems = getNavItems();

  const getCategoryLabel = (): string => {
    if (!businessCategory) return "User";
    return businessCategory
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile header */}
      <header className="lg:hidden flex items-center justify-between p-4 border-b border-border bg-card">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="font-display font-bold text-sm text-primary-foreground">
              O
            </span>
          </div>
          <span className="font-display font-bold text-lg">
            Ore<span className="text-primary">X</span>
          </span>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static",
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {/* Desktop logo */}
          <div className="hidden lg:flex items-center gap-3 p-4 border-b border-border">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="font-display font-bold text-sm text-primary-foreground">
                  O
                </span>
              </div>
              <span className="font-display font-bold text-lg">
                Ore<span className="text-primary">X</span>
              </span>
            </Link>
          </div>

          {/* User info */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={profile?.avatar_url || undefined} />
                <AvatarFallback className="bg-primary/20 text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate text-sm">{displayName}</p>
                <p className="text-xs text-muted-foreground capitalize">
                  {getCategoryLabel()}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-2 space-y-1 overflow-y-auto h-[calc(100vh-200px)]">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                  {isActive && <ChevronRight className="ml-auto h-4 w-4" />}
                </Link>
              );
            })}

            {/* Admin link */}
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors mt-4 border-t border-border pt-4",
                  location.pathname.startsWith("/admin")
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <ShieldCheck className="h-4 w-4" />
                Admin Panel
                {location.pathname.startsWith("/admin") && (
                  <ChevronRight className="ml-auto h-4 w-4" />
                )}
              </Link>
            )}
          </nav>

          {/* Sign out */}
          <div className="absolute bottom-4 left-0 right-0 px-4 bg-card">
            <Button
              variant="ghost"
              className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-destructive/10 hover:text-destructive"
              onClick={handleSignOut}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </aside>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <main className="flex-1 min-h-screen lg:min-h-[calc(100vh-0px)] flex flex-col">
          {/* Desktop header */}
          <header className="hidden lg:flex items-center justify-between px-6 py-4 border-b border-border bg-card">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground">
                Home
              </Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground">Dashboard</span>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={profile?.avatar_url || undefined} />
                    <AvatarFallback className="bg-primary/20 text-primary text-xs">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline">{displayName}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link to="/dashboard/settings" className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="text-destructive focus:text-destructive cursor-pointer"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>

          {/* Page content */}
          <div className="flex-1 p-4 lg:p-6 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}