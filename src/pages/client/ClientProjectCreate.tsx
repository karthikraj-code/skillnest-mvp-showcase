import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { analyzeProjectWithGenAI } from "@/services/geminiService";
import { ProjectRequirement } from "@/types/platform";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Sparkles,
  BrainCircuit,
  Atom,
  CheckCircle2,
  ArrowRight,
  Plus,
  Trash2,
  Loader2
} from "lucide-react";
import { toast } from "sonner";

const ClientProjectCreate: React.FC = () => {
  const { createProject } = usePlatform();
  const navigate = useNavigate();

  const [promptText, setPromptText] = useState(
    "Build an AI-powered e-commerce recommendation system using Python, Scikit-Learn, and FastAPI. Must handle 50,000+ catalog items with sub-80ms response times and return cosine/quantum similarity metrics."
  );
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  // Form State
  const [title, setTitle] = useState("AI-Powered E-Commerce Recommendation System");
  const [budget, setBudget] = useState("₹20,000");
  const [deadline, setDeadline] = useState(new Date(Date.now() + 21 * 86400000).toISOString().split("T")[0]);
  const [timelineWeeks, setTimelineWeeks] = useState(3);

  // Extracted Requirements State
  const [requirements, setRequirements] = useState<ProjectRequirement>({
    domain: "AI / Machine Learning",
    requiredSkills: ["Python", "Machine Learning", "Scikit-Learn", "FastAPI"],
    technologies: ["Python", "FastAPI", "Pandas", "Scikit-Learn"],
    complexity: "Advanced",
    experienceLevel: "Intermediate",
    constraints: ["Response latency < 80ms per query", "Modular architecture with automated unit tests"],
    expectedDeliverables: ["FastAPI microservice", "Trained model artifact and benchmark evaluation report"]
  });

  const handleRunAIAnalysis = async () => {
    if (!promptText.trim()) {
      toast.error("Please enter a project description for GenAI to analyze");
      return;
    }
    setAnalyzing(true);
    toast.info("Gemini GenAI is extracting required skills, technologies, and constraints...");

    try {
      const extracted = await analyzeProjectWithGenAI(promptText);
      setRequirements(extracted);
      setAnalyzed(true);
      toast.success("Project requirements extracted successfully!");
    } catch (err) {
      toast.error("Failed to analyze project description");
    } finally {
      setAnalyzing(false);
    }
  };

  const handlePublishProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) {
      toast.error("Please provide a project title");
      return;
    }

    const newProject = createProject(
      {
        title,
        description: promptText,
        budget,
        budgetNum: parseInt(budget.replace(/[^0-9]/g, '')) || 15000,
        deadline,
        timelineWeeks
      },
      requirements
    );

    toast.success("Project published! Generating Top-N student recommendations...");
    navigate(`/client/projects/${newProject.id}/recommendations`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> GenAI Project Specification
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
            Create & Analyze Project with AI
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Simply describe what you want to build. GenAI will extract technical requirements, compute the requirement vector, and match verified students.
          </p>
        </div>

        {/* STEP 1: Prompt Analysis Input */}
        <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center justify-between">
              <span>Step 1: Describe Your Project in Natural Language</span>
              <span className="text-[10px] text-muted-foreground font-normal">Plain English Prompt</span>
            </label>
            <Textarea
              rows={4}
              placeholder="e.g. Build an AI-powered e-commerce recommendation system using Python and machine learning..."
              value={promptText}
              onChange={e => setPromptText(e.target.value)}
              className="text-xs sm:text-sm"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <p className="text-[11px] text-muted-foreground">
              Clicking below runs the GenAI requirement extraction pipeline.
            </p>
            <Button
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs gap-1.5"
              onClick={handleRunAIAnalysis}
              disabled={analyzing}
            >
              {analyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Analyzing Requirements...
                </>
              ) : (
                <>
                  <BrainCircuit className="w-4 h-4" /> Analyze Project with AI
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* STEP 2: Extracted Requirements & Vector (Shown / Editable) */}
        <Card className="shadow-card border-border/80 p-6 rounded-3xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-border/60">
            <h3 className="font-bold text-base text-foreground flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Step 2: Review Extracted Requirements & Project Vector
            </h3>
            {analyzed && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
                ✓ AI Analysis Complete
              </span>
            )}
          </div>

          <form onSubmit={handlePublishProject} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Project Title *</label>
                <Input
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Extracted Domain</label>
                <select
                  className="w-full text-xs px-3 py-2 rounded-xl bg-background border border-border"
                  value={requirements.domain}
                  onChange={e => setRequirements({ ...requirements, domain: e.target.value })}
                >
                  <option value="AI / Machine Learning">AI / Machine Learning</option>
                  <option value="Full Stack Development">Full Stack Development</option>
                  <option value="UI/UX & Frontend">UI/UX & Frontend</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Cloud & DevOps">Cloud & DevOps</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Budget</label>
                <Input
                  value={budget}
                  onChange={e => setBudget(e.target.value)}
                  placeholder="₹20,000"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Estimated Deadline</label>
                <Input
                  type="date"
                  value={deadline}
                  onChange={e => setDeadline(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Timeline (Weeks)</label>
                <Input
                  type="number"
                  value={timelineWeeks}
                  onChange={e => setTimelineWeeks(Number(e.target.value))}
                />
              </div>
            </div>

            {/* Extracted Skills List */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-foreground">Extracted Required Skills:</label>
              <div className="flex flex-wrap gap-2">
                {requirements.requiredSkills.map((sk, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-medium"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Extracted Technologies */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-foreground">Extracted Technologies & Frameworks:</label>
              <div className="flex flex-wrap gap-2">
                {requirements.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 rounded-xl bg-muted text-foreground font-medium border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Constraints & Deliverables Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2 text-xs">
                <span className="font-bold text-foreground">Extracted Constraints:</span>
                <ul className="text-muted-foreground space-y-1">
                  {requirements.constraints.map((c, idx) => (
                    <li key={idx}>• {c}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2 text-xs">
                <span className="font-bold text-foreground">Expected Deliverables:</span>
                <ul className="text-muted-foreground space-y-1">
                  {requirements.expectedDeliverables.map((d, idx) => (
                    <li key={idx}>• {d}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Publish Action Button */}
            <div className="pt-4 border-t border-border/60 flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Upon publishing, the platform executes Quantum Kernel matching immediately.
              </p>
              <Button
                type="submit"
                className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-8 gap-1.5"
              >
                Publish Project & Generate Top-N Matches <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default ClientProjectCreate;
