import React from "react";
import { useParams, Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { VerificationBadge } from "@/components/VerificationBadge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  Atom,
  Github,
  Linkedin,
  Globe,
  Mail,
  CheckCircle2,
  Award
} from "lucide-react";
import { toast } from "sonner";

const ClientStudentProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { students } = usePlatform();

  const student = students.find(s => s.id === id) || students[0];

  const handleInvite = () => {
    toast.success(`Invitation sent directly to ${student.name}!`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <Button variant="ghost" size="sm" className="rounded-xl text-xs gap-1" asChild>
          <Link to="/client/dashboard">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
        </Button>

        {/* Profile Card */}
        <Card className="shadow-card border-border/80 p-6 sm:p-8 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
            <div className="flex items-center gap-4">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-20 h-20 rounded-3xl object-cover border-2 border-primary/30"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold font-display text-foreground">{student.name}</h1>
                  <VerificationBadge type="ai_verified" size="md" />
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {student.department} • {student.college} ({student.year})
                </p>
                <div className="flex items-center gap-2 text-xs pt-1">
                  <span className="text-primary font-medium">{student.clusterLabel}</span>
                  <span>•</span>
                  <span>★ {student.rating} rating</span>
                  <span>•</span>
                  <span>{student.projectsCompleted} completed projects</span>
                </div>
              </div>
            </div>

            <Button
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs gap-1.5 shadow-sm"
              onClick={handleInvite}
            >
              <Mail className="w-4 h-4" /> Invite to My Project
            </Button>
          </div>

          {/* AI Executive Summary */}
          <div className="p-5 rounded-2xl bg-primary/5 border border-primary/20 space-y-2">
            <span className="font-bold text-xs text-primary uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> GenAI Verified Candidate Profile
            </span>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {student.aiSummary || student.bio}
            </p>
          </div>

          {/* Verified Competencies */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-foreground uppercase tracking-wider">
              Verified Technical Competencies
            </h3>
            <div className="space-y-2.5">
              {student.skills.map((sk, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-muted/40 border border-border/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-foreground">{sk.name}</span>
                      <VerificationBadge type={sk.badge} size="sm" />
                    </div>
                    {sk.evidence && (
                      <p className="text-[11px] text-muted-foreground">{sk.evidence}</p>
                    )}
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {sk.score}% Verified
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* External Links */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/60 text-xs">
            {student.githubUrl && (
              <a
                href={student.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted text-foreground hover:bg-muted/80"
              >
                <Github className="w-4 h-4" /> Verified GitHub Repositories
              </a>
            )}
            {student.linkedinUrl && (
              <a
                href={student.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted text-foreground hover:bg-muted/80"
              >
                <Linkedin className="w-4 h-4 text-blue-500" /> LinkedIn Profile
              </a>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ClientStudentProfile;
