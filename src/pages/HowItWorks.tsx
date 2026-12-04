import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Atom,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  Layers,
  Cpu,
  Target,
  ArrowRight,
  CheckCircle2,
  Users,
  Code2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PIPELINE_STEPS = [
  { step: 1, title: "Student Registration", phase: "Onboarding", desc: "Student registers with institutional email, college, degree, and self-declared skills." },
  { step: 2, title: "AI Technical Screening", phase: "Screening", desc: "LLM dynamically generates domain-tailored MCQs, code debugging snippets, and architectural scenarios." },
  { step: 3, title: "Competency Verification", phase: "Verification", desc: "Automated scoring evaluates precision across Technical, Problem Solving, and Domain Knowledge pillars." },
  { step: 4, title: "GenAI Profile Generation", phase: "Profile", desc: "GenAI synthesizes student resume text, screening score, and verified skills into an executive summary." },
  { step: 5, title: "Skill Extraction & Normalization", phase: "Skills", desc: "Variational synonyms (e.g. 'React.js', 'ReactJS') are mapped to a canonical 40-skill canonical taxonomy." },
  { step: 6, title: "40-D Numerical Skill Vector", phase: "Vectorization", desc: "Constructs dense numerical vector X_i = [s_1, ..., s_40] weighted by AI verification confidence." },
  { step: 7, title: "Standardization & Scaling", phase: "Preprocessing", desc: "Applies z-score normalizer to balance multi-skill distribution variance." },
  { step: 8, title: "PCA Dimensionality Reduction", phase: "Preprocessing", desc: "Projects 40-D space onto 6 principal orthogonal components corresponding to core engineering domains." },
  { step: 9, title: "6-Qubit ZZ Feature Map", phase: "Quantum ML", desc: "Encodes the 6 continuous variables into non-linear quantum phase rotations with two-qubit ZZ entanglement." },
  { step: 10, title: "Fidelity Quantum Kernel", phase: "Quantum ML", desc: "Computes pairwise quantum state transition probabilities K(x_i, x_j) = |<Phi(x_i)|Phi(x_j)>|^2." },
  { step: 11, title: "Quantum Similarity Matrix", phase: "Quantum ML", desc: "Assembles NxN non-linear affinity matrix representing topological talent overlaps." },
  { step: 12, title: "Spectral Clustering", phase: "Clustering", desc: "Constructs normalized Graph Laplacian and extracts 5 distinct student specialization clusters." },
  { step: 13, title: "Client Project Creation", phase: "Client", desc: "Client enters free-form project requirements, deliverables, budget, and deadlines." },
  { step: 14, title: "GenAI Project Analysis", phase: "GenAI", desc: "GenAI extracts required skills, technologies, experience tier, and project constraints." },
  { step: 15, title: "Project Requirement Vector", phase: "Matching", desc: "Converts project requirements into a 40-D requirement target vector." },
  { step: 16, title: "Filter Verified Students", phase: "Matching", desc: "Identifies top clusters and filters pre-screened students meeting safety criteria." },
  { step: 17, title: "Composite Multi-Factor Scoring", phase: "Ranking", desc: "Combines Skill Match (35%), Cluster (20%), Competency (20%), Experience (15%), and Similarity (10%)." },
  { step: 18, title: "Top-N Recommendations", phase: "Recommendation", desc: "Ranks top candidates and displays recommendations to the client." },
  { step: 19, title: "Explainable Match Reasoning", phase: "Explainability", desc: "Outputs explicit human-readable reasons why each student is suitable for the project." },
  { step: 20, title: "Application & Selection", phase: "Workflow", desc: "Students apply with 1 click, clients review verifiable competency scores, and award contracts." }
];

const HowItWorks: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState(1);

  const currentStepData = PIPELINE_STEPS.find(s => s.step === selectedStep) || PIPELINE_STEPS[0];

  return (
    <div className="min-h-screen bg-background text-foreground py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
            System Workflow
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
            Complete 20-Step Research Pipeline
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            From initial student registration through quantum kernel similarity to explainable Top-N project recommendation.
          </p>
        </div>

        {/* Interactive Step Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Step List */}
          <div className="lg:col-span-5 space-y-2 max-h-[600px] overflow-y-auto pr-2">
            {PIPELINE_STEPS.map(item => {
              const isSelected = item.step === selectedStep;
              return (
                <button
                  key={item.step}
                  onClick={() => setSelectedStep(item.step)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-primary text-white border-primary shadow-sm font-semibold"
                      : "bg-card border-border/80 text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`font-mono text-xs px-2 py-0.5 rounded ${isSelected ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"}`}>
                      {String(item.step).padStart(2, '0')}
                    </span>
                    <span className="text-xs sm:text-sm">{item.title}</span>
                  </div>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${isSelected ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"}`}>
                    {item.phase}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Step Detail Display */}
          <div className="lg:col-span-7">
            <Card className="glass-card shadow-elevated border-border/80 p-8 rounded-3xl sticky top-24">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/60">
                <span className="font-mono text-3xl font-extrabold text-primary">
                  Step {String(currentStepData.step).padStart(2, '0')}
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                  {currentStepData.phase} Phase
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                {currentStepData.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {currentStepData.desc}
              </p>

              <div className="p-4 rounded-xl bg-muted/60 border border-border/80 space-y-2 mb-6 text-xs">
                <span className="font-semibold text-foreground flex items-center gap-1.5">
                  <Atom className="w-4 h-4 text-primary" /> Technical Implementation Rationale:
                </span>
                <p className="text-muted-foreground leading-relaxed">
                  {currentStepData.step <= 3
                    ? "Replaces vulnerable self-declarations with verifiable performance in multi-domain technical tasks."
                    : currentStepData.step <= 8
                    ? "Projects sparse 40-D taxonomy onto a robust continuous feature subspace."
                    : currentStepData.step <= 12
                    ? "Leverages non-linear quantum phase correlations for superior cluster separation and cold-start density estimation."
                    : "Employs transparent multi-factor weighted ranking with explainable criteria for maximum client trust."}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border/60">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={selectedStep === 1}
                  onClick={() => setSelectedStep(prev => prev - 1)}
                >
                  Previous Step
                </Button>
                <Button
                  size="sm"
                  disabled={selectedStep === 20}
                  className="bg-primary text-white"
                  onClick={() => setSelectedStep(prev => prev + 1)}
                >
                  Next Step
                </Button>
              </div>
            </Card>
          </div>
        </div>

        <div className="text-center pt-8">
          <Button asChild className="rounded-xl bg-primary text-white px-8">
            <Link to="/student/screening">Experience the Screening Phase Live <ArrowRight className="w-4 h-4 ml-1.5" /></Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
