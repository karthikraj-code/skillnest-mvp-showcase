import React, { useState } from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { VerificationBadge } from "@/components/VerificationBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  FolderGit2,
  Plus,
  Github,
  Globe,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  UploadCloud
} from "lucide-react";
import { toast } from "sonner";

interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  badge: "project_evidence" | "portfolio_verified";
  status: "Verified" | "Under Review";
}

const StudentPortfolio: React.FC = () => {
  const { currentStudent } = usePlatform();
  const [showAddModal, setShowAddModal] = useState(false);

  const [projects, setProjects] = useState<PortfolioProject[]>([
    {
      id: "p1",
      title: "Medical Image Segmentation with U-Net",
      description: "Automated lesion segmentation on MRI scans in PyTorch with 0.89 Dice score validation and custom loss functions.",
      technologies: ["Python", "PyTorch", "NumPy", "OpenCV"],
      githubUrl: "https://github.com/priyasharma/unet-mri",
      liveUrl: "https://huggingface.co/spaces/priya/unet-mri",
      badge: "project_evidence",
      status: "Verified"
    },
    {
      id: "p2",
      title: "FinTech Automated Portfolio Rebalancing Engine",
      description: "Real-time algorithmic risk advisory system utilizing Modern Portfolio Theory and Markowitz optimization in Python.",
      technologies: ["Python", "Pandas", "Scikit-Learn", "FastAPI"],
      githubUrl: "https://github.com/priyasharma/portfolio-opt",
      badge: "project_evidence",
      status: "Verified"
    },
    {
      id: "p3",
      title: "Microservices Deployment with Docker & Kubernetes",
      description: "Automated CI/CD pipeline deploying containerized backend services to AWS EKS with Prometheus monitoring.",
      technologies: ["Docker", "Kubernetes", "AWS", "CI/CD"],
      githubUrl: "https://github.com/priyasharma/k8s-cloud",
      badge: "portfolio_verified",
      status: "Verified"
    }
  ]);

  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    tech: "",
    githubUrl: "",
    liveUrl: ""
  });

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title || !newProject.description) {
      toast.error("Please fill title and description");
      return;
    }

    const techArray = newProject.tech.split(",").map(t => t.trim()).filter(Boolean);
    const item: PortfolioProject = {
      id: `p_${Date.now()}`,
      title: newProject.title,
      description: newProject.description,
      technologies: techArray.length > 0 ? techArray : ["Python", "React"],
      githubUrl: newProject.githubUrl || "https://github.com",
      liveUrl: newProject.liveUrl,
      badge: "portfolio_verified",
      status: "Verified"
    };

    setProjects([item, ...projects]);
    setShowAddModal(false);
    setNewProject({ title: "", description: "", tech: "", githubUrl: "", liveUrl: "" });
    toast.success("Portfolio project added and verified with evidence badge!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
              <FolderGit2 className="w-3.5 h-3.5" /> Verifiable Project Showcase
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
              Portfolio & Project Evidence
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Link your GitHub repositories and live deployments to earn verifiable evidence badges.
            </p>
          </div>

          <Button
            className="rounded-xl bg-primary text-white text-xs gap-1.5"
            onClick={() => setShowAddModal(true)}
          >
            <Plus className="w-4 h-4" /> Add New Project Evidence
          </Button>
        </div>

        {/* Modal / Form if active */}
        {showAddModal && (
          <Card className="shadow-card border-primary/40 bg-card p-6 rounded-3xl space-y-4">
            <h3 className="font-bold text-base text-foreground">Add Project Evidence</h3>
            <form onSubmit={handleAddProject} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Project Title *</label>
                  <Input
                    placeholder="e.g. Distributed Key-Value Store in Go"
                    value={newProject.title}
                    onChange={e => setNewProject({ ...newProject, title: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Technologies (Comma Separated)</label>
                  <Input
                    placeholder="e.g. Go, Raft, Docker, gRPC"
                    value={newProject.tech}
                    onChange={e => setNewProject({ ...newProject, tech: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">GitHub Repository URL</label>
                  <Input
                    placeholder="https://github.com/username/repo"
                    value={newProject.githubUrl}
                    onChange={e => setNewProject({ ...newProject, githubUrl: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Live Demo URL (Optional)</label>
                  <Input
                    placeholder="https://my-app.vercel.app"
                    value={newProject.liveUrl}
                    onChange={e => setNewProject({ ...newProject, liveUrl: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Project Description & Technical Deliverables *</label>
                <Textarea
                  rows={3}
                  placeholder="Explain the problem solved, architectural choices, and performance benchmarks..."
                  value={newProject.description}
                  onChange={e => setNewProject({ ...newProject, description: e.target.value })}
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button variant="outline" size="sm" type="button" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button size="sm" className="bg-primary text-white" type="submit">
                  Save & Verify Project
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Project List */}
        <div className="space-y-4">
          {projects.map(p => (
            <Card key={p.id} className="shadow-card border-border/80 p-6 rounded-3xl space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-border/60">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-base text-foreground">{p.title}</h3>
                  <VerificationBadge type={p.badge} size="sm" />
                </div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  ✓ {p.status}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {p.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {p.technologies.map((t, idx) => (
                    <span key={idx} className="text-xs px-2.5 py-1 rounded-lg bg-muted text-foreground font-medium">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 text-xs">
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline font-medium"
                    >
                      <Github className="w-3.5 h-3.5" /> Source Code <ExternalLink className="w-3 h-3 ml-0.5" />
                    </a>
                  )}
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-600 hover:underline font-medium"
                    >
                      <Globe className="w-3.5 h-3.5" /> Live Demo <ExternalLink className="w-3 h-3 ml-0.5" />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentPortfolio;
