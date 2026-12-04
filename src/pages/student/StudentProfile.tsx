import React from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { VerificationBadge } from "@/components/VerificationBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Sparkles,
  ShieldCheck,
  Atom,
  Github,
  Linkedin,
  Globe,
  Award,
  BookOpen,
  Briefcase,
  Layers,
  FileCheck2,
  ExternalLink
} from "lucide-react";

const StudentProfile: React.FC = () => {
  const { currentStudent } = usePlatform();

  const verifiedSkills = currentStudent.skills.filter(s => s.badge !== "self_declared");
  const selfDeclaredSkills = currentStudent.skills.filter(s => s.badge === "self_declared");

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Profile Card Header */}
        <Card className="shadow-card border-border/80 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary/20 via-blue-500/15 to-emerald-500/20 relative" />

          <CardContent className="px-6 sm:px-8 pb-8 pt-0 relative">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-16 mb-6">
              <div className="flex items-end gap-4">
                <img
                  src={currentStudent.avatar}
                  alt={currentStudent.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border-4 border-background shadow-elevated bg-card"
                />
                <div className="space-y-1 mb-1">
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl sm:text-3xl font-bold font-display text-foreground">
                      {currentStudent.name}
                    </h1>
                    <VerificationBadge
                      type={currentStudent.verificationStatus === "verified" ? "ai_verified" : "self_declared"}
                      size="md"
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {currentStudent.department} • {currentStudent.college}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {currentStudent.degree} ({currentStudent.year})
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="rounded-xl text-xs" asChild>
                  <Link to="/student/screening">
                    <FileCheck2 className="w-3.5 h-3.5 mr-1" /> AI Screening
                  </Link>
                </Button>
                <Button size="sm" className="rounded-xl bg-primary text-white text-xs" asChild>
                  <Link to="/student/projects">
                    <Briefcase className="w-3.5 h-3.5 mr-1" /> Discover Projects
                  </Link>
                </Button>
              </div>
            </div>

            {/* Social / Portfolio Links */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/60 text-xs">
              {currentStudent.githubUrl && (
                <a
                  href={currentStudent.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted/60 hover:bg-muted text-foreground transition-colors"
                >
                  <Github className="w-3.5 h-3.5" /> GitHub Profile
                </a>
              )}
              {currentStudent.linkedinUrl && (
                <a
                  href={currentStudent.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted/60 hover:bg-muted text-foreground transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-500" /> LinkedIn
                </a>
              )}
              {currentStudent.portfolioUrl && (
                <a
                  href={currentStudent.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted/60 hover:bg-muted text-foreground transition-colors"
                >
                  <Globe className="w-3.5 h-3.5 text-emerald-500" /> Portfolio Website
                </a>
              )}
            </div>
          </CardContent>
        </Card>

        {/* AI Generated Summary Section */}
        <Card className="shadow-card border-border/80 bg-gradient-to-br from-card via-card to-primary/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              GenAI Professional Executive Summary
            </CardTitle>
            <CardDescription className="text-xs">
              Synthesized by Gemini API from verified assessment scores & academic history
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 pt-2">
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {currentStudent.aiSummary || currentStudent.bio}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-border/60 text-xs">
              <div className="p-3 rounded-xl bg-background border border-border/70">
                <span className="text-muted-foreground block text-[10px] uppercase font-bold">Specialization</span>
                <span className="font-bold text-foreground">{currentStudent.clusterLabel}</span>
              </div>
              <div className="p-3 rounded-xl bg-background border border-border/70">
                <span className="text-muted-foreground block text-[10px] uppercase font-bold">AI Verification</span>
                <span className="font-bold text-emerald-600">{currentStudent.overallCompetency}% Competency</span>
              </div>
              <div className="p-3 rounded-xl bg-background border border-border/70">
                <span className="text-muted-foreground block text-[10px] uppercase font-bold">Completed Gigs</span>
                <span className="font-bold text-foreground">{currentStudent.projectsCompleted} Projects</span>
              </div>
              <div className="p-3 rounded-xl bg-background border border-border/70">
                <span className="text-muted-foreground block text-[10px] uppercase font-bold">Client Rating</span>
                <span className="font-bold text-amber-500">★ {currentStudent.rating} / 5.0</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Distinct Skills Comparison: Verified vs Self-Declared */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Verified Skills */}
          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-3 border-b border-border/50">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  AI-VERIFIED SKILLS ({verifiedSkills.length})
                </CardTitle>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600">
                  Backed by Proof
                </span>
              </div>
            </CardHeader>

            <CardContent className="pt-4 space-y-3">
              {verifiedSkills.map((skill, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-foreground">{skill.name}</span>
                      <VerificationBadge type={skill.badge} size="sm" />
                    </div>
                    {skill.evidence && (
                      <p className="text-[10px] text-muted-foreground line-clamp-1">{skill.evidence}</p>
                    )}
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {skill.score}%
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Self Declared Skills */}
          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-3 border-b border-border/50">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-muted-foreground">
                  <span>○ SELF-DECLARED SKILLS ({selfDeclaredSkills.length})</span>
                </CardTitle>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground">
                  Unverified Claims
                </span>
              </div>
            </CardHeader>

            <CardContent className="pt-4 space-y-3">
              {selfDeclaredSkills.map((skill, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-muted/40 border border-border/60 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-foreground">{skill.name}</span>
                    <VerificationBadge type="self_declared" size="sm" />
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-[10px] text-primary hover:bg-primary/10"
                    asChild
                  >
                    <Link to="/student/screening">Verify Now</Link>
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Portfolio Projects Section */}
        <Card className="shadow-card border-border/80">
          <CardHeader className="pb-3 border-b border-border/50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-bold">Verified Freelance Deliverables</CardTitle>
              <Button variant="outline" size="sm" className="rounded-xl text-xs" asChild>
                <Link to="/student/portfolio">Manage Portfolio</Link>
              </Button>
            </div>
          </CardHeader>

          <CardContent className="pt-4 space-y-4">
            <div className="p-4 rounded-2xl bg-muted/30 border border-border/70 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-foreground">Medical Image Segmentation with U-Net</h4>
                  <VerificationBadge type="project_evidence" size="sm" />
                </div>
                <span className="text-xs font-semibold text-emerald-600">₹30,000 • Completed</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Implemented automated lesion segmentation on MRI scans in PyTorch with 0.89 Dice score validation.
              </p>
              <div className="flex items-center gap-4 pt-1 text-[11px] text-muted-foreground">
                <span>Client: HealthAI Research Labs</span>
                <span>•</span>
                <span>Rating: ★ 5.0</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-muted/30 border border-border/70 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-foreground">Real-time Stock Market NLP Sentiment Classifier</h4>
                  <VerificationBadge type="portfolio_verified" size="sm" />
                </div>
                <span className="text-xs font-semibold text-emerald-600">₹16,000 • Completed</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Built live FinBERT sentiment parsing pipeline with FastAPI backend and Redis caching.
              </p>
              <div className="flex items-center gap-4 pt-1 text-[11px] text-muted-foreground">
                <span>Client: Fintech Ventures</span>
                <span>•</span>
                <span>Rating: ★ 4.9</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentProfile;
