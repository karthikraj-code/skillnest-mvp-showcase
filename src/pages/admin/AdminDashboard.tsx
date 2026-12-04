import React from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  Briefcase,
  Atom,
  ShieldCheck,
  TrendingUp,
  BarChart3,
  Sparkles,
  FileCheck2,
  ArrowRight,
  PieChart as PieIcon,
  Activity
} from "lucide-react";
import { CLUSTERS } from "@/services/quantumEngine";

const AdminDashboard: React.FC = () => {
  const { students, clients, projects, screenings, researchMetrics } = usePlatform();

  const verifiedStudentsCount = students.filter(s => s.verificationStatus === "verified").length;
  const verifiedPercentage = students.length > 0 ? Math.round((verifiedStudentsCount / students.length) * 100) : 0;
  const activeProjectsCount = projects.filter(p => p.status === "Open" || p.status === "In Progress").length;

  const evaluatedScreenings = screenings.filter(s => s.groundTruthStatus);
  const screeningAgreement =
    evaluatedScreenings.length > 0
      ? Number(
          (
            (evaluatedScreenings.filter(s => s.status === s.groundTruthStatus).length /
              evaluatedScreenings.length) *
            100
          ).toFixed(1)
        )
      : researchMetrics.screening.agreement;

  return (
    <div className="min-h-screen bg-background text-foreground py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-card via-card to-purple-500/5 border border-border/80 shadow-card">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold mb-2">
              <Activity className="w-3.5 h-3.5" /> Research & Platform Telemetry
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
              Research Administrator & Analytics Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Live monitoring of AI screening precision, QML clustering separation, and recommendation fidelity metrics.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Button asChild className="rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs gap-1.5 shadow-sm">
              <Link to="/admin/evaluation">
                <BarChart3 className="w-4 h-4" /> IEEE Evaluation Dashboard
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-xl text-xs">
              <Link to="/admin/clusters">
                <Atom className="w-4 h-4 mr-1 text-primary" /> QML Clusters
              </Link>
            </Button>
          </div>
        </div>

        {/* 6 Platform Overview Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-1 pt-4">
              <CardTitle className="text-[11px] font-semibold text-muted-foreground uppercase">Total Students</CardTitle>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="text-2xl font-bold text-foreground">{students.length}</div>
              <p className="text-[10px] text-muted-foreground">Registered candidates</p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-1 pt-4">
              <CardTitle className="text-[11px] font-semibold text-muted-foreground uppercase">Verified Talent</CardTitle>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="text-2xl font-bold text-emerald-600">{verifiedStudentsCount}</div>
              <p className="text-[10px] text-muted-foreground">Passed AI Screening ({verifiedPercentage}%)</p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-1 pt-4">
              <CardTitle className="text-[11px] font-semibold text-muted-foreground uppercase">Total Clients</CardTitle>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="text-2xl font-bold text-foreground">{clients.length}</div>
              <p className="text-[10px] text-muted-foreground">Startups & Labs</p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-1 pt-4">
              <CardTitle className="text-[11px] font-semibold text-muted-foreground uppercase">Active Projects</CardTitle>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="text-2xl font-bold text-foreground">{activeProjectsCount}</div>
              <p className="text-[10px] text-muted-foreground">{projects.length} gigs in pipeline</p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-1 pt-4">
              <CardTitle className="text-[11px] font-semibold text-muted-foreground uppercase">LLM Agreement</CardTitle>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="text-2xl font-bold text-primary">{screeningAgreement}%</div>
              <p className="text-[10px] text-muted-foreground">Human vs AI ({screenings.length} samples)</p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-1 pt-4">
              <CardTitle className="text-[11px] font-semibold text-muted-foreground uppercase">QML NDCG@10</CardTitle>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="text-2xl font-bold text-purple-600">{researchMetrics.recommendation.hybridQML.ndcg10}</div>
              <p className="text-[10px] text-muted-foreground">Ranking quality</p>
            </CardContent>
          </Card>
        </div>

        {/* 5 Specialization Clusters Overview */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-foreground">QML Student Competency Clusters (5 Groups)</h2>
              <p className="text-xs text-muted-foreground">
                Extracted via 6-Qubit ZZ Feature Map & Spectral Graph Laplacian partitioning
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="rounded-xl text-xs">
              <Link to="/admin/clusters">Open QML Cluster Visualizer</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CLUSTERS.map(c => {
              const liveClusterCount = students.filter(s => s.clusterId === c.clusterId).length;
              return (
              <Card key={c.clusterId} className="shadow-card border-border/80 p-5 rounded-3xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">
                    Cluster #{c.clusterId + 1}
                  </span>
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: c.color }}
                  />
                </div>
                <h3 className="font-bold text-sm text-foreground line-clamp-1">{c.label}</h3>
                <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                  {c.description}
                </p>

                <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs">
                  <span className="font-bold text-foreground">{liveClusterCount} Students</span>
                  <span className="text-primary font-mono text-[11px]">Active</span>
                </div>
              </Card>
              );
            })}
          </div>
        </div>

        {/* Evaluation Summary & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-4">
            <h3 className="font-bold text-sm text-foreground uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              AI Screening Quality
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-xl bg-muted/40">
                <span>Agreement with Human Graders:</span>
                <strong className="text-foreground">{researchMetrics.screening.agreement}%</strong>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-muted/40">
                <span>Verification Precision:</span>
                <strong className="text-foreground">{researchMetrics.screening.precision}%</strong>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-muted/40">
                <span>Verification Recall:</span>
                <strong className="text-foreground">{researchMetrics.screening.recall}%</strong>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-muted/40">
                <span>Harmonic F1-Score:</span>
                <strong className="text-emerald-600">{researchMetrics.screening.f1}%</strong>
              </div>
            </div>
          </Card>

          <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-4">
            <h3 className="font-bold text-sm text-foreground uppercase tracking-wider flex items-center gap-2">
              <Atom className="w-4 h-4 text-purple-500" />
              Clustering Quality (DBI & Silhouette)
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-xl bg-muted/40">
                <span>K-Means Baseline DBI:</span>
                <strong className="text-muted-foreground">{researchMetrics.clustering.kmeansDBI} DBI</strong>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-muted/40">
                <span>GMM Baseline DBI:</span>
                <strong className="text-muted-foreground">{researchMetrics.clustering.gmmDBI} DBI</strong>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-muted/40">
                <span>QK-Spectral DBI:</span>
                <strong className="text-foreground">{researchMetrics.clustering.qkSpectralDBI} DBI</strong>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-purple-500/10 border border-purple-500/20">
                <span className="font-bold text-purple-700 dark:text-purple-300">Hybrid ML-QML (Proposed):</span>
                <strong className="text-purple-700 dark:text-purple-300">{researchMetrics.clustering.hybridDBI} DBI (Best)</strong>
              </div>
            </div>
          </Card>

          <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-4">
            <h3 className="font-bold text-sm text-foreground uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Recommendation Ranking
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-xl bg-muted/40">
                <span>Precision@5:</span>
                <strong className="text-foreground">{researchMetrics.recommendation.hybridQML.p5} (vs {researchMetrics.recommendation.contentBased.p5} CB)</strong>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-muted/40">
                <span>Recall@5:</span>
                <strong className="text-foreground">{researchMetrics.recommendation.hybridQML.r5} (vs {researchMetrics.recommendation.contentBased.r5} CB)</strong>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-muted/40">
                <span>NDCG@10 Ranking:</span>
                <strong className="text-foreground">{researchMetrics.recommendation.hybridQML.ndcg10} (vs {researchMetrics.recommendation.contentBased.ndcg10} CB)</strong>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <span className="font-bold text-emerald-700 dark:text-emerald-300">Cold-Start New Students:</span>
                <strong className="text-emerald-700 dark:text-emerald-300">{researchMetrics.coldStart.newStudents.proposed} (vs {researchMetrics.coldStart.newStudents.baseline} Base)</strong>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
