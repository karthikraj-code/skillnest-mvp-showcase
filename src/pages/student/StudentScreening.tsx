import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  FileCheck2,
  Sparkles,
  ShieldCheck,
  BrainCircuit,
  Clock,
  Code2,
  ArrowRight,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

const DOMAINS = [
  {
    id: "ai_ml",
    title: "AI / Machine Learning",
    description: "Evaluates Python arrays, loss functions, regularization, PyTorch/TensorFlow backpropagation & evaluation metrics.",
    skills: ["Python", "Machine Learning", "PyTorch", "TensorFlow", "Scikit-Learn"],
    difficulty: "Advanced",
    duration: "15 mins",
    questionCount: 4
  },
  {
    id: "full_stack",
    title: "Full Stack Development",
    description: "Evaluates React 18 concurrency, Node.js event loop, asynchronous concurrency, PostgreSQL transaction safety & REST architectures.",
    skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Next.js"],
    difficulty: "Intermediate",
    duration: "15 mins",
    questionCount: 3
  },
  {
    id: "ui_ux",
    title: "UI/UX & Frontend",
    description: "Evaluates WCAG accessibility standards, Figma design token systems, responsive layout shifts & design principles.",
    skills: ["Figma", "UI Design", "Tailwind CSS", "User Research"],
    difficulty: "Intermediate",
    duration: "10 mins",
    questionCount: 2
  },
  {
    id: "data_science",
    title: "Data Science & Analytics",
    description: "Evaluates SQL window functions, recursive CTEs, Pandas data manipulation, and statistical distribution modeling.",
    skills: ["SQL", "Pandas", "Python", "Data Visualization"],
    difficulty: "Intermediate",
    duration: "15 mins",
    questionCount: 4
  },
  {
    id: "cloud_devops",
    title: "Cloud & DevOps",
    description: "Evaluates Docker multi-stage builds, Kubernetes pod lifecycle, AWS IAM security, and CI/CD pipelines.",
    skills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Linux"],
    difficulty: "Advanced",
    duration: "15 mins",
    questionCount: 4
  }
];

const StudentScreening: React.FC = () => {
  const { currentStudent } = usePlatform();
  const navigate = useNavigate();
  const [selectedDomain, setSelectedDomain] = useState("AI / Machine Learning");

  const handleStart = () => {
    navigate(`/student/screening/start?domain=${encodeURIComponent(selectedDomain)}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Automated Competency Verification
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            AI Technical Screening Assessment
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Take a domain-tailored technical assessment evaluated by GenAI. Scoring 70%+ awards the <strong className="text-emerald-600">✓ AI Verified</strong> badge and unlocks top client recommendations.
          </p>
        </div>

        {/* Screening Instructions Box */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-card border border-border shadow-card flex items-start gap-3 text-xs">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500 shrink-0">
              <BrainCircuit className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-foreground">Multi-Modal Evaluation</h4>
              <p className="text-muted-foreground mt-0.5">MCQs, code debugging analysis, and architectural scenario questions.</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-card border border-border shadow-card flex items-start gap-3 text-xs">
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-500 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-foreground">Verifiable Evidence</h4>
              <p className="text-muted-foreground mt-0.5">Your answer rationale is converted to proof badges attached to your skill vector.</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-card border border-border shadow-card flex items-start gap-3 text-xs">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-foreground">Timed Session</h4>
              <p className="text-muted-foreground mt-0.5">Approximately 10-15 minutes. Results & GenAI profile generated instantly.</p>
            </div>
          </div>
        </div>

        {/* Select Domain Cards */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-foreground">Select Your Assessment Domain</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DOMAINS.map(d => {
              const isSelected = selectedDomain === d.title;
              return (
                <div
                  key={d.id}
                  onClick={() => setSelectedDomain(d.title)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "bg-primary/5 border-primary shadow-glow text-foreground ring-2 ring-primary/30"
                      : "bg-card border-border/80 text-muted-foreground hover:border-primary/40 hover:bg-muted/40"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display font-bold text-base text-foreground flex items-center gap-2">
                        {d.title}
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-primary" />}
                      </h3>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground">
                        {d.difficulty}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {d.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-border/40 flex items-center justify-between text-xs">
                    <div className="flex flex-wrap gap-1">
                      {d.skills.slice(0, 3).map((sk, idx) => (
                        <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-background border border-border">
                          {sk}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-muted-foreground">{d.duration}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Launch Button */}
        <div className="text-center pt-4">
          <Button
            size="lg"
            className="rounded-xl px-10 bg-primary text-white hover:bg-primary/90 shadow-glow font-medium text-base gap-2"
            onClick={handleStart}
          >
            Start AI Screening in {selectedDomain} <ArrowRight className="w-5 h-5" />
          </Button>
          <p className="text-xs text-muted-foreground mt-2">
            Logged in as {currentStudent.name} ({currentStudent.college})
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentScreening;
