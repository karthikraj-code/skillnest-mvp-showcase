import React from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { SKILL_TAXONOMY, computeFidelityQuantumKernel, CLUSTERS } from "@/services/quantumEngine";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Atom, Sparkles, Layers, ArrowRight, ShieldCheck } from "lucide-react";

const StudentSkills: React.FC = () => {
  const { currentStudent } = usePlatform();

  const skillVector = currentStudent.skillVector || new Array(40).fill(0);
  const reduced6D = currentStudent.reducedVector || [0.92, 0.25, 0.45, 0.85, 0.35, 0.15];

  // Calculate pairwise similarity against all 5 clusters
  const clusterSimilarities = CLUSTERS.map(c => {
    const sim = computeFidelityQuantumKernel(reduced6D, c.representativeVector);
    return {
      cluster: c,
      similarity: Math.round(sim * 100)
    };
  });

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <Atom className="w-3.5 h-3.5" /> Quantum Feature Representation
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
            Student Skill Vector & Quantum Feature Map
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
            Mathematical representation of your verified competencies. From 40-dimensional sparse taxonomy vectors to 6-dimensional PCA components and 6-qubit entangled quantum Hilbert states.
          </p>
        </div>

        {/* 6-Qubit Quantum Feature Circuit Card */}
        <Card className="shadow-card border-border/80 bg-slate-950 text-white p-6 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <CardTitle className="text-base font-bold text-white flex items-center gap-2">
                <Atom className="w-5 h-5 text-primary" />
                6-Qubit ZZ Feature Map Encoding Circuit
              </CardTitle>
              <CardDescription className="text-xs text-slate-400">
                Non-linear phase rotation {"Φ(x) = exp(i ∑_j x_j Z_j + ∑_{j<k} (π - x_j)(π - x_k) Z_j Z_k)"}
              </CardDescription>
            </div>
            <span className="text-xs font-mono bg-primary/20 text-primary px-3 py-1 rounded-xl border border-primary/30">
              Assigned: {currentStudent.clusterLabel}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {reduced6D.map((angle, idx) => {
              const domainNames = ["AI / ML", "Frontend", "Backend", "Data Science", "DevOps", "UI / UX"];
              return (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-primary">|q_{idx}⟩</span>
                    <span className="text-[10px] text-slate-400">Dim {idx + 1}</span>
                  </div>
                  <span className="text-xs font-medium block text-white">{domainNames[idx]}</span>
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 font-mono text-[11px] text-emerald-400 text-center">
                    {(angle / Math.PI).toFixed(2)}π rad
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Quantum Fidelity Overlap against 5 Specialization Clusters */}
        <Card className="shadow-card border-border/80">
          <CardHeader className="pb-3 border-b border-border/50">
            <CardTitle className="text-base font-bold">
              Quantum Kernel Similarity with Platform Specialization Clusters
            </CardTitle>
            <CardDescription className="text-xs">
              Computed via Fidelity Quantum Kernel overlap {"K(x_i, c_k) = |⟨Φ(x_i)|Φ(c_k)⟩|²"}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {clusterSimilarities.map(({ cluster, similarity }) => {
                const isMyCluster = cluster.clusterId === currentStudent.clusterId;
                return (
                  <div
                    key={cluster.clusterId}
                    className={`p-4 rounded-2xl border transition-all ${
                      isMyCluster
                        ? "bg-primary/10 border-primary ring-1 ring-primary shadow-sm"
                        : "bg-muted/30 border-border/70"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] uppercase font-bold text-muted-foreground">
                        Cluster #{cluster.clusterId + 1}
                      </span>
                      {isMyCluster && (
                        <span className="text-[10px] font-bold text-primary bg-primary/20 px-1.5 py-0.5 rounded">
                          Active
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-bold text-foreground line-clamp-1">{cluster.label}</h4>
                    <div className="mt-3 text-right">
                      <span className="font-mono text-xl font-extrabold text-foreground">{similarity}%</span>
                      <span className="text-[10px] text-muted-foreground block">State Overlap</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* 40-D Skill Vector Heatmap Table */}
        <Card className="shadow-card border-border/80">
          <CardHeader className="pb-3 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-bold">40-Dimensional Canonical Skill Vector</CardTitle>
                <CardDescription className="text-xs">
                  Sparse normalized vector {"X_i ∈ [0, 1]⁴⁰"} weighted by AI verification confidence
                </CardDescription>
              </div>
              <Button asChild variant="outline" size="sm" className="rounded-xl text-xs">
                <Link to="/student/screening">Retake Screening</Link>
              </Button>
            </div>
          </CardHeader>

          <CardContent className="pt-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {SKILL_TAXONOMY.map((item, idx) => {
                const val = skillVector[idx] || 0;
                const isNonZero = val > 0;
                return (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isNonZero
                        ? "bg-emerald-500/10 border-emerald-500/30 text-foreground"
                        : "bg-muted/20 border-border/50 text-muted-foreground/50"
                    }`}
                  >
                    <span className="text-[9px] font-mono text-muted-foreground block">
                      Dim {idx + 1}
                    </span>
                    <span className="text-[11px] font-medium block truncate text-foreground">
                      {item.name}
                    </span>
                    <span className="text-xs font-mono font-bold block mt-1 text-emerald-600 dark:text-emerald-400">
                      {val.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentSkills;
