import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { VerificationBadge } from "@/components/VerificationBadge";
import { generateGenAIProfile } from "@/services/geminiService";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Atom,
  TrendingUp,
  BrainCircuit,
  ArrowRight,
  UserCheck,
  FileText,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner";

const StudentScreeningResult: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentStudent, updateStudentProfile } = usePlatform();

  // Retrieve state or use current student values
  const stateData = location.state?.evalResult;
  const overallScore = stateData?.overallScore ?? currentStudent.overallCompetency ?? 87;
  const technicalScore = stateData?.technicalScore ?? currentStudent.technicalScore ?? 91;
  const problemSolvingScore = stateData?.problemSolvingScore ?? currentStudent.problemSolvingScore ?? 84;
  const domainKnowledgeScore = stateData?.domainKnowledgeScore ?? currentStudent.domainKnowledgeScore ?? 89;
  const communicationScore = stateData?.communicationScore ?? currentStudent.communicationScore ?? 83;
  const isVerified = overallScore >= 70;

  const [generatingProfile, setGeneratingProfile] = useState(false);

  const handleGenerateProfile = async () => {
    setGeneratingProfile(true);
    toast.info("Synthesizing GenAI professional profile summary...");

    try {
      const summary = await generateGenAIProfile({
        name: currentStudent.name,
        college: currentStudent.college,
        department: currentStudent.department,
        domain: currentStudent.domains[0] || "AI / Machine Learning",
        verifiedSkills: currentStudent.skills.filter(s => s.badge === "ai_verified").map(s => s.name),
        selfDeclaredSkills: currentStudent.skills.filter(s => s.badge === "self_declared").map(s => s.name),
        screeningScore: overallScore
      });

      updateStudentProfile({ aiSummary: summary });
      toast.success("GenAI Profile Generated Successfully!");
      navigate("/student/profile");
    } catch (err) {
      toast.error("Failed to generate summary");
      setGeneratingProfile(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Result Banner */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" /> AI Competency Assessment Result
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-foreground">
            Competency Verification Complete
          </h1>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            Your technical submission has been evaluated by the GenAI grading engine. Verified badges and Quantum Kernel embeddings have been updated.
          </p>
        </div>

        {/* Big Scorecard */}
        <Card className="shadow-elevated border-border/80 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs uppercase font-bold tracking-widest text-emerald-200">
                AI SCREENING RESULT
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display">
                {isVerified ? "✓ VERIFIED COMPETENCY STATUS" : "ASSESSMENT COMPLETED"}
              </h2>
              <p className="text-xs text-emerald-100 max-w-md">
                {isVerified
                  ? "Congratulations! You have satisfied all technical competency criteria and earned tier-1 freelancing trust badges."
                  : "Score below 70% threshold. You can retake the assessment after further practice."}
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-6 text-center shrink-0 min-w-[140px]">
              <span className="text-xs text-emerald-200 uppercase font-bold block mb-1">Overall Score</span>
              <span className="text-4xl sm:text-5xl font-extrabold font-mono text-white">
                {overallScore}%
              </span>
              <span className="text-[10px] text-emerald-200 block mt-1">Tier 1 Top 10%</span>
            </div>
          </div>

          <CardContent className="p-6 sm:p-8 space-y-8">
            {/* 4 Pillar Breakdown */}
            <div>
              <h3 className="font-bold text-sm text-foreground uppercase tracking-wider mb-4">
                Core Competency Pillars
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-muted-foreground">Technical</span>
                    <span className="font-bold text-emerald-600 font-mono">{technicalScore}%</span>
                  </div>
                  <Progress value={technicalScore} className="h-1.5 bg-muted" />
                  <p className="text-[10px] text-muted-foreground">Vector arithmetic & code syntax</p>
                </div>

                <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-muted-foreground">Problem Solving</span>
                    <span className="font-bold text-emerald-600 font-mono">{problemSolvingScore}%</span>
                  </div>
                  <Progress value={problemSolvingScore} className="h-1.5 bg-muted" />
                  <p className="text-[10px] text-muted-foreground">Edge cases & autograd gradient</p>
                </div>

                <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-muted-foreground">Domain Knowledge</span>
                    <span className="font-bold text-emerald-600 font-mono">{domainKnowledgeScore}%</span>
                  </div>
                  <Progress value={domainKnowledgeScore} className="h-1.5 bg-muted" />
                  <p className="text-[10px] text-muted-foreground">Loss functions & class imbalance</p>
                </div>

                <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-muted-foreground">Communication</span>
                    <span className="font-bold text-emerald-600 font-mono">{communicationScore}%</span>
                  </div>
                  <Progress value={communicationScore} className="h-1.5 bg-muted" />
                  <p className="text-[10px] text-muted-foreground">Architectural reasoning</p>
                </div>
              </div>
            </div>

            {/* Verified Skills Table */}
            <div>
              <h3 className="font-bold text-sm text-foreground uppercase tracking-wider mb-4">
                Verified Skills & Evidence
              </h3>
              <div className="space-y-3">
                {currentStudent.skills
                  .filter(s => s.badge === "ai_verified" || s.badge === "project_evidence")
                  .map((skill, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-muted/30 border border-border/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-foreground">{skill.name}</span>
                          <VerificationBadge type={skill.badge} size="sm" />
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {skill.evidence || "Demonstrated high test accuracy on AI technical screening."}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                          {skill.score}%
                        </span>
                        <span className="text-[10px] text-muted-foreground block">Verified Score</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* GenAI Profile Synthesis Action */}
            <div className="p-6 rounded-3xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="font-bold text-base text-foreground flex items-center justify-center sm:justify-start gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  Generate AI-Structured Student Profile
                </h4>
                <p className="text-xs text-muted-foreground max-w-lg">
                  Use GenAI to combine this test evaluation with your resume and verified skills to produce an executive portfolio summary.
                </p>
              </div>

              <Button
                className="rounded-xl bg-primary text-white hover:bg-primary/90 text-xs px-6 shrink-0"
                onClick={handleGenerateProfile}
                disabled={generatingProfile}
              >
                {generatingProfile ? "Generating..." : "Generate AI Profile"} <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentScreeningResult;
