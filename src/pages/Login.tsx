import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { usePlatform } from "@/contexts/PlatformContext";
import { UserRole } from "@/types/platform";
import { Atom, GraduationCap, Briefcase, ShieldAlert, ArrowRight, Lock, Mail } from "lucide-react";
import { toast } from "sonner";

const Login: React.FC = () => {
  const { setRole } = usePlatform();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<UserRole>("student");
  const [email, setEmail] = useState("priya.sharma@iitd.ac.in");
  const [password, setPassword] = useState("••••••••");

  const handleRoleSelect = (r: UserRole) => {
    setSelectedRole(r);
    if (r === "student") setEmail("priya.sharma@iitd.ac.in");
    else if (r === "client") setEmail("rahul@startupx.io");
    else setEmail("admin@skillnest-qml.edu");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setRole(selectedRole);
    toast.success(`Logged in successfully as ${selectedRole.toUpperCase()}`);
    if (selectedRole === "student") navigate("/student/dashboard");
    else if (selectedRole === "client") navigate("/client/dashboard");
    else navigate("/admin/dashboard");
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center py-12 px-4 sm:px-6">
      <div className="max-w-md w-full space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-glow">
              <Atom className="h-5 w-5" />
            </div>
            <span className="font-display text-2xl font-bold text-foreground">SkillNest</span>
          </Link>
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            Sign in to Your Account
          </h2>
          <p className="text-xs text-muted-foreground">
            Choose your role or test one of the pre-configured research personas
          </p>
        </div>

        {/* Role Toggle Tabs */}
        <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-muted/70 border border-border/80">
          <button
            type="button"
            onClick={() => handleRoleSelect("student")}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
              selectedRole === "student"
                ? "bg-primary text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" /> Student
          </button>

          <button
            type="button"
            onClick={() => handleRoleSelect("client")}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
              selectedRole === "client"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" /> Client
          </button>

          <button
            type="button"
            onClick={() => handleRoleSelect("admin")}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
              selectedRole === "admin"
                ? "bg-purple-600 text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" /> Admin
          </button>
        </div>

        {/* Form Card */}
        <Card className="shadow-card border-border/80">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold">
              {selectedRole === "student"
                ? "Student Portal Sign In"
                : selectedRole === "client"
                ? "Client Organization Sign In"
                : "Research Administrator Sign In"}
            </CardTitle>
            <CardDescription className="text-xs">
              {selectedRole === "student"
                ? "Access your AI verified skills, quantum cluster and matched projects"
                : selectedRole === "client"
                ? "Post projects and discover Top-N verified student recommendations"
                : "Monitor system health, clustering benchmarks, and recommendation weights"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    type="email"
                    className="pl-9 text-xs"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Password</label>
                  <a href="#" className="text-[11px] text-primary hover:underline">Forgot password?</a>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    type="password"
                    className="pl-9 text-xs"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className={`w-full rounded-xl text-white font-medium text-xs py-2.5 ${
                  selectedRole === "student"
                    ? "bg-primary hover:bg-primary/90"
                    : selectedRole === "client"
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-purple-600 hover:bg-purple-700"
                }`}
              >
                Sign In as {selectedRole.toUpperCase()} <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </form>

            <div className="mt-5 pt-4 border-t border-border/60 text-center text-xs text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/register" className="font-semibold text-primary hover:underline">
                Create Account & Take Screening
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
