import React from "react";
import { useParams, Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { SKILL_TAXONOMY, computePCA6D } from "@/services/quantumEngine";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Atom, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

const ClientProjectAnalysis: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { projects } = usePlatform();

  const project = projects.find(p => p.id === id) || projects[0];
  const reqVector = project.requirements?.requirementVector || new Array(40).fill(0);
  const reduced6D = computePCA6D(reqVector);

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <Button variant="ghost" size="sm" className="rounded-xl text-xs gap-1" asChild>
          <Link to={`/client/projects/${project.id}`}>
            <ArrowLeft className="w-4 h-4" /> Back to Project Overview
          </Link>
        </Button>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-semibold">
            <BrainCircuit className="w-3.5 h-3.5" /> Requirement Space Encoding
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
            Project Requirement Vector Analysis
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Extracted requirements for "{project.title}" converted to continuous 40-D and 6-D quantum representations.
          </p>
        </div>

        {/* 6-Qubit Rotation Vector */}
        <Card className="shadow-card border-border/80 bg-slate-950 text-white p-6 rounded-3xl space-y-4">
          <CardTitle className="text-base font-bold text-white flex items-center gap-2">
            <Atom className="w-5 h-5 text-emerald-400" />
            Project Target Quantum Encoding Vector
          </CardTitle>
          <CardDescription className="text-xs text-slate-400">
            6-dimensional projection used for Fidelity Quantum Kernel similarity calculations
          </CardDescription>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
            {reduced6D.map((angle, idx) => {
              const domainNames = ["AI / ML", "Frontend", "Backend", "Data Science", "DevOps", "UI / UX"];
              return (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1 text-center">
                  <span className="font-mono text-xs font-bold text-emerald-400 block">|q_{idx}⟩</span>
                  <span className="text-xs text-white block">{domainNames[idx]}</span>
                  <span className="text-[11px] font-mono text-slate-400 block">
                    {(angle / Math.PI).toFixed(2)}π rad
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Extracted 40-D Vector Grid */}
        <Card className="shadow-card border-border/80">
          <CardHeader className="pb-3 border-b border-border/50">
            <CardTitle className="text-base font-bold">40-Dimensional Requirement Taxonomy</CardTitle>
            <CardDescription className="text-xs">
              Canonical skill taxonomy activations extracted by Gemini API
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {SKILL_TAXONOMY.map((item, idx) => {
                const isActivated = (reqVector[idx] || 0) > 0;
                return (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isActivated
                        ? "bg-emerald-500/10 border-emerald-500/30 text-foreground font-bold"
                        : "bg-muted/20 border-border/50 text-muted-foreground/40"
                    }`}
                  >
                    <span className="text-[9px] font-mono text-muted-foreground block">
                      Dim {idx + 1}
                    </span>
                    <span className="text-[11px] block truncate">
                      {item.name}
                    </span>
                    <span className="text-xs font-mono block mt-1">
                      {isActivated ? "1.00 ✓" : "0.00"}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button asChild className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs">
            <Link to={`/client/projects/${project.id}/recommendations`}>
              Inspect Student Recommendations <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ClientProjectAnalysis;
