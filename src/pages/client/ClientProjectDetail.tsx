import React from "react";
import { useParams, Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  Sparkles,
  Users,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Atom,
  Clock
} from "lucide-react";

const ClientProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { projects } = usePlatform();

  const project = projects.find(p => p.id === id) || projects[0];

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <Button variant="ghost" size="sm" className="rounded-xl text-xs gap-1" asChild>
          <Link to="/client/projects">
            <ArrowLeft className="w-4 h-4" /> Back to My Projects
          </Link>
        </Button>

        <Card className="shadow-card border-border/80 p-6 sm:p-8 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-foreground">
                  {project.domain}
                </span>
                <span className="text-xs font-bold text-emerald-600">
                  {project.budget}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
                  {project.status}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-foreground">
                {project.title}
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Timeline: {project.timelineWeeks} weeks (Deadline: {project.deadline})
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button asChild className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs">
                <Link to={`/client/projects/${project.id}/recommendations`}>
                  <Sparkles className="w-3.5 h-3.5 mr-1" /> View Top-N Matches
                </Link>
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-sm text-foreground uppercase tracking-wider">
              Project Specification
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {project.description}
            </p>
          </div>

          {project.requirements && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2 text-xs">
                <h4 className="font-bold text-foreground">Technical Constraints:</h4>
                <ul className="text-muted-foreground space-y-1">
                  {project.requirements.constraints?.map((c, idx) => (
                    <li key={idx}>• {c}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2 text-xs">
                <h4 className="font-bold text-foreground">Expected Deliverables:</h4>
                <ul className="text-muted-foreground space-y-1">
                  {project.requirements.expectedDeliverables?.map((d, idx) => (
                    <li key={idx}>• {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-6 border-t border-border/60 text-xs">
            <Button asChild variant="outline" size="sm" className="rounded-xl">
              <Link to={`/client/projects/${project.id}/analysis`}>
                Inspect Requirement Vector
              </Link>
            </Button>

            <Button asChild size="sm" className="rounded-xl bg-primary text-white">
              <Link to={`/client/projects/${project.id}/applications`}>
                Review Applicants ({project.applicantsCount}) <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ClientProjectDetail;
