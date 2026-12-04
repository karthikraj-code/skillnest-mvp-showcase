import React, { useState } from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { matchStudentToProject } from "@/services/quantumEngine";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  ArrowRight,
  Briefcase,
  Layers,
  Sparkles,
  CheckCircle2,
  Atom
} from "lucide-react";

const StudentProjects: React.FC = () => {
  const { currentStudent, projects } = usePlatform();
  const [searchTerm, setSearchTerm] = useState("");
  const [domainFilter, setDomainFilter] = useState("All");

  // Calculate dynamic quantum matches
  const scoredProjects = projects.map(project => {
    const match = matchStudentToProject(currentStudent, project);
    return {
      project,
      finalScore: match.finalScore,
      reasons: match.explanation.reasons
    };
  });

  // Sort by final score descending
  scoredProjects.sort((a, b) => b.finalScore - a.finalScore);

  const filtered = scoredProjects.filter(item => {
    const matchesSearch = item.project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.project.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDomain = domainFilter === "All" || item.project.domain === domainFilter;
    return matchesSearch && matchesDomain;
  });

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Intelligent Project Matching
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
              Discover Verified Freelance Projects
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Ranked dynamically by Quantum Kernel similarity, verified competency, and domain cluster relevance.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-muted/60 border border-border/80 text-xs flex items-center gap-3">
            <Atom className="w-4 h-4 text-primary" />
            <span>Matching to: <strong className="text-foreground">{currentStudent.clusterLabel}</strong></span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-card border border-border shadow-card">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              placeholder="Search by title, keyword, or required skill..."
              className="pl-9 text-xs"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
            <select
              className="w-full sm:w-auto text-xs px-3 py-2 rounded-xl bg-background border border-border"
              value={domainFilter}
              onChange={e => setDomainFilter(e.target.value)}
            >
              <option value="All">All Domains</option>
              <option value="AI / Machine Learning">AI / Machine Learning</option>
              <option value="Full Stack Development">Full Stack Development</option>
              <option value="UI/UX & Frontend">UI/UX & Frontend</option>
              <option value="Data Science">Data Science</option>
              <option value="Cloud & DevOps">Cloud & DevOps</option>
            </select>
          </div>
        </div>

        {/* Projects List */}
        <div className="space-y-4">
          {filtered.map(({ project, finalScore, reasons }) => (
            <Card key={project.id} className="shadow-card border-border/80 hover:border-primary/40 transition-all">
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-foreground">
                        {project.domain}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        {project.budget}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {project.timelineWeeks} weeks timeline
                      </span>
                    </div>
                    <CardTitle className="text-base sm:text-lg font-bold text-foreground">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-xs mt-0.5">
                      Posted by {project.clientCompany} • Deadline: {project.deadline}
                    </CardDescription>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-lg font-extrabold font-mono text-primary bg-primary/10 px-3 py-1.5 rounded-2xl border border-primary/20 block">
                      {finalScore}% Match
                    </span>
                    <span className="text-[10px] text-muted-foreground block mt-0.5">Quantum Rank Score</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 pt-1">
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.skills.map((sk, sIdx) => {
                    const hasSkill = currentStudent.skills.some(
                      s => s.name.toLowerCase() === sk.toLowerCase()
                    );
                    return (
                      <span
                        key={sIdx}
                        className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${
                          hasSkill
                            ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                            : "bg-muted text-muted-foreground border-border"
                        }`}
                      >
                        {sk} {hasSkill && "✓"}
                      </span>
                    );
                  })}
                </div>

                {/* Match reasons */}
                <div className="p-3 rounded-2xl bg-primary/5 border border-primary/15 text-xs text-muted-foreground space-y-1">
                  <span className="font-semibold text-primary block flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Recommendation Rationale:
                  </span>
                  {reasons.slice(0, 2).map((r, rIdx) => (
                    <p key={rIdx} className="text-[11px]">• {r}</p>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border/50">
                  <span className="text-xs text-muted-foreground">
                    {project.applicantsCount} student applicants
                  </span>

                  <Button
                    size="sm"
                    className="rounded-xl bg-primary text-white hover:bg-primary/90 text-xs"
                    asChild
                  >
                    <Link to={`/student/projects/${project.id}`}>
                      View Full Details & Apply <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentProjects;
