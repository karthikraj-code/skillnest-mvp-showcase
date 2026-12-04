import React from "react";
import { usePlatform } from "@/contexts/PlatformContext";
import { UserRole } from "@/types/platform";
import { GraduationCap, Briefcase, ShieldAlert, Sparkles, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export const RoleSwitcher: React.FC = () => {
  const { role, setRole, currentStudent, currentClient, resetToDefaults } = usePlatform();
  const navigate = useNavigate();

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    if (newRole === "student") {
      navigate("/student/dashboard");
    } else if (newRole === "client") {
      navigate("/client/dashboard");
    } else if (newRole === "admin") {
      navigate("/admin/dashboard");
    }
  };

  return (
    <div className="bg-slate-900 text-white border-b border-slate-800 text-xs py-1.5 px-4 sm:px-6 relative z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 font-semibold text-primary-foreground/90 bg-primary/20 px-2 py-0.5 rounded border border-primary/30">
            <Sparkles className="w-3 h-3 text-primary" />
            SkillNest Hybrid QML Platform
          </span>
          <span className="text-slate-400 hidden sm:inline">
            Active Persona: <strong className="text-slate-200">{role === "student" ? currentStudent.name : role === "client" ? `${currentClient.name} (${currentClient.company})` : "Research Admin"}</strong>
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-slate-400 font-medium mr-1 hidden md:inline">Quick Switch View:</span>
          
          <button
            onClick={() => handleRoleChange("student")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all ${
              role === "student"
                ? "bg-primary text-white font-medium shadow-sm"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Student View
          </button>

          <button
            onClick={() => handleRoleChange("client")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all ${
              role === "client"
                ? "bg-emerald-600 text-white font-medium shadow-sm"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            Client View
          </button>

          <button
            onClick={() => handleRoleChange("admin")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all ${
              role === "admin"
                ? "bg-purple-600 text-white font-medium shadow-sm"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Admin / Research View
          </button>

          <button
            onClick={resetToDefaults}
            title="Reset platform demo data"
            className="text-slate-400 hover:text-slate-200 p-1 ml-2 rounded hover:bg-slate-800"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
