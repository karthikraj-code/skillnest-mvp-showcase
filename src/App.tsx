import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { PlatformProvider } from "@/contexts/PlatformContext";
import { RoleSwitcher } from "@/components/RoleSwitcher";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";

import { lazy, Suspense } from "react";

// Public Pages
import Index from "./pages/Index";
import About from "./pages/About";
import HowItWorks from "./pages/HowItWorks";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

// Student Pages
const StudentDashboard = lazy(() => import("./pages/student/StudentDashboard"));
const StudentScreening = lazy(() => import("./pages/student/StudentScreening"));
const StudentScreeningStart = lazy(() => import("./pages/student/StudentScreeningStart"));
const StudentScreeningResult = lazy(() => import("./pages/student/StudentScreeningResult"));
const StudentProfile = lazy(() => import("./pages/student/StudentProfile"));
const StudentSkills = lazy(() => import("./pages/student/StudentSkills"));
const StudentPortfolio = lazy(() => import("./pages/student/StudentPortfolio"));
const StudentProjects = lazy(() => import("./pages/student/StudentProjects"));
const StudentProjectDetail = lazy(() => import("./pages/student/StudentProjectDetail"));
const StudentApplications = lazy(() => import("./pages/student/StudentApplications"));
const StudentSettings = lazy(() => import("./pages/student/StudentSettings"));

// Client Pages
const ClientDashboard = lazy(() => import("./pages/client/ClientDashboard"));
const ClientProfile = lazy(() => import("./pages/client/ClientProfile"));
const ClientProjects = lazy(() => import("./pages/client/ClientProjects"));
const ClientProjectCreate = lazy(() => import("./pages/client/ClientProjectCreate"));
const ClientProjectDetail = lazy(() => import("./pages/client/ClientProjectDetail"));
const ClientProjectAnalysis = lazy(() => import("./pages/client/ClientProjectAnalysis"));
const ClientProjectRecommendations = lazy(() => import("./pages/client/ClientProjectRecommendations"));
const ClientProjectApplications = lazy(() => import("./pages/client/ClientProjectApplications"));
const ClientStudentProfile = lazy(() => import("./pages/client/ClientStudentProfile"));

// Admin Pages
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminStudents = lazy(() => import("./pages/admin/AdminStudents"));
const AdminClients = lazy(() => import("./pages/admin/AdminClients"));
const AdminProjects = lazy(() => import("./pages/admin/AdminProjects"));
const AdminScreenings = lazy(() => import("./pages/admin/AdminScreenings"));
const AdminClusters = lazy(() => import("./pages/admin/AdminClusters"));
const AdminRecommendations = lazy(() => import("./pages/admin/AdminRecommendations"));
const AdminEvaluation = lazy(() => import("./pages/admin/AdminEvaluation"));
const AdminSettings = lazy(() => import("./pages/admin/AdminSettings"));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-4">
      <div className="h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      <p className="text-xs text-muted-foreground animate-pulse">Loading SkillNest Quantum Engine...</p>
    </div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <PlatformProvider>
        <Toaster />
        <Sonner position="top-right" richColors />
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-background text-foreground">
            <RoleSwitcher />
            <Navbar />
            <main className="flex-1">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Index />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/how-it-works" element={<HowItWorks />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />

                  {/* Student Routes */}
                  <Route path="/student" element={<Navigate to="/student/dashboard" replace />} />
                  <Route path="/student/dashboard" element={<StudentDashboard />} />
                  <Route path="/student/screening" element={<StudentScreening />} />
                  <Route path="/student/screening/start" element={<StudentScreeningStart />} />
                  <Route path="/student/screening/result" element={<StudentScreeningResult />} />
                  <Route path="/student/profile" element={<StudentProfile />} />
                  <Route path="/student/skills" element={<StudentSkills />} />
                  <Route path="/student/portfolio" element={<StudentPortfolio />} />
                  <Route path="/student/projects" element={<StudentProjects />} />
                  <Route path="/student/projects/:id" element={<StudentProjectDetail />} />
                  <Route path="/student/applications" element={<StudentApplications />} />
                  <Route path="/student/applications/:id" element={<StudentApplications />} />
                  <Route path="/student/settings" element={<StudentSettings />} />

                  {/* Client Routes */}
                  <Route path="/client" element={<Navigate to="/client/dashboard" replace />} />
                  <Route path="/business" element={<Navigate to="/client/dashboard" replace />} />
                  <Route path="/client/dashboard" element={<ClientDashboard />} />
                  <Route path="/client/profile" element={<ClientProfile />} />
                  <Route path="/client/projects" element={<ClientProjects />} />
                  <Route path="/client/projects/create" element={<ClientProjectCreate />} />
                  <Route path="/client/projects/:id" element={<ClientProjectDetail />} />
                  <Route path="/client/projects/:id/analysis" element={<ClientProjectAnalysis />} />
                  <Route path="/client/projects/:id/recommendations" element={<ClientProjectRecommendations />} />
                  <Route path="/client/projects/:id/applications" element={<ClientProjectApplications />} />
                  <Route path="/client/students/:id" element={<ClientStudentProfile />} />
                  <Route path="/client/settings" element={<ClientProfile />} />

                  {/* Admin Routes */}
                  <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                  <Route path="/admin/students" element={<AdminStudents />} />
                  <Route path="/admin/clients" element={<AdminClients />} />
                  <Route path="/admin/projects" element={<AdminProjects />} />
                  <Route path="/admin/screenings" element={<AdminScreenings />} />
                  <Route path="/admin/clusters" element={<AdminClusters />} />
                  <Route path="/admin/recommendations" element={<AdminRecommendations />} />
                  <Route path="/admin/evaluation" element={<AdminEvaluation />} />
                  <Route path="/admin/settings" element={<AdminSettings />} />

                  {/* Catch-all */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </PlatformProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
