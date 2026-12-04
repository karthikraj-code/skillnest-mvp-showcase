import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { usePlatform } from "@/contexts/PlatformContext";
import {
  GraduationCap,
  Briefcase,
  Layers,
  Sparkles,
  Menu,
  X,
  FileCheck2,
  Atom,
  BarChart3,
  Search,
  User,
  PlusCircle,
  FolderGit2
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { role, currentStudent, currentClient } = usePlatform();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isPublicPage = ["/", "/about", "/how-it-works", "/contact", "/login", "/register"].includes(location.pathname);

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "glass shadow-elevated border-b border-border/60 bg-background/90"
          : "bg-background/80 backdrop-blur-md border-b border-border/40"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <motion.div
            whileHover={{ rotate: -10, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-blue-500 shadow-glow text-white"
          >
            <Atom className="h-5 w-5" />
          </motion.div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-xl font-bold tracking-tight text-foreground">
                SkillNest
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                QML
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-none hidden sm:block">
              Quantum–Classical Student Platform
            </p>
          </div>
        </Link>

        {/* Navigation Links based on role / page */}
        <div className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {isPublicPage ? (
            <>
              <Link
                to="/"
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  location.pathname === "/" ? "text-primary font-semibold bg-primary/5" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  location.pathname === "/about" ? "text-primary font-semibold bg-primary/5" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                About & Research
              </Link>
              <Link
                to="/how-it-works"
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  location.pathname === "/how-it-works" ? "text-primary font-semibold bg-primary/5" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                How It Works
              </Link>
              <Link
                to="/admin/evaluation"
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  location.pathname === "/admin/evaluation" ? "text-primary font-semibold bg-primary/5" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Evaluation Metrics
              </Link>
              <Link
                to="/contact"
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  location.pathname === "/contact" ? "text-primary font-semibold bg-primary/5" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Contact
              </Link>
            </>
          ) : role === "student" ? (
            <>
              <Link
                to="/student/dashboard"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname === "/student/dashboard" ? "text-primary font-semibold bg-primary/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Layers className="w-4 h-4" /> Dashboard
              </Link>
              <Link
                to="/student/screening"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname.startsWith("/student/screening") ? "text-primary font-semibold bg-primary/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <FileCheck2 className="w-4 h-4" /> AI Screening
              </Link>
              <Link
                to="/student/projects"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname.startsWith("/student/projects") ? "text-primary font-semibold bg-primary/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Search className="w-4 h-4" /> Discover Projects
              </Link>
              <Link
                to="/student/skills"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname === "/student/skills" ? "text-primary font-semibold bg-primary/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Atom className="w-4 h-4" /> QML Skill Vector
              </Link>
              <Link
                to="/student/portfolio"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname === "/student/portfolio" ? "text-primary font-semibold bg-primary/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <FolderGit2 className="w-4 h-4" /> Portfolio
              </Link>
              <Link
                to="/student/profile"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname === "/student/profile" ? "text-primary font-semibold bg-primary/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <User className="w-4 h-4" /> GenAI Profile
              </Link>
            </>
          ) : role === "client" ? (
            <>
              <Link
                to="/client/dashboard"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname === "/client/dashboard" ? "text-emerald-600 font-semibold bg-emerald-500/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Layers className="w-4 h-4" /> Dashboard
              </Link>
              <Link
                to="/client/projects"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname === "/client/projects" ? "text-emerald-600 font-semibold bg-emerald-500/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Briefcase className="w-4 h-4" /> My Projects
              </Link>
              <Link
                to="/client/projects/create"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 text-emerald-600 font-semibold bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40`}
              >
                <PlusCircle className="w-4 h-4" /> Create AI Project
              </Link>
              <Link
                to="/client/profile"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname === "/client/profile" ? "text-emerald-600 font-semibold bg-emerald-500/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <User className="w-4 h-4" /> Organization
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/admin/dashboard"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname === "/admin/dashboard" ? "text-purple-600 font-semibold bg-purple-500/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <BarChart3 className="w-4 h-4" /> Admin Overview
              </Link>
              <Link
                to="/admin/clusters"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname === "/admin/clusters" ? "text-purple-600 font-semibold bg-purple-500/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Atom className="w-4 h-4" /> QML Clusters
              </Link>
              <Link
                to="/admin/recommendations"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname === "/admin/recommendations" ? "text-purple-600 font-semibold bg-purple-500/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Sparkles className="w-4 h-4" /> Recommendation Tuner
              </Link>
              <Link
                to="/admin/evaluation"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname === "/admin/evaluation" ? "text-purple-600 font-semibold bg-purple-500/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <FileCheck2 className="w-4 h-4" /> IEEE Evaluation
              </Link>
            </>
          )}
        </div>

        {/* Right action buttons */}
        <div className="hidden sm:flex items-center gap-2.5">
          {role === "student" ? (
            <Button
              size="sm"
              className="rounded-xl shadow-sm bg-primary text-white hover:bg-primary/90"
              asChild
            >
              <Link to="/student/screening">
                <Sparkles className="w-3.5 h-3.5 mr-1" />
                {currentStudent.verificationStatus === "verified" ? "Verified Freelancer" : "Start AI Screening"}
              </Link>
            </Button>
          ) : role === "client" ? (
            <Button
              size="sm"
              className="rounded-xl shadow-sm bg-emerald-600 text-white hover:bg-emerald-700"
              asChild
            >
              <Link to="/client/projects/create">
                <PlusCircle className="w-3.5 h-3.5 mr-1" />
                Post New Project
              </Link>
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="rounded-xl border-purple-300 text-purple-700 dark:text-purple-300"
              asChild
            >
              <Link to="/admin/evaluation">
                <BarChart3 className="w-3.5 h-3.5 mr-1" />
                Research Metrics
              </Link>
            </Button>
          )}

          <Button variant="ghost" size="sm" className="rounded-xl" asChild>
            <Link to="/login">Switch Account</Link>
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden glass border-t border-border/50 px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-foreground hover:bg-muted"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-foreground hover:bg-muted"
              >
                About & Research
              </Link>
              <Link
                to="/how-it-works"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-foreground hover:bg-muted"
              >
                How It Works
              </Link>
              <Link
                to="/student/dashboard"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-foreground hover:bg-muted"
              >
                Student Dashboard
              </Link>
              <Link
                to="/client/dashboard"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-foreground hover:bg-muted"
              >
                Client Dashboard
              </Link>
              <Link
                to="/admin/evaluation"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-foreground hover:bg-muted"
              >
                Admin Evaluation
              </Link>
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg font-medium text-primary hover:bg-muted"
              >
                Sign In / Register
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
