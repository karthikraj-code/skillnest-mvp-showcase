import React from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  ExternalLink
} from "lucide-react";

const StudentApplications: React.FC = () => {
  const { currentStudent, applications } = usePlatform();

  const myApplications = applications.filter(a => a.studentId === currentStudent.id);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Accepted":
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">✓ Accepted & Contract Awarded</span>;
      case "Shortlisted":
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-600 border border-blue-500/20">★ Shortlisted by Client</span>;
      case "Rejected":
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-600 border border-red-500/20">✕ Position Filled</span>;
      case "Pending":
      default:
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 border border-amber-500/20">⏳ Under Client Review</span>;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
              <Briefcase className="w-3.5 h-3.5" /> Project Pipeline
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
              My Submitted Applications ({myApplications.length})
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Track real-time status of your project proposals and client invitations.
            </p>
          </div>

          <Button asChild size="sm" className="rounded-xl bg-primary text-white text-xs">
            <Link to="/student/projects">Browse More Projects</Link>
          </Button>
        </div>

        {/* Application list */}
        {myApplications.length === 0 ? (
          <Card className="p-12 text-center shadow-card border-border/80 space-y-4">
            <Briefcase className="w-12 h-12 text-muted-foreground mx-auto" />
            <h3 className="font-bold text-lg text-foreground">No Active Applications</h3>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              You haven't submitted any applications yet. Discover AI-matched projects aligned with your quantum skill cluster.
            </p>
            <Button asChild className="rounded-xl bg-primary text-white text-xs">
              <Link to="/student/projects">Explore Recommended Projects</Link>
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {myApplications.map(app => (
              <Card key={app.id} className="shadow-card border-border/80 p-6 rounded-3xl space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-border/60">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-muted text-muted-foreground">
                        {app.projectDomain}
                      </span>
                      <span className="text-xs font-bold text-emerald-600">
                        {app.projectBudget}
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-foreground">{app.projectTitle}</h3>
                    <p className="text-xs text-muted-foreground">Client: {app.clientCompany} • Applied: {app.appliedAt}</p>
                  </div>

                  <div className="text-right shrink-0">
                    {getStatusBadge(app.status)}
                    <span className="text-[11px] font-mono text-primary block mt-1">
                      Quantum Match: {app.matchScore}%
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-muted/30 border border-border/60 text-xs space-y-2">
                  <span className="font-semibold text-foreground block">Your Cover Note:</span>
                  <p className="text-muted-foreground leading-relaxed italic">
                    "{app.coverMessage}"
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 text-xs">
                  <div className="flex flex-wrap gap-1">
                    {app.relevantSkills.map((sk, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-background border border-border text-foreground">
                        {sk}
                      </span>
                    ))}
                  </div>

                  <Button asChild variant="outline" size="sm" className="rounded-xl text-xs">
                    <Link to={`/student/projects/${app.projectId}`}>
                      View Project Details <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentApplications;
