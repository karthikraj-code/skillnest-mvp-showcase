import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { generateScreeningQuestions, evaluateScreeningSubmission } from "@/services/geminiService";
import { ScreeningQuestion } from "@/types/platform";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Clock,
  Code2,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Loader2
} from "lucide-react";
import { toast } from "sonner";

const StudentScreeningStart: React.FC = () => {
  const [searchParams] = useSearchParams();
  const domain = searchParams.get("domain") || "AI / Machine Learning";
  const navigate = useNavigate();
  const { submitStudentScreening } = usePlatform();

  const [questions, setQuestions] = useState<ScreeningQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 mins
  const [evaluating, setEvaluating] = useState(false);

  // Fetch Questions
  useEffect(() => {
    let mounted = true;
    const fetchQ = async () => {
      setLoading(true);
      const res = await generateScreeningQuestions(domain);
      if (mounted) {
        setQuestions(res);
        setLoading(false);
      }
    };
    fetchQ();
    return () => {
      mounted = false;
    };
  }, [domain]);

  // Timer Countdown
  useEffect(() => {
    if (loading || evaluating || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [loading, evaluating, timeLeft]);

  const handleSelectOption = (optIdx: number) => {
    const q = questions[currentIndex];
    if (!q) return;
    setAnswers(prev => ({ ...prev, [q.id]: optIdx }));
  };

  const handleSubmitTest = async () => {
    setEvaluating(true);
    toast.info("Evaluating your responses with GenAI competency engine...");

    try {
      const evalResult = await evaluateScreeningSubmission(answers, questions, domain);
      
      // Store in Platform Context
      submitStudentScreening({
        domain,
        overallScore: evalResult.overallScore,
        technicalScore: evalResult.technicalScore,
        problemSolvingScore: evalResult.problemSolvingScore,
        domainKnowledgeScore: evalResult.domainKnowledgeScore,
        communicationScore: evalResult.communicationScore,
        verifiedSkills: evalResult.verifiedSkills,
        feedback: evalResult.feedback
      });

      // Navigate to results
      navigate("/student/screening/result", {
        state: { evalResult, domain }
      });
    } catch (err) {
      toast.error("Evaluation error. Please retry.");
      setEvaluating(false);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground space-y-4">
        <div className="flex items-center gap-3">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
          <h2 className="text-xl font-bold font-display">Generating AI Screening Assessment...</h2>
        </div>
        <p className="text-xs text-muted-foreground">
          Tailoring technical problems, code analysis snippets, and scenario challenges for {domain}.
        </p>
      </div>
    );
  }

  if (evaluating) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground space-y-6 max-w-md mx-auto text-center px-4">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto text-primary">
          <Sparkles className="w-8 h-8 animate-pulse" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold font-display">GenAI Competency Evaluation in Progress</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Grading code analysis syntax, evaluating mathematical problem solving, and generating verifiable competency badges...
          </p>
        </div>
        <div className="w-full space-y-1">
          <div className="h-2 rounded-full bg-primary/20 overflow-hidden">
            <div className="h-full bg-primary animate-pulse w-3/4 rounded-full" />
          </div>
          <span className="text-[10px] text-muted-foreground">Computing Quantum Hilbert Projections...</span>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);
  const isLast = currentIndex === questions.length - 1;

  return (
    <div className="min-h-screen bg-background text-foreground py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Top Assessment Status Bar */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-card border border-border shadow-card">
          <div className="space-y-0.5">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">
              Domain Assessment:
            </span>
            <h3 className="text-sm font-bold text-foreground">{domain}</h3>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 font-mono text-sm font-bold px-3 py-1.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
              <Clock className="w-4 h-4 text-primary" />
              {formatTime(timeLeft)}
            </div>

            <Button
              size="sm"
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs"
              onClick={handleSubmitTest}
            >
              Submit Test Now
            </Button>
          </div>
        </div>

        {/* Progress Bar & Question Step */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span>Question {currentIndex + 1} of {questions.length}</span>
            <span>{Object.keys(answers).length} of {questions.length} Answered</span>
          </div>
          <Progress value={progressPercent} className="h-2 bg-muted" />
        </div>

        {/* Active Question Card */}
        {currentQ && (
          <Card className="shadow-card border-border/80 p-6 sm:p-8 rounded-3xl space-y-6">
            <div className="flex items-center justify-between border-b border-border/50 pb-4">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                Skill Tested: {currentQ.skillEvaluated}
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                Type: {currentQ.type.replace('_', ' ').toUpperCase()}
              </span>
            </div>

            <div className="space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-foreground leading-relaxed">
                {currentQ.question}
              </h2>

              {/* Code Snippet if applicable */}
              {currentQ.codeSnippet && (
                <div className="p-4 rounded-2xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto border border-slate-800 shadow-inner">
                  <div className="flex items-center justify-between text-[10px] text-slate-500 mb-2 pb-1 border-b border-slate-800">
                    <span>CODE ANALYSIS SNIPPET</span>
                    <Code2 className="w-3.5 h-3.5" />
                  </div>
                  <pre>{currentQ.codeSnippet}</pre>
                </div>
              )}

              {/* Options */}
              {currentQ.options && (
                <div className="space-y-3 pt-2">
                  {currentQ.options.map((option, optIdx) => {
                    const isSelected = answers[currentQ.id] === optIdx;
                    return (
                      <div
                        key={optIdx}
                        onClick={() => handleSelectOption(optIdx)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 text-xs sm:text-sm ${
                          isSelected
                            ? "bg-primary/10 border-primary text-foreground shadow-sm ring-1 ring-primary"
                            : "bg-muted/40 border-border/80 text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border text-xs font-mono font-bold ${
                            isSelected
                              ? "bg-primary text-white border-primary"
                              : "border-muted-foreground/40 text-muted-foreground"
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}
                        </div>
                        <span className="leading-relaxed">{option}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bottom Nav Controls */}
            <div className="flex items-center justify-between pt-6 border-t border-border/60">
              <Button
                variant="outline"
                className="rounded-xl text-xs gap-1.5"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex(prev => prev - 1)}
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </Button>

              {isLast ? (
                <Button
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs gap-1.5 px-6"
                  onClick={handleSubmitTest}
                >
                  <Sparkles className="w-4 h-4" /> Finish & Submit for AI Verification
                </Button>
              ) : (
                <Button
                  className="rounded-xl bg-primary text-white hover:bg-primary/90 text-xs gap-1.5"
                  onClick={() => setCurrentIndex(prev => prev + 1)}
                >
                  Next Question <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default StudentScreeningStart;
