import React, { useState } from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  PlusCircle,
  Sparkles,
  Users,
  Clock,
  ArrowRight,
  CheckCircle2,
  FileCheck2
} from "lucide-react";

const ClientProjects: React.FC = () => {
  const { currentClient, projects } = usePlatform();
  const [filter, setFilter] = useState<string>("All");

  const myProjects = projects.filter(
    p => p.clientId === currentClient.id || p.clientCompany === currentClient.company
  );

  const filtered = myProjects.filter(p => filter === "All" || p.status === filter);

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-semibold mb-2">
              <Briefcase className="w-3.5 h-3.5" /> Project Management
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
              Posted Organization Projects ({myProjects.length})
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Manage your technical requirements, inspect AI candidate recommendations, and hire verified students.
            </p>
          </div>

          <Button asChild className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs gap-1.5 shadow-sm">
            <Link to="/client/projects/create">
              <PlusCircle className="w-4 h-4" /> Create New AI Project
            </Link>
          </Button>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-2">
          {["All", "Open", "In Progress", "Completed"].map(st => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                filter === st
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Projects list */}
        <div className="space-y-4">
          {filtered.map(project => (
            <Card key={project.id} className="shadow-card border-border/80 p-6 rounded-3xl space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-3 border-b border-border/60">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-foreground">
                      {project.domain}
                    </span>
                    <span className="text-xs font-bold text-emerald-600">
                      {project.budget}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      Deadline: {project.deadline} ({project.timelineWeeks} wks)
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{project.title}</h3>
                </div>

                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                  {project.status}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <span><strong>{project.applicantsCount}</strong> Student Proposals</span>
                  <span>•</span>
                  <span>Cluster: <strong className="text-foreground">{project.domain}</strong></span>
                </div>

                <div className="flex items-center gap-2">
                  <Button asChild size="sm" variant="outline" className="rounded-xl text-xs">
                    <Link to={`/client/projects/${project.id}/analysis`}>
                      Requirement Vector
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="rounded-xl text-xs">
                    <Link to={`/client/projects/${project.id}/recommendations`}>
                      <Sparkles className="w-3.5 h-3.5 mr-1 text-primary" /> Top-N Matches
                    </Link>
                  </Button>
                  <Button asChild size="sm" className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs">
                    <Link to={`/client/projects/${project.id}/applications`}>
                      Review Applicants ({project.applicantsCount})
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientProjects;
