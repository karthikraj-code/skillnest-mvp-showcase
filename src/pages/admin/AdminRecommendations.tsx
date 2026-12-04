import React from "react";
import { usePlatform } from "@/contexts/PlatformContext";
import { rankStudentsForProject } from "@/services/quantumEngine";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Sparkles, Atom, RotateCcw, CheckCircle2, UserCheck } from "lucide-react";
import { toast } from "sonner";

const AdminRecommendations: React.FC = () => {
  const {
    recommendationWeights,
    setRecommendationWeights,
    projects,
    students
  } = usePlatform();

  const featuredProject = projects[0];
  const ranked = rankStudentsForProject(students, featuredProject, 5, recommendationWeights);

  const handleWeightChange = (key: keyof typeof recommendationWeights, val: number) => {
    setRecommendationWeights({
      ...recommendationWeights,
      [key]: val / 100
    });
  };

  const handleResetDefaults = () => {
    setRecommendationWeights({
      skillMatch: 0.35,
      clusterRelevance: 0.20,
      competency: 0.20,
      experience: 0.15,
      projectSimilarity: 0.10
    });
    toast.success("Reset recommendation weights to canonical research defaults");
  };

  const totalSum = Math.round(
    (recommendationWeights.skillMatch +
      recommendationWeights.clusterRelevance +
      recommendationWeights.competency +
      recommendationWeights.experience +
      recommendationWeights.projectSimilarity) *
      100
  );

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-3xl bg-card border border-border/80 shadow-card">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Recommendation Hyperparameter Tuning
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
              Interactive Recommendation Weights Tuner
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Adjust multi-factor ranking parameters dynamically to observe real-time candidate rank reordering and NDCG impacts.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            className="rounded-xl text-xs gap-1.5"
            onClick={handleResetDefaults}
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset to Defaults (35/20/20/15/10)
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sliders Configuration */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-border/60">
                <CardTitle className="text-base font-bold">Ranking Factor Weights</CardTitle>
                <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-xl ${
                  totalSum === 100 ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"
                }`}>
                  Total: {totalSum}%
                </span>
              </div>

              {/* Slider 1: Skill Match */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-foreground">Skill Match Weight</span>
                  <span className="font-mono text-primary font-bold">
                    {Math.round(recommendationWeights.skillMatch * 100)}%
                  </span>
                </div>
                <Slider
                  value={[Math.round(recommendationWeights.skillMatch * 100)]}
                  min={0}
                  max={100}
                  step={5}
                  onValueChange={([val]) => handleWeightChange("skillMatch", val)}
                />
                <p className="text-[10px] text-muted-foreground">Overlap between project requirements & verified student skills.</p>
              </div>

              {/* Slider 2: Cluster Relevance */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-foreground">Cluster Relevance Weight</span>
                  <span className="font-mono text-primary font-bold">
                    {Math.round(recommendationWeights.clusterRelevance * 100)}%
                  </span>
                </div>
                <Slider
                  value={[Math.round(recommendationWeights.clusterRelevance * 100)]}
                  min={0}
                  max={100}
                  step={5}
                  onValueChange={([val]) => handleWeightChange("clusterRelevance", val)}
                />
                <p className="text-[10px] text-muted-foreground">Alignment with the 5 QML spectral specialization clusters.</p>
              </div>

              {/* Slider 3: Verified Competency */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-foreground">Verified AI Competency Weight</span>
                  <span className="font-mono text-primary font-bold">
                    {Math.round(recommendationWeights.competency * 100)}%
                  </span>
                </div>
                <Slider
                  value={[Math.round(recommendationWeights.competency * 100)]}
                  min={0}
                  max={100}
                  step={5}
                  onValueChange={([val]) => handleWeightChange("competency", val)}
                />
                <p className="text-[10px] text-muted-foreground">Objective score achieved on AI technical screening assessment.</p>
              </div>

              {/* Slider 4: Relevant Experience */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-foreground">Relevant Experience Weight</span>
                  <span className="font-mono text-primary font-bold">
                    {Math.round(recommendationWeights.experience * 100)}%
                  </span>
                </div>
                <Slider
                  value={[Math.round(recommendationWeights.experience * 100)]}
                  min={0}
                  max={100}
                  step={5}
                  onValueChange={([val]) => handleWeightChange("experience", val)}
                />
                <p className="text-[10px] text-muted-foreground">Number of completed verified freelance deliverables.</p>
              </div>

              {/* Slider 5: Project Similarity */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-foreground">Quantum Kernel State Overlap Weight</span>
                  <span className="font-mono text-primary font-bold">
                    {Math.round(recommendationWeights.projectSimilarity * 100)}%
                  </span>
                </div>
                <Slider
                  value={[Math.round(recommendationWeights.projectSimilarity * 100)]}
                  min={0}
                  max={100}
                  step={5}
                  onValueChange={([val]) => handleWeightChange("projectSimilarity", val)}
                />
                <p className="text-[10px] text-muted-foreground">Topological state fidelity overlap on 6-qubit Hilbert space.</p>
              </div>
            </Card>
          </div>

          {/* Live Dynamic Re-ranked Output */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-foreground">Live Dynamic Rank Output</h3>
                <p className="text-xs text-muted-foreground">For: <strong>{featuredProject.title}</strong></p>
              </div>
              <span className="text-xs text-emerald-600 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-xl">
                Live Recalculation Active
              </span>
            </div>

            <div className="space-y-3">
              {ranked.map(({ student, finalScore, rank, explanation }) => (
                <Card key={student.id} className="shadow-card border-border/80 p-5 rounded-3xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-base font-extrabold w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center">
                        #{rank}
                      </span>
                      <div>
                        <h4 className="font-bold text-sm text-foreground">{student.name}</h4>
                        <p className="text-xs text-muted-foreground">{student.college} • {student.clusterLabel}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-lg font-extrabold text-primary">
                        {finalScore}%
                      </span>
                      <span className="text-[10px] text-muted-foreground block">Computed Score</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[11px] text-muted-foreground bg-muted/40 p-2.5 rounded-xl">
                    <span>Skill Match: <strong className="text-foreground">{explanation.skillMatchScore}%</strong></span>
                    <span>Competency: <strong className="text-foreground">{explanation.competencyScore}%</strong></span>
                    <span>Q-Fidelity: <strong className="text-foreground">{explanation.projectSimilarityScore}%</strong></span>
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

export default AdminRecommendations;
