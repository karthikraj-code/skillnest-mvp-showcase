import React from "react";
import { useParams, Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { VerificationBadge } from "@/components/VerificationBadge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  CheckCircle2,
  XCircle,
  Award,
  ArrowLeft,
  Mail,
  ExternalLink,
  ShieldCheck
} from "lucide-react";
import { toast } from "sonner";

const ClientProjectApplications: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { projects, applications, updateApplicationStatus } = usePlatform();

  const project = projects.find(p => p.id === id) || projects[0];
  const projectApps = applications.filter(a => a.projectId === project.id);

  const handleDecision = (appId: string, status: "Accepted" | "Shortlisted" | "Rejected", studentName: string) => {
    updateApplicationStatus(appId, status);
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <Button variant="ghost" size="sm" className="rounded-xl text-xs gap-1" asChild>
          <Link to={`/client/projects/${project.id}`}>
            <ArrowLeft className="w-4 h-4" /> Back to Project Overview
          </Link>
        </Button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-card border border-border/80 shadow-card">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-foreground">
                {project.domain}
              </span>
              <span className="text-xs font-bold text-emerald-600">
                Budget: {project.budget}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-display text-foreground">
              Review Applicant Proposals ({projectApps.length})
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              For: <strong>{project.title}</strong>
            </p>
          </div>

          <Button asChild variant="outline" size="sm" className="rounded-xl text-xs">
            <Link to={`/client/projects/${project.id}/recommendations`}>
              Inspect AI Recommendations
            </Link>
          </Button>
        </div>

        {/* Applicants List */}
        {projectApps.length === 0 ? (
          <Card className="p-12 text-center shadow-card border-border/80 space-y-3">
            <Users className="w-12 h-12 text-muted-foreground mx-auto" />
            <h3 className="font-bold text-base text-foreground">No Direct Proposals Received Yet</h3>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              Check out the Top-N AI-recommended student candidates and invite them directly.
            </p>
            <Button asChild className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs">
              <Link to={`/client/projects/${project.id}/recommendations`}>
                View Top-N Recommendations
              </Link>
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {projectApps.map(app => (
              <Card key={app.id} className="shadow-card border-border/80 p-6 rounded-3xl space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-3 border-b border-border/60">
                  <div className="flex items-center gap-3">
                    <img
                      src={app.studentAvatar}
                      alt={app.studentName}
                      className="w-12 h-12 rounded-2xl object-cover border border-border"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-base text-foreground">{app.studentName}</h3>
                        <VerificationBadge type="ai_verified" size="sm" />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {app.studentCollege} • AI Verified: <strong className="text-emerald-600">{app.studentCompetency}%</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-xl bg-primary/10 text-primary border border-primary/20">
                      Match: {app.matchScore}%
                    </span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-muted text-foreground">
                      Status: {app.status}
                    </span>
                  </div>
                </div>

                {/* Cover Letter */}
                <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 text-xs space-y-1.5">
                  <span className="font-bold text-foreground">Applicant Cover Message:</span>
                  <p className="text-muted-foreground leading-relaxed italic">
                    "{app.coverMessage}"
                  </p>
                </div>

                {/* Relevant Skills */}
                <div className="flex flex-wrap gap-1.5">
                  {app.relevantSkills.map((sk, idx) => (
                    <span key={idx} className="text-[11px] px-2.5 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-medium">
                      {sk} ✓
                    </span>
                  ))}
                </div>

                {/* Decision Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border/60">
                  <Button asChild variant="outline" size="sm" className="rounded-xl text-xs">
                    <Link to={`/client/students/${app.studentId}`}>
                      Inspect Full Verified Profile
                    </Link>
                  </Button>

                  <div className="flex items-center gap-2">
                    {app.status !== "Rejected" && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-xl text-xs text-red-600 hover:bg-red-50 border-red-200"
                        onClick={() => handleDecision(app.id, "Rejected", app.studentName)}
                      >
                        <XCircle className="w-3.5 h-3.5 mr-1" /> Reject
                      </Button>
                    )}

                    {app.status !== "Shortlisted" && app.status !== "Accepted" && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-xl text-xs text-blue-600 hover:bg-blue-50 border-blue-200"
                        onClick={() => handleDecision(app.id, "Shortlisted", app.studentName)}
                      >
                        <Award className="w-3.5 h-3.5 mr-1" /> Shortlist
                      </Button>
                    )}

                    {app.status !== "Accepted" && (
                      <Button
                        size="sm"
                        className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs gap-1"
                        onClick={() => handleDecision(app.id, "Accepted", app.studentName)}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Accept & Award Contract
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientProjectApplications;
