import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Atom, ShieldCheck, BrainCircuit, BarChart3, ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <Atom className="w-3.5 h-3.5" /> Research Foundation & Motivation
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
            Hybrid Quantum–Classical Architecture for Student Freelancing
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Addressing the fundamental cold-start and skill-trust dilemmas in freelance talent matching through GenAI verification and Quantum Kernel similarity estimation.
          </p>
        </div>

        {/* Core Problems Addressed */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 rounded-2xl border-border/80 shadow-card bg-card">
            <div className="p-3 rounded-xl bg-red-500/10 text-red-500 w-fit mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-2">1. The Student Cold-Start Problem</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              In conventional freelancing networks (Upwork, Fiverr), ranking algorithms rely heavily on historical project counts and client feedback. Capable university students with deep academic preparation are starved of opportunities due to lack of prior platform history (NDCG@10 drops below 0.51).
            </p>
          </Card>

          <Card className="p-6 rounded-2xl border-border/80 shadow-card bg-card">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500 w-fit mb-4">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-2">2. The Skill-Trust Dilemma</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Self-declared resumes suffer from inflation and lack verifiable proof. Clients waste substantial resources screening unverified applicants. SkillNest replaces self-declared claims with objective LLM-evaluated technical benchmarks and evidence badges.
            </p>
          </Card>
        </div>

        {/* Proposed Methodology Breakdown */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Proposed Hybrid Quantum–Classical Pipeline
          </h2>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-muted/40 border border-border/80 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-primary">
                <span>Phase 1: Automated LLM Screening & Skill Extraction</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Students complete dynamic multi-modal technical challenges. Answers are evaluated using structured LLM prompts that produce objective competency scores and map skills to a 40-dimensional canonical taxonomy.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-muted/40 border border-border/80 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-purple-600 dark:text-purple-400">
                <span>Phase 2: Dimensionality Reduction & Quantum Feature Encoding</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Sparse 40-D student skill vectors are standardized and reduced to a 6-dimensional compact manifold via PCA. These 6 continuous features are then mapped into the Hilbert state space of 6 entangled qubits using the non-linear ZZ Feature Map ($\Phi(x)$).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-muted/40 border border-border/80 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-emerald-600 dark:text-emerald-400">
                <span>Phase 3: Fidelity Quantum Kernel & Spectral Clustering</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The Fidelity Quantum Kernel measures transition probability $K(x_i, x_j) = |\langle \Phi(x_i) | \Phi(x_j) \rangle|^2$ across all student pairs. Spectral graph partitioning divides the student body into 5 specialization clusters (Davies-Bouldin Index 0.56 vs K-Means 0.74).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-muted/40 border border-border/80 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-amber-600 dark:text-amber-400">
                <span>Phase 4: Transparent Multi-Factor Recommendation</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Client requirements are vectorized and matched using a transparent, configurable composite score (Skill Match 35%, Cluster 20%, Verified Competency 20%, Experience 15%, Project Similarity 10%) with explicit explainability clauses.
              </p>
            </div>
          </div>
        </div>

        {/* Academic Disclaimers */}
        <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 space-y-3">
          <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary" /> Note on Quantum Simulation & Experimental Results
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            In accordance with rigorous research principles, QML components are utilized for high-dimensional quantum kernel similarity estimation. We do not claim unconditional quantum computational supremacy; rather, the quantum fidelity metric serves as an expressive, non-linear similarity kernel that demonstrates superior cluster separation and cold-start recommendation metrics (NDCG@10 = 0.89).
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 pt-4">
          <Button asChild className="rounded-xl bg-primary text-white">
            <Link to="/how-it-works">View Interactive Pipeline Walkthrough <ArrowRight className="w-4 h-4 ml-1" /></Link>
          </Button>
          <Button asChild variant="outline" className="rounded-xl">
            <Link to="/admin/evaluation">Inspect Evaluation Benchmarks</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default About;
