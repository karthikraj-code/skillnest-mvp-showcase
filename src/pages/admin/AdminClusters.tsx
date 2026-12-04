import React, { useState } from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { CLUSTERS, computeFidelityQuantumKernel } from "@/services/quantumEngine";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Atom, Sparkles, Layers, Users, ArrowRight, BarChart3, ChevronRight } from "lucide-react";

const AdminClusters: React.FC = () => {
  const { students } = usePlatform();
  const [selectedClusterId, setSelectedClusterId] = useState(0);

  const activeCluster = CLUSTERS.find(c => c.clusterId === selectedClusterId) || CLUSTERS[0];
  const clusterStudents = students.filter(s => s.clusterId === selectedClusterId);

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-3xl bg-card border border-border/80 shadow-card">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold mb-2">
              <Atom className="w-3.5 h-3.5" /> Spectral Graph Partitioning
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
              QML Competency Cluster Explorer (5 Clusters)
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Visualizing the 5 student competency groups identified via Fidelity Quantum Kernel similarity matrices and Graph Laplacian spectral clustering.
            </p>
          </div>

          <Button asChild variant="outline" size="sm" className="rounded-xl text-xs">
            <Link to="/admin/evaluation">View Clustering DBI Metrics</Link>
          </Button>
        </div>

        {/* 5 Cluster Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CLUSTERS.map(c => {
            const isSelected = c.clusterId === selectedClusterId;
            const liveCount = students.filter(s => s.clusterId === c.clusterId).length;
            return (
              <div
                key={c.clusterId}
                onClick={() => setSelectedClusterId(c.clusterId)}
                className={`p-5 rounded-3xl border transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? "bg-purple-500/10 border-purple-500 shadow-glow ring-2 ring-purple-500/40"
                    : "bg-card border-border/80 hover:border-purple-500/40 hover:bg-muted/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">
                    Cluster #{c.clusterId + 1}
                  </span>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
                </div>
                <h3 className="font-bold text-sm text-foreground truncate">{c.label}</h3>
                <span className="text-xs text-muted-foreground block">{liveCount} Students</span>
              </div>
            );
          })}
        </div>

        {/* Selected Cluster Deep-Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Dominant Skills & Quantum Vector */}
          <div className="lg:col-span-6 space-y-6">
            <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border/60">
                <div className="space-y-0.5">
                  <span className="text-xs uppercase font-bold text-primary">
                    Cluster #{activeCluster.clusterId + 1}
                  </span>
                  <CardTitle className="text-xl font-bold">{activeCluster.label}</CardTitle>
                </div>
                <span className="text-xs font-mono font-bold bg-muted px-3 py-1 rounded-xl">
                  {clusterStudents.length} Verified Members
                </span>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {activeCluster.description}
              </p>

              {/* Dominant Skills in Cluster */}
              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-foreground">
                  Dominant Core Skills & Cluster Centroid Weights
                </h4>
                <div className="space-y-2">
                  {activeCluster.dominantSkills.map((sk, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-muted/40 border border-border/60 flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground">{sk.name}</span>
                      <span className="font-mono font-bold text-emerald-600">{sk.weight}% Centroid Strength</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6-D Representative Hilbert Vector */}
              <div className="space-y-2 pt-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-foreground">
                  Representative 6-Qubit Phase Vector
                </h4>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {activeCluster.representativeVector.map((val, idx) => (
                    <div key={idx} className="p-2 rounded-xl bg-slate-950 text-white font-mono text-center text-xs border border-slate-800">
                      <span className="text-[10px] text-slate-400 block">|q_{idx}⟩</span>
                      <span className="text-emerald-400 font-bold">{val.toFixed(2)}π</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Right: Enrolled Students in this Cluster */}
          <div className="lg:col-span-6 space-y-6">
            <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border/60">
                <CardTitle className="text-base font-bold">
                  Students Assigned to {activeCluster.label}
                </CardTitle>
                <span className="text-xs text-muted-foreground">
                  Spectral Affinity &gt; 85%
                </span>
              </div>

              <div className="space-y-3">
                {clusterStudents.map(student => (
                  <div
                    key={student.id}
                    className="p-4 rounded-2xl bg-muted/30 border border-border/60 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="w-10 h-10 rounded-full object-cover border border-border"
                      />
                      <div>
                        <h4 className="font-bold text-xs sm:text-sm text-foreground">{student.name}</h4>
                        <p className="text-[11px] text-muted-foreground">{student.college} ({student.department})</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-xs font-bold text-primary">
                        {student.clusterSimilarity}% Fidelity
                      </span>
                      <span className="text-[10px] text-emerald-600 block font-medium">
                        {student.overallCompetency}% Competency
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminClusters;
