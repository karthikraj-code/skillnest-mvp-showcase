import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { VerificationBadge } from "@/components/VerificationBadge";
import { usePlatform } from "@/contexts/PlatformContext";
import {
  Atom,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  ArrowRight,
  Search,
  Code2,
  Users,
  Target,
  Zap,
  BarChart3,
  Layers,
  Award,
  ChevronRight,
  TrendingUp,
  BrainCircuit,
  FileCheck2
} from "lucide-react";
import { motion } from "framer-motion";
import { computePCA6D, computeFidelityQuantumKernel, CLUSTERS } from "@/services/quantumEngine";

const Index = () => {
  const navigate = useNavigate();
  const { students, projects, setRole } = usePlatform();

  // Interactive Quantum Kernel Playground State
  const [activeQubitIdx, setActiveQubitIdx] = useState(0);
  const sampleInput40D = [0.94, 0.91, 0.88, 0.84, 0.85, 0.79, 0.72, 0.65, 0.5, 0.4, 0.3, 0.2];
  const sample6D = computePCA6D(sampleInput40D);
  const sampleKernelSim = Math.round(computeFidelityQuantumKernel(sample6D, CLUSTERS[0].representativeVector) * 100);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* ============================================================ */}
      {/* SECTION 1: HERO SECTION */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-border/40">
        {/* Background decorative glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/15 blur-[120px] rounded-full pointer-events-none -z-10" />
        <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold"
              >
                <Atom className="w-4 h-4 animate-spin" style={{ animationDuration: '8s' }} />
                Hybrid Quantum–Classical AI Research Platform
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.12]"
              >
                Verified Student Talent. <br />
                <span className="text-gradient">Intelligent Project Matching.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-muted-foreground text-lg sm:text-xl max-w-2xl leading-relaxed"
              >
                An AI-powered student freelancing platform that verifies technical competency through automated LLM screening, encodes skill spaces with 6-Qubit Quantum Feature Maps, and recommends verified students with explainable fidelity scores.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Button
                  size="lg"
                  className="rounded-xl px-7 bg-primary text-white hover:bg-primary/90 shadow-glow font-medium text-base gap-2"
                  onClick={() => {
                    setRole("student");
                    navigate("/student/screening");
                  }}
                >
                  <Sparkles className="w-5 h-5" />
                  Get Started as Student
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-xl px-6 font-medium text-base border-border hover:bg-muted gap-2"
                  onClick={() => {
                    setRole("client");
                    navigate("/client/projects/create");
                  }}
                >
                  <Code2 className="w-5 h-5 text-emerald-500" />
                  Post Project as Client
                </Button>
              </motion.div>

              {/* Trust Badges */}
              <div className="pt-6 flex flex-wrap items-center gap-6 text-xs text-muted-foreground border-t border-border/50">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Cold-Start Solved via AI Verification</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Fidelity Quantum Kernel (ZZ Map)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-500" />
                  <span>Transparent Top-N Ranking</span>
                </div>
              </div>
            </div>

            {/* Right Card / Interactive Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <Card className="glass-card shadow-elevated border-border/80 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-primary/20 to-transparent pointer-events-none rounded-bl-full" />
                
                <CardHeader className="pb-3 border-b border-border/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
                        Live Verified Match Preview
                      </span>
                    </div>
                    <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                      Match: 94%
                    </span>
                  </div>
                  <CardTitle className="text-base font-semibold pt-1">
                    AI E-Commerce Recommendation Engine
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Client: StartupX Technologies • Budget: ₹18,000
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-4 space-y-4">
                  {/* Student Match Header */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-muted/60 border border-border/60">
                    <div className="flex items-center gap-3">
                      <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                        alt="Priya Sharma"
                        className="w-10 h-10 rounded-full object-cover border border-primary/30"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-sm font-semibold text-foreground">Priya Sharma</h4>
                          <VerificationBadge type="ai_verified" size="sm" showLabel={false} />
                        </div>
                        <p className="text-xs text-muted-foreground">IIT Delhi • AI & ML Cluster</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">87% Competency</span>
                      <p className="text-[10px] text-muted-foreground">AI Verified</p>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div>
                    <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider block mb-2">
                      Verified Skill Evidence:
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background border border-border/80 text-xs">
                        <span className="font-medium text-foreground">Python</span>
                        <span className="text-emerald-600 font-bold">94% ✓</span>
                      </div>
                      <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background border border-border/80 text-xs">
                        <span className="font-medium text-foreground">Machine Learning</span>
                        <span className="text-emerald-600 font-bold">91% ✓</span>
                      </div>
                      <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background border border-border/80 text-xs">
                        <span className="font-medium text-foreground">Scikit-Learn</span>
                        <span className="text-emerald-600 font-bold">88% ✓</span>
                      </div>
                      <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background border border-border/80 text-xs">
                        <span className="font-medium text-foreground">SQL</span>
                        <span className="text-emerald-600 font-bold">85% ✓</span>
                      </div>
                    </div>
                  </div>

                  {/* Explainability Callout */}
                  <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 text-xs space-y-1.5">
                    <span className="font-semibold text-primary flex items-center gap-1">
                      <BrainCircuit className="w-3.5 h-3.5" /> Explainable Recommendation Reasons:
                    </span>
                    <ul className="text-[11px] text-muted-foreground space-y-1">
                      <li>• 4/4 required skills verified with high test accuracy</li>
                      <li>• 89% Quantum State Fidelity in Cluster #1 (AI & ML)</li>
                      <li>• 8 completed production deliverables with 4.9 client rating</li>
                    </ul>
                  </div>

                  <Button
                    className="w-full rounded-xl bg-primary text-white hover:bg-primary/90 text-xs"
                    onClick={() => {
                      setRole("student");
                      navigate("/student/dashboard");
                    }}
                  >
                    View Full Student Dashboard <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 2: HOW IT WORKS (5 STEPS) */}
      {/* ============================================================ */}
      <section className="py-20 bg-muted/30 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
              End-to-End Pipeline
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              How the Platform Works
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              A 5-phase intelligent pipeline combining Generative AI evaluation with Quantum Machine Learning kernel similarity to eliminate the student cold-start problem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              {
                step: "01",
                title: "AI Screening",
                desc: "Students undergo domain-tailored technical, coding, and scenario assessments evaluated by GenAI.",
                icon: FileCheck2,
                color: "text-blue-500 bg-blue-500/10"
              },
              {
                step: "02",
                title: "Skill Verification",
                desc: "Objective scoring issues verifiable evidence badges, separating self-declared claims from proven skills.",
                icon: ShieldCheck,
                color: "text-emerald-500 bg-emerald-500/10"
              },
              {
                step: "03",
                title: "AI Profile Generation",
                desc: "GenAI synthesizes resume text, screening results, and code repositories into a structured profile.",
                icon: Sparkles,
                color: "text-purple-500 bg-purple-500/10"
              },
              {
                step: "04",
                title: "Skill Clustering",
                desc: "40-D skill vectors are reduced via PCA, encoded with 6-Qubit ZZ Feature Maps, and clustered with Fidelity Kernels.",
                icon: Atom,
                color: "text-amber-500 bg-amber-500/10"
              },
              {
                step: "05",
                title: "Smart Matching",
                desc: "Client projects are analyzed by GenAI and matched to Top-N verified students with explainable scores.",
                icon: Target,
                color: "text-primary bg-primary/10"
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-card border border-border/80 p-6 rounded-2xl relative shadow-card hover-lift flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-2xl font-extrabold text-muted-foreground/40">
                        {item.step}
                      </span>
                      <div className={`p-2.5 rounded-xl ${item.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="font-display font-bold text-base text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-border/40 text-[11px] font-semibold text-primary flex items-center gap-1">
                    Phase {index + 1} Pipeline <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3 & 4: FOR STUDENTS & FOR CLIENTS */}
      {/* ============================================================ */}
      <section className="py-20 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* For Students */}
            <div className="bg-gradient-to-br from-card to-card/60 border border-border/80 p-8 rounded-3xl shadow-card relative overflow-hidden">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold mb-4">
                <Users className="w-3.5 h-3.5" /> For College Students
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Break the Cold-Start Trap. Prove Your Technical Competency.
              </h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                Traditional freelancing marketplaces demand years of platform reviews that students cannot have. SkillNest gives you immediate credibility through AI verification.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  "Verify skills through automated MCQ, code analysis, and scenario screening",
                  "Receive an AI-generated structured profile with verified competence badges",
                  "Discover projects intelligently ranked according to your exact quantum cluster",
                  "Apply with confidence backed by objective proof of technical ability"
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground/90">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <Button
                className="rounded-xl bg-primary text-white hover:bg-primary/90"
                onClick={() => {
                  setRole("student");
                  navigate("/student/screening");
                }}
              >
                Start AI Skill Screening <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>

            {/* For Clients */}
            <div className="bg-gradient-to-br from-card to-card/60 border border-border/80 p-8 rounded-3xl shadow-card relative overflow-hidden">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold mb-4">
                <Code2 className="w-3.5 h-3.5" /> For Clients & Startups
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Describe Your Project in Plain English. Discover Top Talent.
              </h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                No more sorting through hundreds of unvetted proposals. Let our GenAI extract requirements and recommend the Top-N pre-verified student specialists.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  "Simply describe your goals—GenAI automatically extracts skills, domain & complexity",
                  "Receive Top-5 ranked student recommendations with transparent scoring reasons",
                  "Verify student code quality and screening test performance before hiring",
                  "Accelerate project delivery with motivated, tier-1 verified university talent"
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground/90">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <Button
                className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
                onClick={() => {
                  setRole("client");
                  navigate("/client/projects/create");
                }}
              >
                Analyze Project with AI <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5: QUANTUM & AI TECHNOLOGY DEEP DIVE */}
      {/* ============================================================ */}
      <section className="py-20 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/20 px-3 py-1 rounded-full border border-primary/30">
              Core Technical Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Hybrid Quantum–Classical Pipeline
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Explore the mathematical pipeline connecting 40-D sparse skill taxonomies to 6-Qubit Hilbert state spaces and Spectral Clustering.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <Card className="bg-slate-900/90 border-slate-800 text-white p-6 rounded-2xl space-y-3">
              <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400 w-fit">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">1. GenAI Screening & Parsing</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Evaluates multi-modal student responses (code syntax, algorithmic correctness, architectural scenarios). Normalizes arbitrary skill terms into a unified 40-skill canonical taxonomy.
              </p>
            </Card>

            <Card className="bg-slate-900/90 border-slate-800 text-white p-6 rounded-2xl space-y-3">
              <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400 w-fit">
                <Atom className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">2. 6-Qubit ZZ Feature Map</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Applies non-linear quantum phase encoding Φ(x) with two-qubit entangling ZZ gates:
                <span className="block mt-2 font-mono text-[11px] text-purple-300 bg-slate-950 p-2 rounded-lg border border-slate-800">
                  {"Φ(x) = exp(i ∑_j x_j Z_j + ∑_{j<k} (π - x_j)(π - x_k) Z_j Z_k)"}
                </span>
              </p>
            </Card>

            <Card className="bg-slate-900/90 border-slate-800 text-white p-6 rounded-2xl space-y-3">
              <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 w-fit">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">3. Fidelity Kernel & Spectral Clustering</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Constructs high-fidelity quantum kernel similarity matrices <span className="font-mono text-emerald-300">{"K(x_i, x_j) = |⟨Φ(x_i)|Φ(x_j)⟩|²"}</span> for Graph Laplacian spectral partitioning into 5 distinct student specialization clusters.
              </p>
            </Card>
          </div>

          {/* Interactive Quantum Qubit Visualizer Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Atom className="w-5 h-5 text-primary" />
                  Live 6-Qubit Quantum Feature Map Simulation
                </h4>
                <p className="text-xs text-slate-400">
                  Click on qubits to inspect rotation angle encoding θ_i and entanglement pair overlaps.
                </p>
              </div>
              <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
                <span className="text-slate-400">State Fidelity Overlap:</span>
                <span className="font-mono font-bold text-emerald-400">{sampleKernelSim}%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {sample6D.map((angle, idx) => {
                const isSelected = activeQubitIdx === idx;
                const domainNames = ["AI / ML", "Frontend", "Backend", "Data Science", "DevOps", "UI / UX"];
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveQubitIdx(idx)}
                    className={`p-4 rounded-xl text-left border transition-all ${
                      isSelected
                        ? "bg-primary/20 border-primary text-white shadow-glow"
                        : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold text-primary">|q_{idx}⟩</span>
                      <div className={`w-2 h-2 rounded-full ${isSelected ? "bg-primary animate-ping" : "bg-slate-700"}`} />
                    </div>
                    <span className="text-xs font-medium block text-white">{domainNames[idx]}</span>
                    <span className="text-[11px] font-mono text-slate-400 block mt-1">
                      θ = {(angle / Math.PI).toFixed(2)}π rad
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 6: CALL TO ACTION */}
      {/* ============================================================ */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto text-primary">
            <Sparkles className="w-7 h-7" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
            Start Building With Verified Student Talent
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Join the research demonstration platform. Experience automated competency verification, quantum kernel recommendations, and trusted project collaboration.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="rounded-xl px-8 bg-primary text-white hover:bg-primary/90 shadow-glow font-medium text-base"
              onClick={() => {
                setRole("student");
                navigate("/student/screening");
              }}
            >
              Take AI Screening Test
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-xl px-8 font-medium text-base hover:bg-muted"
              onClick={() => {
                setRole("admin");
                navigate("/admin/evaluation");
              }}
            >
              View Research Benchmarks
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
