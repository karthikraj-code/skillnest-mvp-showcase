import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { VerificationBadge } from "@/components/VerificationBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Sparkles,
  ShieldCheck,
  Atom,
  Briefcase,
  Layers,
  ArrowRight,
  TrendingUp,
  FileCheck2,
  FolderGit2,
  User,
  CheckCircle2,
  Clock
} from "lucide-react";
import { matchStudentToProject } from "@/services/quantumEngine";

const StudentDashboard: React.FC = () => {
  const { currentStudent, projects, applications } = usePlatform();
  const navigate = useNavigate();

  // Matched projects for student
  const recommendedProjects = projects.slice(0, 3).map(p => {
    const match = matchStudentToProject(currentStudent, p);
    return {
      project: p,
      matchScore: match.finalScore,
      reasons: match.explanation.reasons
    };
  });

  const verifiedSkillsCount = currentStudent.skills.filter(s => s.badge !== "self_declared").length;
  const myApplications = applications.filter(a => a.studentId === currentStudent.id);

  return (
    <div className="min-h-screen bg-background text-foreground py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Student Banner */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-card via-card to-primary/5 border border-border/80 shadow-card">
          <div className="flex items-center gap-4">
            <img
              src={currentStudent.avatar}
              alt={currentStudent.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-primary/30 shadow-sm"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-foreground">
                  {currentStudent.name}
                </h1>
                <VerificationBadge
                  type={currentStudent.verificationStatus === "verified" ? "ai_verified" : "self_declared"}
                  size="md"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                {currentStudent.department} • {currentStudent.college} ({currentStudent.year})
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center gap-1">
                  <Atom className="w-3 h-3" /> Specialization: {currentStudent.clusterLabel}
                </span>
                <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  {currentStudent.projectsCompleted} Projects Completed
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              className="rounded-xl bg-primary text-white hover:bg-primary/90 text-xs gap-1.5"
              asChild
            >
              <Link to="/student/screening">
                <Sparkles className="w-3.5 h-3.5" />
                {currentStudent.verificationStatus === "verified" ? "Retake AI Screening" : "Start AI Verification"}
              </Link>
            </Button>
            <Button
              variant="outline"
              className="rounded-xl text-xs gap-1.5"
              asChild
            >
              <Link to="/student/profile">
                <User className="w-3.5 h-3.5" /> View GenAI Profile
              </Link>
            </Button>
          </div>
        </div>

        {/* 4 Core Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: AI Verification Status */}
          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  AI Verification
                </CardTitle>
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="text-xl font-bold text-foreground capitalize">
                {currentStudent.verificationStatus === "verified" ? "Verified" : "Pending Screening"}
              </div>
              <p className="text-xs text-muted-foreground">
                {verifiedSkillsCount} verified skills with evidence badges
              </p>
            </CardContent>
          </Card>

          {/* Card 2: Overall Competency */}
          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Overall Competency
                </CardTitle>
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-foreground">{currentStudent.overallCompetency}%</span>
                <span className="text-[11px] font-semibold text-emerald-600">Tier 1 Top 10%</span>
              </div>
              <Progress value={currentStudent.overallCompetency} className="h-1.5 bg-muted" />
            </CardContent>
          </Card>

          {/* Card 3: Skill Cluster */}
          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Skill Cluster
                </CardTitle>
                <div className="p-2 rounded-xl bg-purple-500/10 text-purple-500">
                  <Atom className="w-4 h-4" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="text-sm font-bold text-foreground truncate">
                {currentStudent.clusterLabel}
              </div>
              <p className="text-xs text-muted-foreground">
                Quantum State Fidelity: <strong className="text-primary font-mono">{currentStudent.clusterSimilarity}%</strong>
              </p>
            </CardContent>
          </Card>

          {/* Card 4: Applications Tracker */}
          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Active Applications
                </CardTitle>
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                  <Briefcase className="w-4 h-4" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="text-2xl font-extrabold text-foreground">
                {myApplications.length}
              </div>
              <p className="text-xs text-muted-foreground">
                {myApplications.filter(a => a.status === "Shortlisted" || a.status === "Accepted").length} shortlisted / accepted
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid: Verified Skills & Recommended Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Verified Skills Radar/List */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="shadow-card border-border/80">
              <CardHeader className="pb-3 border-b border-border/50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base font-bold">Verified Skills & Scores</CardTitle>
                    <CardDescription className="text-xs">
                      Evaluated through automated AI technical screening
                    </CardDescription>
                  </div>
                  <Link to="/student/skills" className="text-xs text-primary font-medium hover:underline">
                    View Vector
                  </Link>
                </div>
              </CardHeader>

              <CardContent className="pt-4 space-y-3">
                {currentStudent.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-muted/40 border border-border/60 flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-foreground">{skill.name}</span>
                        <VerificationBadge type={skill.badge} size="sm" />
                      </div>
                      {skill.evidence && (
                        <p className="text-[10px] text-muted-foreground line-clamp-1 max-w-xs">
                          {skill.evidence}
                        </p>
                      )}
                    </div>
                    <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      {skill.score}%
                    </span>
                  </div>
                ))}

                <Button
                  variant="outline"
                  className="w-full text-xs rounded-xl mt-2"
                  onClick={() => navigate("/student/screening")}
                >
                  <Sparkles className="w-3.5 h-3.5 mr-1 text-primary" /> Verify More Skills
                </Button>
              </CardContent>
            </Card>

            {/* Quantum Specialization Card */}
            <Card className="shadow-card border-border/80 bg-gradient-to-br from-card to-primary/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Atom className="w-4 h-4 text-primary" />
                  Your AI-Identified Specialization
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-background border border-border/80 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground">{currentStudent.clusterLabel}</span>
                    <span className="text-primary font-mono font-bold">Cluster #{currentStudent.clusterId + 1}</span>
                  </div>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">
                    Identified via 6-Qubit ZZ Feature Map phase encoding and Fidelity Quantum Kernel graph spectral partitioning.
                  </p>
                </div>
                <Button asChild variant="ghost" size="sm" className="w-full text-xs text-primary hover:bg-primary/10">
                  <Link to="/student/skills">Inspect 6-Qubit Quantum Feature Circuit <ArrowRight className="w-3.5 h-3.5 ml-1" /></Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right: Recommended Projects */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">Top Recommended Projects for You</h2>
                <p className="text-xs text-muted-foreground">
                  Ranked by Hybrid Quantum–Classical match score & verified skill alignment
                </p>
              </div>
              <Button variant="outline" size="sm" className="rounded-xl text-xs" asChild>
                <Link to="/student/projects">Explore All ({projects.length})</Link>
              </Button>
            </div>

            <div className="space-y-4">
              {recommendedProjects.map((item, idx) => (
                <Card key={idx} className="shadow-card border-border/80 hover:border-primary/40 transition-all">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-muted text-muted-foreground">
                            {item.project.domain}
                          </span>
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600">
                            {item.project.budget}
                          </span>
                        </div>
                        <CardTitle className="text-base font-bold mt-1.5 text-foreground">
                          {item.project.title}
                        </CardTitle>
                        <CardDescription className="text-xs mt-0.5">
                          Posted by {item.project.clientCompany} • Deadline: {item.project.deadline}
                        </CardDescription>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-base font-extrabold font-mono text-primary bg-primary/10 px-2.5 py-1 rounded-xl border border-primary/20">
                          {item.matchScore}% Match
                        </span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4 pt-1">
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {item.project.description}
                    </p>

                    {/* Required Skills Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {item.project.skills.map((sk, sIdx) => {
                        const hasSkill = currentStudent.skills.some(
                          s => s.name.toLowerCase() === sk.toLowerCase()
                        );
                        return (
                          <span
                            key={sIdx}
                            className={`text-[11px] font-medium px-2 py-0.5 rounded-lg border ${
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

                    {/* Match Reasons */}
                    <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/10 text-[11px] text-muted-foreground space-y-0.5">
                      <span className="font-semibold text-primary block">Why you matched:</span>
                      {item.reasons.slice(0, 2).map((r, rIdx) => (
                        <p key={rIdx}>• {r}</p>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-border/50">
                      <span className="text-xs text-muted-foreground">
                        {item.project.applicantsCount} applicants
                      </span>
                      <Button
                        size="sm"
                        className="rounded-xl bg-primary text-white hover:bg-primary/90 text-xs"
                        asChild
                      >
                        <Link to={`/student/projects/${item.project.id}`}>
                          View Project & Apply <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
