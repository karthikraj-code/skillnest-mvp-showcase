import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { rankStudentsForProject } from "@/services/quantumEngine";
import { VerificationBadge } from "@/components/VerificationBadge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Sparkles,
  ShieldCheck,
  Atom,
  UserCheck,
  CheckCircle2,
  ArrowLeft,
  Mail,
  ExternalLink,
  ChevronDown,
  BrainCircuit,
  Award
} from "lucide-react";
import { toast } from "sonner";

const ClientProjectRecommendations: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { projects, students, recommendationWeights } = usePlatform();

  const project = projects.find(p => p.id === id) || projects[0];
  const ranked = rankStudentsForProject(students, project, 5, recommendationWeights);

  const [invitedStudents, setInvitedStudents] = useState<Record<string, boolean>>({});

  const handleInvite = (studentId: string, studentName: string) => {
    setInvitedStudents(prev => ({ ...prev, [studentId]: true }));
    toast.success(`Direct invitation sent to ${studentName}!`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Nav Link */}
        <Button variant="ghost" size="sm" className="rounded-xl text-xs gap-1" asChild>
          <Link to="/client/dashboard">
            <ArrowLeft className="w-4 h-4" /> Back to Client Dashboard
          </Link>
        </Button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-card via-card to-primary/5 border border-border/80 shadow-card">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
                {project.domain}
              </span>
              <span className="text-xs font-bold text-foreground">
                Budget: {project.budget}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-display text-foreground">
              Top Recommended Students for: {project.title}
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Ranked via Quantum Kernel similarity, verified competency, and domain cluster alignment
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button asChild variant="outline" size="sm" className="rounded-xl text-xs">
              <Link to={`/client/projects/${project.id}/applications`}>
                Review Applied Students ({project.applicantsCount})
              </Link>
            </Button>
          </div>
        </div>

        {/* Weights indicator */}
        <div className="p-4 rounded-2xl bg-muted/40 border border-border/80 flex flex-wrap items-center justify-between text-xs gap-2">
          <span className="font-semibold text-foreground flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-primary" /> Active Multi-Factor Weights:
          </span>
          <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
            <span>Skill Match: <strong className="text-foreground">{(recommendationWeights.skillMatch * 100).toFixed(0)}%</strong></span>
            <span>•</span>
            <span>Cluster Relevance: <strong className="text-foreground">{(recommendationWeights.clusterRelevance * 100).toFixed(0)}%</strong></span>
            <span>•</span>
            <span>AI Competency: <strong className="text-foreground">{(recommendationWeights.competency * 100).toFixed(0)}%</strong></span>
            <span>•</span>
            <span>Experience: <strong className="text-foreground">{(recommendationWeights.experience * 100).toFixed(0)}%</strong></span>
            <span>•</span>
            <span>Project Similarity: <strong className="text-foreground">{(recommendationWeights.projectSimilarity * 100).toFixed(0)}%</strong></span>
          </div>
          <Button asChild variant="ghost" size="sm" className="h-6 text-[11px] text-primary">
            <Link to="/admin/recommendations">Tune Weights</Link>
          </Button>
        </div>

        {/* Top-N Recommendations List */}
        <div className="space-y-6">
          {ranked.map(({ student, finalScore, rank, explanation }) => {
            const isInvited = invitedStudents[student.id];
            return (
              <Card key={student.id} className="shadow-card border-border/80 p-6 sm:p-8 rounded-3xl space-y-6 hover:border-primary/40 transition-all">
                {/* Student Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-border/60">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-primary text-white font-mono text-base font-extrabold shadow-sm shrink-0">
                      #{rank}
                    </div>

                    <img
                      src={student.avatar}
                      alt={student.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-border shrink-0"
                    />

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-foreground">{student.name}</h3>
                        <VerificationBadge type="ai_verified" size="sm" />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {student.department} • {student.college}
                      </p>
                      <div className="flex items-center gap-2 text-[11px] text-muted-foreground pt-0.5">
                        <span className="text-primary font-medium">{student.clusterLabel}</span>
                        <span>•</span>
                        <span>★ {student.rating} rating</span>
                        <span>•</span>
                        <span>{student.projectsCompleted} completed projects</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center sm:text-right shrink-0 bg-primary/5 p-3 rounded-2xl border border-primary/20 min-w-[130px]">
                    <span className="text-3xl font-extrabold font-mono text-primary block">
                      {finalScore}%
                    </span>
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">
                      Match Score
                    </span>
                  </div>
                </div>

                {/* Score Breakdown Bars */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-muted/40 border border-border/60 space-y-1">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">Skill Match</span>
                    <div className="flex items-center justify-between font-mono font-bold text-foreground">
                      <span>{explanation.matchedSkills.length} Matched</span>
                      <span className="text-emerald-600">{explanation.skillMatchScore}%</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-muted/40 border border-border/60 space-y-1">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">Cluster Alignment</span>
                    <div className="flex items-center justify-between font-mono font-bold text-foreground">
                      <span>{explanation.clusterLabel}</span>
                      <span className="text-primary">{explanation.clusterRelevanceScore}%</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-muted/40 border border-border/60 space-y-1">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">AI Competency</span>
                    <div className="flex items-center justify-between font-mono font-bold text-foreground">
                      <span>Verified Test</span>
                      <span className="text-emerald-600">{explanation.competencyScore}%</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-muted/40 border border-border/60 space-y-1">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">Quantum Fidelity</span>
                    <div className="flex items-center justify-between font-mono font-bold text-foreground">
                      <span>ZZ Overlap</span>
                      <span className="text-purple-600 font-mono">{explanation.projectSimilarityScore}%</span>
                    </div>
                  </div>
                </div>

                {/* Explainability Callout: WHY THIS STUDENT? */}
                <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 space-y-2 text-xs">
                  <span className="font-bold text-primary flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                    <BrainCircuit className="w-4 h-4" /> Why This Student? (Explainable Rationale)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-muted-foreground pt-1">
                    {explanation.reasons.map((r, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-[11px] leading-relaxed">{r}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verified Skills badges list */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider block">
                    Verified Competencies:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {student.skills.map((sk, sIdx) => (
                      <span
                        key={sIdx}
                        className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${
                          sk.badge === "ai_verified"
                            ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                            : "bg-muted text-muted-foreground border-border"
                        }`}
                      >
                        {sk.name} ({sk.score}%) {sk.badge === "ai_verified" && "✓"}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-border/60">
                  <Button asChild variant="outline" size="sm" className="rounded-xl text-xs">
                    <Link to={`/client/students/${student.id}`}>
                      View Full Verified Profile
                    </Link>
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      className={`rounded-xl text-xs gap-1.5 ${
                        isInvited
                          ? "bg-muted text-muted-foreground cursor-default"
                          : "bg-emerald-600 hover:bg-emerald-700 text-white"
                      }`}
                      onClick={() => !isInvited && handleInvite(student.id, student.name)}
                    >
                      {isInvited ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Invitation Sent
                        </>
                      ) : (
                        <>
                          <Mail className="w-3.5 h-3.5" /> Direct Invite Student
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ClientProjectRecommendations;
