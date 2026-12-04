import React from "react";
import { VerificationBadgeType } from "@/types/platform";
import { CheckCircle2, ShieldCheck, Award, CircleDashed } from "lucide-react";

interface VerificationBadgeProps {
  type: VerificationBadgeType | string;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  type,
  size = "md",
  showLabel = true
}) => {
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5 gap-1",
    md: "text-xs px-2.5 py-1 gap-1.5",
    lg: "text-sm px-3 py-1.5 gap-2"
  };

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-3.5 h-3.5",
    lg: "w-4 h-4"
  };

  switch (type) {
    case "ai_verified":
      return (
        <span
          className={`inline-flex items-center font-medium rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shadow-sm ${sizeClasses[size]}`}
          title="Competency verified through AI Screening evaluation"
        >
          <CheckCircle2 className={`${iconSizes[size]} text-emerald-500`} />
          {showLabel && <span>AI Verified</span>}
        </span>
      );

    case "portfolio_verified":
      return (
        <span
          className={`inline-flex items-center font-medium rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 shadow-sm ${sizeClasses[size]}`}
          title="Verified via external portfolio showcase"
        >
          <Award className={`${iconSizes[size]} text-indigo-500`} />
          {showLabel && <span>Portfolio Verified</span>}
        </span>
      );

    case "project_evidence":
      return (
        <span
          className={`inline-flex items-center font-medium rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 shadow-sm ${sizeClasses[size]}`}
          title="Verified through production code repository & completed deliverables"
        >
          <ShieldCheck className={`${iconSizes[size]} text-amber-500`} />
          {showLabel && <span>Project Evidence</span>}
        </span>
      );

    case "self_declared":
    default:
      return (
        <span
          className={`inline-flex items-center font-medium rounded-full bg-muted text-muted-foreground border border-border/80 ${sizeClasses[size]}`}
          title="Self declared skill (pending verification)"
        >
          <CircleDashed className={`${iconSizes[size]} text-muted-foreground`} />
          {showLabel && <span>Self Declared</span>}
        </span>
      );
  }
};
