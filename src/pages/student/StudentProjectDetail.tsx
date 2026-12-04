import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { matchStudentToProject } from "@/services/quantumEngine";
import { VerificationBadge } from "@/components/VerificationBadge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Briefcase,
  Sparkles,
  ShieldCheck,
  Atom,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Send,
  UserCheck
} from "lucide-react";
import { toast } from "sonner";

const StudentProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentStudent, projects, applications, applyForProject } = usePlatform();

  const project = projects.find(p => p.id === id) || projects[0];
  const matchResult = matchStudentToProject(currentStudent, project);

  const existingApp = applications.find(
    a => a.projectId === project.id && a.studentId === currentStudent.id
  );

  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverMessage, setCoverMessage] = useState(
    `Hello! I am a ${currentStudent.department} student at ${currentStudent.college} with an AI-verified score of ${currentStudent.overallCompetency}%. I have strong experience delivering ${project.domain} solutions and would love to build this for ${project.clientCompany}.`
  );

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    applyForProject(project.id, coverMessage);
    setShowApplyModal(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Back link */}
        <Button variant="ghost" size="sm" className="rounded-xl text-xs gap-1" asChild>
          <Link to="/student/projects">
            <ArrowLeft className="w-4 h-4" /> Back to All Projects
          </Link>
        </Button>

        {/* Project Header Card */}
        <Card className="shadow-card border-border/80 p-6 sm:p-8 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-foreground">
                  {project.domain}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
                  {project.budget}
                </span>
                <span className="text-xs text-muted-foreground">
                  {project.complexity} Complexity
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-foreground">
                {project.title}
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Posted by {project.clientCompany} • Timeline: {project.timelineWeeks} weeks (Deadline: {project.deadline})
              </p>
            </div>

            <div className="text-center sm:text-right shrink-0 bg-primary/5 p-4 rounded-2xl border border-primary/20">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-primary block">
                {matchResult.finalScore}%
              </span>
              <span className="text-[10px] uppercase font-bold text-muted-foreground">
                Quantum Match Score
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-foreground uppercase tracking-wider">
              Project Description & Requirements
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Requirements & Constraints */}
          {project.requirements && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2 text-xs">
                <h4 className="font-bold text-foreground">Constraints & Standards:</h4>
                <ul className="text-muted-foreground space-y-1">
                  {project.requirements.constraints?.map((c, idx) => (
                    <li key={idx}>• {c}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-2 text-xs">
                <h4 className="font-bold text-foreground">Expected Deliverables:</h4>
                <ul className="text-muted-foreground space-y-1">
                  {project.requirements.expectedDeliverables?.map((d, idx) => (
                    <li key={idx}>• {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Required Skills & Verification Status */}
          <div className="space-y-3 pt-2">
            <h3 className="font-bold text-sm text-foreground uppercase tracking-wider">
              Required Skills Match
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.skills.map((sk, idx) => {
                const userSkill = currentStudent.skills.find(
                  s => s.name.toLowerCase() === sk.toLowerCase()
                );
                return (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-background border border-border/80 flex items-center justify-between text-xs"
                  >
                    <span className="font-medium text-foreground">{sk}</span>
                    {userSkill ? (
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-600 font-bold">{userSkill.score}%</span>
                        <VerificationBadge type={userSkill.badge} size="sm" showLabel={false} />
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-[11px]">Not Verified</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommendation Reasons */}
          <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 space-y-2 text-xs">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Why the Quantum Engine Matched You:
            </span>
            <ul className="text-muted-foreground space-y-1">
              {matchResult.explanation.reasons.map((r, idx) => (
                <li key={idx}>• {r}</li>
              ))}
            </ul>
          </div>

          {/* Apply CTA Bar */}
          <div className="flex items-center justify-between pt-6 border-t border-border/60">
            <span className="text-xs text-muted-foreground">
              {project.applicantsCount} student applicants
            </span>

            {existingApp ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-600 border border-amber-500/20">
                  Application Submitted ({existingApp.status})
                </span>
                <Button variant="outline" size="sm" className="rounded-xl text-xs" asChild>
                  <Link to="/student/applications">View Applications</Link>
                </Button>
              </div>
            ) : (
              <Button
                className="rounded-xl bg-primary text-white hover:bg-primary/90 text-xs px-8"
                onClick={() => setShowApplyModal(true)}
              >
                Apply for Project <Send className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            )}
          </div>
        </Card>

        {/* Apply Modal */}
        {showApplyModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="max-w-lg w-full bg-card border-border shadow-elevated p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border/60">
                <CardTitle className="text-base font-bold">Apply for Project</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowApplyModal(false)}>✕</Button>
              </div>

              <div className="p-3 rounded-xl bg-muted/40 text-xs space-y-1">
                <span className="font-bold text-foreground">{project.title}</span>
                <p className="text-muted-foreground">{project.clientCompany} • Budget: {project.budget}</p>
              </div>

              <form onSubmit={handleApply} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Cover Message to Client *</label>
                  <Textarea
                    rows={4}
                    value={coverMessage}
                    onChange={e => setCoverMessage(e.target.value)}
                    required
                  />
                  <p className="text-[10px] text-muted-foreground">
                    Your AI verification score ({currentStudent.overallCompetency}%) and verified skill badges are automatically attached.
                  </p>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <Button variant="outline" size="sm" type="button" onClick={() => setShowApplyModal(false)}>
                    Cancel
                  </Button>
                  <Button size="sm" className="bg-primary text-white" type="submit">
                    Submit Verified Application
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentProjectDetail;
