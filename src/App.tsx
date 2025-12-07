import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AdminProtectedRoute } from "@/components/AdminProtectedRoute";

// --- Lazy Loaded Pages ---

// Public
const Index = lazy(() => import("./pages/Index"));
const Auth = lazy(() => import("./pages/Auth"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Marketplace
const Equipment = lazy(() => import("./pages/Equipment"));
const EquipmentDetail = lazy(() => import("./pages/EquipmentDetail"));
const Services = lazy(() => import("./pages/Services"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Opportunities = lazy(() => import("./pages/Opportunities"));
const OpportunityDetail = lazy(() => import("./pages/OpportunityDetail"));
const Talent = lazy(() => import("./pages/Talent"));
const CandidateDetail = lazy(() => import("./pages/CandidateDetail"));

// Dashboard (User)
const DashboardOverview = lazy(() => import("./pages/dashboard/DashboardOverview"));
const DashboardMessages = lazy(() => import("./pages/dashboard/DashboardMessages"));
const DashboardVerification = lazy(() => import("./pages/dashboard/DashboardVerification"));
const DashboardSettings = lazy(() => import("./pages/dashboard/DashboardSettings"));

const DashboardEquipment = lazy(() => import("./pages/dashboard/DashboardEquipment"));
const DashboardEquipmentNew = lazy(() => import("./pages/dashboard/DashboardEquipmentNew"));

const DashboardServices = lazy(() => import("./pages/dashboard/DashboardServices"));
const DashboardServicesNew = lazy(() => import("./pages/dashboard/DashboardServicesNew"));

const DashboardProjects = lazy(() => import("./pages/dashboard/DashboardProjects"));
const DashboardProjectsNew = lazy(() => import("./pages/dashboard/DashboardProjectsNew"));

const DashboardRfq = lazy(() => import("./pages/dashboard/DashboardRfq"));
const DashboardRfqNew = lazy(() => import("./pages/dashboard/DashboardRfqNew"));

const DashboardCandidateProfile = lazy(() => import("./pages/dashboard/DashboardCandidateProfile"));
const DashboardWorkHistory = lazy(() => import("./pages/dashboard/DashboardWorkHistory"));
const DashboardCertificates = lazy(() => import("./pages/dashboard/DashboardCertificates"));
const DashboardShortlists = lazy(() => import("./pages/dashboard/DashboardShortlists"));
const DashboardCandidateShortlistStatus = lazy(() =>
  import("./pages/dashboard/DashboardCandidateShortlistStatus")
);

// Investor / Owner
const DashboardInvestorOverview = lazy(() => import("./pages/dashboard/DashboardInvestorOverview"));
const DashboardProjectOwnerInterests = lazy(() =>
  import("./pages/dashboard/DashboardProjectOwnerInterests")
);

// Admin
const AdminOverview = lazy(() => import("./pages/admin/AdminOverview"));
const AdminUsers = lazy(() => import("./pages/admin/AdminUsers"));
const AdminVerifications = lazy(() => import("./pages/admin/AdminVerifications"));
const AdminProjects = lazy(() => import("./pages/admin/AdminProjects"));


// --- Query Client ---
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

// --- Loader Component ---
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
  </div>
);

// --- App Component ---
const App = () => {
  console.log("APP RENDERED");
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
         <Suspense fallback={<h1 style={{ color: "red" }}>LOADING…</h1>}>
            <Routes>
              {/* Public */}
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />

              {/* Marketplace */}
              <Route path="/equipment" element={<Equipment />} />
              <Route path="/equipment/:id" element={<EquipmentDetail />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:id" element={<ServiceDetail />} />
              <Route path="/opportunities" element={<Opportunities />} />
              <Route path="/opportunities/:id" element={<OpportunityDetail />} />
              <Route path="/talent" element={<Talent />} />
              <Route path="/talent/:id" element={<CandidateDetail />} />

              {/* Dashboard */}
              <Route path="/dashboard">
                <Route index element={<ProtectedRoute><DashboardOverview /></ProtectedRoute>} />

                <Route path="messages" element={<ProtectedRoute><DashboardMessages /></ProtectedRoute>} />
                <Route path="verification" element={<ProtectedRoute><DashboardVerification /></ProtectedRoute>} />
                <Route path="settings" element={<ProtectedRoute><DashboardSettings /></ProtectedRoute>} />

                {/* Equipment */}
                <Route path="equipment" element={<ProtectedRoute><DashboardEquipment /></ProtectedRoute>} />
                <Route path="equipment/new" element={<ProtectedRoute><DashboardEquipmentNew /></ProtectedRoute>} />

                {/* Services */}
                <Route path="services" element={<ProtectedRoute><DashboardServices /></ProtectedRoute>} />
                <Route path="services/new" element={<ProtectedRoute><DashboardServicesNew /></ProtectedRoute>} />

                {/* Projects */}
                <Route path="projects" element={<ProtectedRoute><DashboardProjects /></ProtectedRoute>} />
                <Route path="projects/new" element={<ProtectedRoute><DashboardProjectsNew /></ProtectedRoute>} />

                {/* RFQs */}
                <Route path="rfq" element={<ProtectedRoute><DashboardRfq /></ProtectedRoute>} />
                <Route path="rfq/new" element={<ProtectedRoute><DashboardRfqNew /></ProtectedRoute>} />

                {/* Candidate */}
                <Route path="candidate-profile" element={<ProtectedRoute><DashboardCandidateProfile /></ProtectedRoute>} />
                <Route path="work-history" element={<ProtectedRoute><DashboardWorkHistory /></ProtectedRoute>} />
                <Route path="certificates" element={<ProtectedRoute><DashboardCertificates /></ProtectedRoute>} />
                <Route path="shortlist-status" element={<ProtectedRoute><DashboardCandidateShortlistStatus /></ProtectedRoute>} />

                {/* Company */}
                <Route path="shortlists" element={<ProtectedRoute><DashboardShortlists /></ProtectedRoute>} />

                {/* Investor */}
                <Route path="investor-interests" element={<ProtectedRoute><DashboardInvestorOverview /></ProtectedRoute>} />
                <Route path="investor-interests-received" element={<ProtectedRoute><DashboardProjectOwnerInterests /></ProtectedRoute>} />
              </Route>

              {/* Admin */}
              <Route path="/admin">
                <Route index element={<AdminProtectedRoute><AdminOverview /></AdminProtectedRoute>} />
                <Route path="users" element={<AdminProtectedRoute><AdminUsers /></AdminProtectedRoute>} />
                <Route path="verifications" element={<AdminProtectedRoute><AdminVerifications /></AdminProtectedRoute>} />
                <Route path="projects" element={<AdminProtectedRoute><AdminProjects /></AdminProtectedRoute>} />
              </Route>

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>

          {/* Global Toaster */}
          <Toaster />
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
