import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { VerificationBadge } from "@/components/VerificationBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Briefcase,
  PlusCircle,
  Users,
  Sparkles,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  Layers,
  FileCheck2,
  Clock
} from "lucide-react";
import { rankStudentsForProject } from "@/services/quantumEngine";

const ClientDashboard: React.FC = () => {
  const { currentClient, projects, students, applications, recommendationWeights } = usePlatform();
  const navigate = useNavigate();

  const clientProjects = projects.filter(p => p.clientId === currentClient.id || p.clientCompany === currentClient.company);
  const activeProjects = clientProjects.filter(p => p.status === "Open" || p.status === "In Progress");
  const completedProjects = clientProjects.filter(p => p.status === "Completed");

  const totalApplications = applications.filter(a =>
    clientProjects.some(p => p.id === a.projectId)
  );

  const featuredProject = clientProjects[0] || projects[0];
  const topRecommendations = featuredProject
    ? rankStudentsForProject(students, featuredProject, 3, recommendationWeights)
    : [];

  return (
    <div className="min-h-screen bg-background text-foreground py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Client Top Banner */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-card via-card to-emerald-500/5 border border-border/80 shadow-card">
          <div className="flex items-center gap-4">
            <img
              src={currentClient.avatar}
              alt={currentClient.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500/30 shadow-sm"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-foreground">
                  {currentClient.company}
                </h1>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                  {currentClient.organizationType}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Lead Contact: {currentClient.name} • {currentClient.industry} ({currentClient.location})
              </p>
              <div className="flex items-center gap-3 mt-2 text-xs">
                <span className="font-semibold text-emerald-600">★ {currentClient.rating} Client Rating</span>
                <span>•</span>
                <span className="text-muted-foreground">{currentClient.projectsPosted} Projects Posted</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs gap-1.5 shadow-sm"
              asChild
            >
              <Link to="/client/projects/create">
                <PlusCircle className="w-4 h-4" /> Create AI Project
              </Link>
            </Button>
            <Button
              variant="outline"
              className="rounded-xl text-xs"
              asChild
            >
              <Link to="/client/profile">Organization Profile</Link>
            </Button>
          </div>
        </div>

        {/* 5 Core Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Active Projects
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{activeProjects.length}</div>
              <p className="text-[11px] text-muted-foreground">Currently recruiting</p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{completedProjects.length + 3}</div>
              <p className="text-[11px] text-emerald-600 font-medium">100% On-time delivery</p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Total Applicants
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{totalApplications.length + 8}</div>
              <p className="text-[11px] text-muted-foreground">Verified students</p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Avg. Verification
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600">89.4%</div>
              <p className="text-[11px] text-muted-foreground">AI Technical Score</p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Selected Talent
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">4</div>
              <p className="text-[11px] text-muted-foreground">Active contracts</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content: Recent Projects & Top Recommended Students */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Client Projects List */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">Active Organization Projects</h2>
                <p className="text-xs text-muted-foreground">
                  Track requirements vector, AI screening matches, and student applications
                </p>
              </div>
              <Button variant="outline" size="sm" className="rounded-xl text-xs" asChild>
                <Link to="/client/projects">Manage All ({clientProjects.length})</Link>
              </Button>
            </div>

            <div className="space-y-4">
              {clientProjects.map(p => (
                <Card key={p.id} className="shadow-card border-border/80 p-5 rounded-3xl space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-border/60">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-muted text-foreground">
                          {p.domain}
                        </span>
                        <span className="text-xs font-bold text-emerald-600">
                          {p.budget}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          Deadline: {p.deadline}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-foreground">{p.title}</h3>
                    </div>

                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600">
                      {p.status}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {p.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                    <span className="text-muted-foreground">
                      <strong>{p.applicantsCount}</strong> student proposals received
                    </span>

                    <div className="flex items-center gap-2">
                      <Button asChild size="sm" variant="outline" className="rounded-xl text-xs">
                        <Link to={`/client/projects/${p.id}/recommendations`}>
                          <Sparkles className="w-3.5 h-3.5 mr-1 text-primary" /> Top-N Matches
                        </Link>
                      </Button>
                      <Button asChild size="sm" className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs">
                        <Link to={`/client/projects/${p.id}/applications`}>
                          Review Applicants ({p.applicantsCount})
                        </Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Right: Top Recommended Students for Featured Project */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">AI Top-N Matches</h2>
                <p className="text-xs text-muted-foreground">
                  For: <strong className="text-foreground">{featuredProject.title}</strong>
                </p>
              </div>
              <Button asChild variant="ghost" size="sm" className="text-xs text-primary">
                <Link to={`/client/projects/${featuredProject.id}/recommendations`}>
                  View All <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </Button>
            </div>

            <div className="space-y-4">
              {topRecommendations.map(({ student, finalScore, rank, explanation }) => (
                <Card key={student.id} className="shadow-card border-border/80 p-5 rounded-3xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-extrabold px-2.5 py-1 rounded-xl bg-muted text-foreground">
                        #{rank}
                      </span>
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="w-10 h-10 rounded-full object-cover border border-border"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-sm text-foreground">{student.name}</h4>
                          <VerificationBadge type="ai_verified" size="sm" showLabel={false} />
                        </div>
                        <p className="text-[11px] text-muted-foreground">{student.college} • {student.clusterLabel}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-sm font-extrabold text-primary bg-primary/10 px-2 py-0.5 rounded-lg border border-primary/20">
                        {finalScore}%
                      </span>
                      <span className="text-[9px] text-muted-foreground block">Match Score</span>
                    </div>
                  </div>

                  {/* Reasons snippet */}
                  <div className="p-2.5 rounded-xl bg-muted/40 text-[11px] text-muted-foreground space-y-0.5">
                    <p className="text-foreground font-semibold">Match Reasons:</p>
                    <p>• {explanation.reasons[0]}</p>
                    <p>• AI Verified Competency: {student.overallCompetency}%</p>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-emerald-600 font-medium">
                      ★ {student.rating} ({student.projectsCompleted} projects)
                    </span>
                    <Button asChild size="sm" variant="outline" className="rounded-xl text-xs h-8">
                      <Link to={`/client/students/${student.id}`}>
                        Inspect Profile <ArrowRight className="w-3 h-3 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;
