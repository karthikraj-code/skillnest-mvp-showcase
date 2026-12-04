import React, { useState } from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  BarChart3,
  Atom,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  FileCheck2,
  Download,
  AlertTriangle,
  Layers,
  CheckCircle2
} from "lucide-react";
import { CLUSTERS, computeFidelityQuantumKernel } from "@/services/quantumEngine";
import { EXPERIMENTAL_SETUP } from "@/services/mockData";

const AdminEvaluation: React.FC = () => {
  const { researchMetrics, students, projects, screenings } = usePlatform();
  const [activeTab, setActiveTab] = useState<"all" | "screening" | "clustering" | "recommendation" | "coldstart" | "ablation">("all");

  // Pre-computed 5x5 Quantum Kernel Similarity Heatmap Matrix for the 5 clusters
  const kernelMatrix = CLUSTERS.map(c1 =>
    CLUSTERS.map(c2 => Math.round(computeFidelityQuantumKernel(c1.representativeVector, c2.representativeVector) * 100))
  );

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-3xl bg-card border border-border/80 shadow-card">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold mb-2">
              <BarChart3 className="w-3.5 h-3.5" /> IEEE Research Benchmark Suite
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
              Research Evaluation Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Comprehensive experimental evaluation of LLM Screening, QML Clustering, Recommendation Ranking, and Cold-Start mitigation.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 text-xs max-w-xs space-y-1">
            <span className="font-bold flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" /> Academic Notice:
            </span>
            <p className="text-[11px] leading-tight">
              Dataset: {students.length} Students, {projects.length} Projects, {screenings.length} Screenings ({EXPERIMENTAL_SETUP.datasetSummary.plannedTrainTestSplit.label} split) &amp; 10,000-sample benchmark workbook.
            </p>
          </div>
        </div>

        {/* Experimental Setup Configuration Strip */}
        <Card className="shadow-card border-border/80 p-5 rounded-3xl">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/60 mb-4">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Atom className="w-4 h-4 text-purple-600" />
              Experimental Setup Configuration
            </CardTitle>
            <span className="text-[11px] font-mono text-muted-foreground">
              {EXPERIMENTAL_SETUP.quantumConfiguration.quantumFeatureMap} • {EXPERIMENTAL_SETUP.quantumConfiguration.numberOfQubits} Qubits • reps={EXPERIMENTAL_SETUP.quantumConfiguration.featureMapRepetitions} • {EXPERIMENTAL_SETUP.quantumConfiguration.entanglement} Entanglement
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60">
              <span className="text-[10px] text-muted-foreground block">Student Profiles</span>
              <strong className="font-mono text-sm">{EXPERIMENTAL_SETUP.datasetSummary.studentProfiles} (16/4)</strong>
            </div>
            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60">
              <span className="text-[10px] text-muted-foreground block">Client Projects</span>
              <strong className="font-mono text-sm">{EXPERIMENTAL_SETUP.datasetSummary.clientProjects} (8/2)</strong>
            </div>
            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60">
              <span className="text-[10px] text-muted-foreground block">Screening Samples</span>
              <strong className="font-mono text-sm">{EXPERIMENTAL_SETUP.datasetSummary.screeningSamples} (24/6)</strong>
            </div>
            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60">
              <span className="text-[10px] text-muted-foreground block">Skill Features / Domains</span>
              <strong className="font-mono text-sm">{EXPERIMENTAL_SETUP.datasetSummary.skillFeatures} / {EXPERIMENTAL_SETUP.datasetSummary.technicalDomains}</strong>
            </div>
            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60">
              <span className="text-[10px] text-muted-foreground block">Clusters / PCA Dim</span>
              <strong className="font-mono text-sm">{EXPERIMENTAL_SETUP.preprocessingAndClustering.numberOfClusters} / {EXPERIMENTAL_SETUP.preprocessingAndClustering.pcaComponents}-D</strong>
            </div>
            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60">
              <span className="text-[10px] text-muted-foreground block">Backend Simulator</span>
              <strong className="font-mono text-xs">{EXPERIMENTAL_SETUP.quantumConfiguration.executionBackend}</strong>
            </div>
          </div>
        </Card>

        {/* Section Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-border/60 pb-3">
          {[
            { id: "all", label: "All Benchmarks" },
            { id: "screening", label: "1. LLM Screening" },
            { id: "clustering", label: "2. QML Clustering" },
            { id: "recommendation", label: "3. Top-N Ranking" },
            { id: "coldstart", label: "4. Cold-Start Analysis" },
            { id: "ablation", label: "5. Ablation Study" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-purple-600 text-white shadow-sm"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ============================================================ */}
        {/* 1. LLM SCREENING EVALUATION */}
        {/* ============================================================ */}
        {(activeTab === "all" || activeTab === "screening") && (
          <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <div>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-primary" />
                  1. LLM-Based Technical Screening Evaluation
                </CardTitle>
                <CardDescription className="text-xs">
                  Human Expert Evaluators vs. Automated Gemini LLM Evaluator (N = 10,000 synthetic benchmark samples; {screenings.length} dataset screenings)
                </CardDescription>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-xl">
                F1-Score: {researchMetrics.screening.f1}%
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
                <span className="text-xs font-semibold text-muted-foreground">Inter-Rater Agreement</span>
                <div className="text-2xl font-bold font-mono text-foreground">{researchMetrics.screening.agreement}%</div>
                <Progress value={researchMetrics.screening.agreement} className="h-1.5" />
                <p className="text-[10px] text-muted-foreground">10,000-sample benchmark</p>
              </div>

              <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
                <span className="text-xs font-semibold text-muted-foreground">Verification Precision</span>
                <div className="text-2xl font-bold font-mono text-foreground">{researchMetrics.screening.precision}%</div>
                <Progress value={researchMetrics.screening.precision} className="h-1.5" />
                <p className="text-[10px] text-muted-foreground">Minimal false-positive rate</p>
              </div>

              <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
                <span className="text-xs font-semibold text-muted-foreground">Verification Recall</span>
                <div className="text-2xl font-bold font-mono text-foreground">{researchMetrics.screening.recall}%</div>
                <Progress value={researchMetrics.screening.recall} className="h-1.5" />
                <p className="text-[10px] text-muted-foreground">Comprehensive coverage</p>
              </div>

              <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
                <span className="text-xs font-semibold text-muted-foreground">Harmonic F1-Score</span>
                <div className="text-2xl font-bold font-mono text-emerald-600">{researchMetrics.screening.f1}%</div>
                <Progress value={researchMetrics.screening.f1} className="h-1.5 bg-emerald-500/20" />
                <p className="text-[10px] text-muted-foreground">Balanced accuracy metric</p>
              </div>
            </div>
          </Card>
        )}

        {/* ============================================================ */}
        {/* 2. CLUSTERING QUALITY: DAVIES-BOULDIN & SILHOUETTE */}
        {/* ============================================================ */}
        {(activeTab === "all" || activeTab === "clustering") && (
          <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <div>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Atom className="w-4 h-4 text-purple-600" />
                  2. Clustering Quality Comparison (K = 5 Competency Clusters)
                </CardTitle>
                <CardDescription className="text-xs">
                  Lower Davies-Bouldin Index (DBI) & Higher Silhouette Score indicate superior cluster separation
                </CardDescription>
              </div>
              <span className="text-xs font-mono font-bold text-purple-600 bg-purple-500/10 px-2.5 py-1 rounded-xl">
                DBI: {researchMetrics.clustering.hybridDBI} | Sil: {researchMetrics.clustering.hybridSil}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Davies-Bouldin Index Table */}
              <div className="p-4 rounded-2xl bg-muted/30 border border-border/70 space-y-3">
                <h4 className="font-bold text-xs text-foreground uppercase tracking-wider">
                  Davies-Bouldin Index (DBI) — Lower is Better ↓
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-background border border-border">
                    <span>K-Means Baseline</span>
                    <strong className="font-mono text-muted-foreground">{researchMetrics.clustering.kmeansDBI} DBI</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-background border border-border">
                    <span>GMM Baseline</span>
                    <strong className="font-mono text-muted-foreground">{researchMetrics.clustering.gmmDBI} DBI</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-background border border-border">
                    <span>QK-Spectral</span>
                    <strong className="font-mono text-foreground">{researchMetrics.clustering.qkSpectralDBI} DBI</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30">
                    <span className="font-bold text-purple-700 dark:text-purple-300">Hybrid ML-QML (Proposed)</span>
                    <strong className="font-mono text-purple-700 dark:text-purple-300">{researchMetrics.clustering.hybridDBI} DBI (Best)</strong>
                  </div>
                </div>
              </div>

              {/* Silhouette Score Table */}
              <div className="p-4 rounded-2xl bg-muted/30 border border-border/70 space-y-3">
                <h4 className="font-bold text-xs text-foreground uppercase tracking-wider">
                  Silhouette Score — Higher is Better ↑
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-background border border-border">
                    <span>K-Means Baseline</span>
                    <strong className="font-mono text-muted-foreground">{researchMetrics.clustering.kmeansSil}</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-background border border-border">
                    <span>GMM Baseline</span>
                    <strong className="font-mono text-muted-foreground">{researchMetrics.clustering.gmmSil}</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-background border border-border">
                    <span>QK-Spectral</span>
                    <strong className="font-mono text-foreground">{researchMetrics.clustering.qkSpectralSil}</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                    <span className="font-bold text-emerald-700 dark:text-emerald-300">Hybrid ML-QML (Proposed)</span>
                    <strong className="font-mono text-emerald-700 dark:text-emerald-300">{researchMetrics.clustering.hybridSil} (Best)</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive 5x5 Fidelity Quantum Kernel Matrix Heatmap */}
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-xs text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Atom className="w-4 h-4 text-primary" /> 5×5 Quantum Kernel State Similarity Heatmap (K_ij = |⟨Φ_i|Φ_j⟩|²)
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-center border-collapse">
                  <thead>
                    <tr className="border-b border-border/60">
                      <th className="p-2 text-left font-bold text-muted-foreground">Cluster</th>
                      {CLUSTERS.map(c => (
                        <th key={c.clusterId} className="p-2 font-bold text-foreground truncate max-w-[120px]">
                          C#{c.clusterId + 1}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {kernelMatrix.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-border/40">
                        <td className="p-2 text-left font-semibold text-foreground">
                          C#{rIdx + 1} ({CLUSTERS[rIdx].label.split(' ')[0]})
                        </td>
                        {row.map((val, cIdx) => {
                          const isDiag = rIdx === cIdx;
                          return (
                            <td
                              key={cIdx}
                              className={`p-2.5 font-mono font-bold ${
                                isDiag
                                  ? "bg-purple-600 text-white"
                                  : val > 60
                                  ? "bg-purple-500/30 text-foreground"
                                  : "bg-muted/30 text-muted-foreground"
                              }`}
                            >
                              {val}%
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        )}

        {/* ============================================================ */}
        {/* 3. RECOMMENDATION QUALITY */}
        {/* ============================================================ */}
        {(activeTab === "all" || activeTab === "recommendation") && (
          <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <div>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  3. Recommendation Quality & Ranking Accuracy
                </CardTitle>
                <CardDescription className="text-xs">
                  Benchmarking Content-Based, KNN, GNN, and Hybrid ML-QML across Top-5 and Top-10 lists
                </CardDescription>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-xl">
                NDCG@10: 0.89
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-border/60 text-muted-foreground">
                    <th className="p-3 text-left font-bold">Recommendation Architecture</th>
                    <th className="p-3 text-center font-bold">Precision@5 (P@5)</th>
                    <th className="p-3 text-center font-bold">Recall@5 (R@5)</th>
                    <th className="p-3 text-center font-bold">NDCG@10 Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  <tr>
                    <td className="p-3 font-medium text-foreground">Content-Based Baseline</td>
                    <td className="p-3 text-center font-mono">0.72</td>
                    <td className="p-3 text-center font-mono">0.65</td>
                    <td className="p-3 text-center font-mono">0.74</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-foreground">K-Nearest Neighbors (KNN)</td>
                    <td className="p-3 text-center font-mono">0.76</td>
                    <td className="p-3 text-center font-mono">0.69</td>
                    <td className="p-3 text-center font-mono">0.78</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-foreground">Graph Neural Network (GNN)</td>
                    <td className="p-3 text-center font-mono">0.80</td>
                    <td className="p-3 text-center font-mono">0.73</td>
                    <td className="p-3 text-center font-mono">0.82</td>
                  </tr>
                  <tr className="bg-emerald-500/10 font-bold">
                    <td className="p-3 text-emerald-700 dark:text-emerald-300">Hybrid ML-QML Framework (Proposed)</td>
                    <td className="p-3 text-center font-mono text-emerald-700 dark:text-emerald-300">0.84</td>
                    <td className="p-3 text-center font-mono text-emerald-700 dark:text-emerald-300">0.78</td>
                    <td className="p-3 text-center font-mono text-emerald-700 dark:text-emerald-300">0.89 (+15%)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* ============================================================ */}
        {/* 4. COLD-START COMPARISON */}
        {/* ============================================================ */}
        {(activeTab === "all" || activeTab === "coldstart") && (
          <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <div>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-500" />
                  4. Cold-Start Student Performance (NDCG@10)
                </CardTitle>
                <CardDescription className="text-xs">
                  Evaluating recommendation accuracy when students have 0 prior freelance projects vs. traditional baseline
                </CardDescription>
              </div>
              <span className="text-xs font-mono font-bold text-blue-600 bg-blue-500/10 px-2.5 py-1 rounded-xl">
                +49% Cold-Start Lift
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-muted/40 border border-border/60 space-y-3">
                <h4 className="font-bold text-xs text-foreground">New Students (0 Projects)</h4>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Standard Baseline:</span>
                    <strong className="font-mono text-red-500">0.51 NDCG</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold text-foreground">SkillNest QML:</span>
                    <strong className="font-mono text-emerald-600">0.76 NDCG (+49%)</strong>
                  </div>
                </div>
                <Progress value={76} className="h-2 bg-muted" />
              </div>

              <div className="p-5 rounded-2xl bg-muted/40 border border-border/60 space-y-3">
                <h4 className="font-bold text-xs text-foreground">Limited Experience (1-2 Projects)</h4>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Standard Baseline:</span>
                    <strong className="font-mono text-muted-foreground">0.64 NDCG</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold text-foreground">SkillNest QML:</span>
                    <strong className="font-mono text-emerald-600">0.81 NDCG (+26%)</strong>
                  </div>
                </div>
                <Progress value={81} className="h-2 bg-muted" />
              </div>

              <div className="p-5 rounded-2xl bg-muted/40 border border-border/60 space-y-3">
                <h4 className="font-bold text-xs text-foreground">Experienced (3+ Projects)</h4>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Standard Baseline:</span>
                    <strong className="font-mono text-muted-foreground">0.78 NDCG</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold text-foreground">SkillNest QML:</span>
                    <strong className="font-mono text-emerald-600">0.86 NDCG (+10%)</strong>
                  </div>
                </div>
                <Progress value={86} className="h-2 bg-muted" />
              </div>
            </div>
          </Card>
        )}

        {/* ============================================================ */}
        {/* 5. ABLATION STUDY */}
        {/* ============================================================ */}
        {(activeTab === "all" || activeTab === "ablation") && (
          <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <div>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Layers className="w-4 h-4 text-purple-500" />
                  5. Ablation Study: Incremental Pipeline Contribution
                </CardTitle>
                <CardDescription className="text-xs">
                  Measuring NDCG@10 ranking performance as each architectural subsystem is sequentially integrated
                </CardDescription>
              </div>
              <span className="text-xs font-mono font-bold text-purple-600 bg-purple-500/10 px-2.5 py-1 rounded-xl">
                Full Framework: 0.89
              </span>
            </div>

            <div className="space-y-3">
              {[
                { stage: "Classical ML Only (Cosine Similarity on Raw Skills)", score: 0.78, delta: "+0.00" },
                { stage: "+ GenAI Screening & Standardized Taxonomy Extraction", score: 0.82, delta: "+0.04" },
                { stage: "+ Graph Spectral Clustering Partitioning", score: 0.85, delta: "+0.03" },
                { stage: "+ 6-Qubit Quantum ZZ Feature Map Encoding", score: 0.87, delta: "+0.02" },
                { stage: "Full Framework (Hybrid ML-QML with Fidelity Quantum Kernel)", score: 0.89, delta: "+0.02" }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                    idx === 4
                      ? "bg-purple-500/10 border-purple-500/30 text-purple-900 dark:text-purple-200 font-bold"
                      : "bg-muted/30 border-border/60 text-foreground"
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className="text-xs font-medium">{item.stage}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs shrink-0">
                    <span className="font-mono text-muted-foreground">{item.delta}</span>
                    <span className="font-mono text-base font-extrabold">{item.score} NDCG</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AdminEvaluation;
