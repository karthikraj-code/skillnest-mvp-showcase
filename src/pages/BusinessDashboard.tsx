import Navbar from "@/components/Navbar";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { demoBusinessProfile, demoProjects, matchedStudents as defaultMatched, type Project } from "@/data/demoData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { toast } from "@/hooks/use-toast";
import {
  Plus, Star, Users, CheckCircle2, Clock, IndianRupee,
  Eye, ThumbsUp, Send, X,
} from "lucide-react";
import { useState } from "react";

const BusinessDashboard = () => {
  const { isLoggedIn, role } = useAuth();
  const [showPostForm, setShowPostForm] = useState(false);
  const [showMatchesFor, setShowMatchesFor] = useState<string | null>(null);
  const [ratingFor, setRatingFor] = useState<string | null>(null);
  const [selectedRating, setSelectedRating] = useState(0);

  const [projects, setProjects] = useLocalStorage<Project[]>("skillnest_projects", demoProjects);
  const [approvedStudents, setApprovedStudents] = useLocalStorage<Record<string, string>>("skillnest_approved", {});

  // Form state
  const [formTitle, setFormTitle] = useState("");
  const [formSkills, setFormSkills] = useState("");
  const [formBudget, setFormBudget] = useState("");
  const [formTimeline, setFormTimeline] = useState("");
  const [formDesc, setFormDesc] = useState("");

  if (!isLoggedIn || role !== "business") return <Navigate to="/login" />;

  const profile = demoBusinessProfile;
  const myProjects = projects.filter((p) => p.postedBy === profile.company || p.postedBy === "StartupX Technologies");

  const handlePostProject = () => {
    if (!formTitle.trim() || !formBudget.trim()) {
      toast({ title: "Missing fields", description: "Please fill in at least Title and Budget.", variant: "destructive" });
      return;
    }
    const newProject: Project = {
      id: Date.now().toString(),
      title: formTitle,
      description: formDesc || "No description provided.",
      skills: formSkills.split(",").map((s) => s.trim()).filter(Boolean),
      budget: `₹${Number(formBudget).toLocaleString()}`,
      timeline: formTimeline || "TBD",
      difficulty: "Beginner",
      status: "Open",
      postedBy: profile.company,
      applicants: 0,
    };
    setProjects([newProject, ...projects]);
    setFormTitle(""); setFormSkills(""); setFormBudget(""); setFormTimeline(""); setFormDesc("");
    setShowPostForm(false);
    toast({ title: "Project Posted! 🚀", description: `"${newProject.title}" is now live and visible to students.` });
  };

  const handleApproveStudent = (projectId: string, studentName: string) => {
    setApprovedStudents({ ...approvedStudents, [projectId]: studentName });
    setProjects(projects.map((p) =>
      p.id === projectId ? { ...p, status: "In Progress" as const, assignedTo: studentName } : p
    ));
    setShowMatchesFor(null);
    toast({ title: "Student Approved! ✅", description: `${studentName} has been assigned to the project.` });
  };

  const handleReleasePayment = (projectId: string) => {
    setProjects(projects.map((p) =>
      p.id === projectId ? { ...p, status: "Completed" as const } : p
    ));
    toast({ title: "Payment Released! 💰", description: "The student has been paid for their work." });
  };

  const handleRate = (projectId: string) => {
    if (selectedRating === 0) {
      toast({ title: "Select a rating", description: "Please click on stars to rate.", variant: "destructive" });
      return;
    }
    setRatingFor(null);
    setSelectedRating(0);
    toast({ title: `Rated ${selectedRating}/5 ⭐`, description: "Thank you for your feedback!" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">Business Dashboard</h1>
          <Button variant="hero" onClick={() => setShowPostForm(!showPostForm)}>
            <Plus className="mr-1 h-4 w-4" /> Post a Project
          </Button>
        </div>

        {/* Profile Card */}
        <Card className="mb-6 shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full gradient-secondary text-secondary-foreground font-display font-bold text-xl">
                {profile.avatar}
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground">{profile.name}</h2>
                <p className="text-sm text-muted-foreground">{profile.company}</p>
              </div>
              <div className="ml-auto flex gap-6 text-center">
                <div>
                  <p className="font-display text-2xl font-bold text-foreground">{myProjects.length}</p>
                  <p className="text-xs text-muted-foreground">Projects</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1">
                    <Star className="h-4 w-4 text-warning" />
                    <span className="font-display text-2xl font-bold text-foreground">{profile.rating}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Rating</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Post Project Form */}
        {showPostForm && (
          <Card className="mb-6 shadow-elevated border-primary/20">
            <CardHeader>
              <CardTitle className="font-display text-lg">Post a New Project</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Project Title *</label>
                  <Input placeholder="e.g. Build a Landing Page" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Skills Required</label>
                  <Input placeholder="e.g. React, Figma (comma separated)" value={formSkills} onChange={(e) => setFormSkills(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Budget (₹) *</label>
                  <Input placeholder="e.g. 5000" type="number" value={formBudget} onChange={(e) => setFormBudget(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Timeline</label>
                  <Input placeholder="e.g. 5 days" value={formTimeline} onChange={(e) => setFormTimeline(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Description</label>
                <Textarea placeholder="Describe the project in detail..." rows={3} value={formDesc} onChange={(e) => setFormDesc(e.target.value)} />
              </div>
              <div className="flex gap-3">
                <Button variant="hero" onClick={handlePostProject}>
                  <Send className="mr-1 h-4 w-4" /> Post Project
                </Button>
                <Button variant="outline" onClick={() => setShowPostForm(false)}>Cancel</Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Projects */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-lg font-semibold text-foreground">Your Projects</h3>
            {myProjects.length === 0 && (
              <p className="text-sm text-muted-foreground py-4 text-center">No projects yet. Post your first project!</p>
            )}
            {myProjects.map((p) => (
              <Card key={p.id} className={`shadow-card border-l-4 ${
                p.status === "Open" ? "border-l-primary" :
                p.status === "In Progress" ? "border-l-warning" :
                p.status === "Review" ? "border-l-info" :
                "border-l-success"
              }`}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-display font-semibold text-foreground">{p.title}</h4>
                      <p className="text-sm text-muted-foreground mt-0.5">{p.description}</p>
                    </div>
                    <Badge variant={
                      p.status === "Open" ? "default" :
                      p.status === "In Progress" ? "outline" :
                      "secondary"
                    } className={
                      p.status === "Completed" ? "bg-success text-success-foreground border-0" :
                      p.status === "Review" ? "bg-info text-info-foreground border-0" : ""
                    }>
                      {p.status}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {p.skills.map((s) => (
                      <Badge key={s} variant="secondary" className="text-xs bg-accent text-accent-foreground">{s}</Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1"><IndianRupee className="h-3.5 w-3.5" />{p.budget}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{p.timeline}</span>
                      <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{p.applicants} applicants</span>
                    </div>
                    <div className="flex gap-2">
                      {p.status === "Open" && (
                        <Button size="sm" variant="outline" onClick={() => setShowMatchesFor(showMatchesFor === p.id ? null : p.id)}>
                          <Eye className="mr-1 h-3.5 w-3.5" /> View Matches
                        </Button>
                      )}
                      {(p.status === "In Progress" || p.status === "Review") && (
                        <Button size="sm" variant="success" onClick={() => handleReleasePayment(p.id)}>
                          <CheckCircle2 className="mr-1 h-3.5 w-3.5" /> Release Payment
                        </Button>
                      )}
                      {p.status === "Completed" && (
                        <Button size="sm" variant="outline" onClick={() => { setRatingFor(ratingFor === p.id ? null : p.id); setSelectedRating(0); }}>
                          <Star className="mr-1 h-3.5 w-3.5" /> Rate
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Inline matches panel */}
                  {showMatchesFor === p.id && (
                    <div className="mt-4 rounded-lg border border-border bg-muted/50 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h5 className="font-display text-sm font-semibold text-foreground">Matched Students</h5>
                        <button onClick={() => setShowMatchesFor(null)}><X className="h-4 w-4 text-muted-foreground" /></button>
                      </div>
                      {defaultMatched.map((s) => (
                        <div key={s.name} className="flex items-center justify-between rounded-lg bg-card p-3 shadow-sm">
                          <div>
                            <p className="text-sm font-medium text-foreground">{s.name}</p>
                            <p className="text-xs text-muted-foreground">{s.college} · ⭐ {s.rating}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="gradient-primary border-0 text-primary-foreground text-xs">{s.match}%</Badge>
                            <Button size="sm" variant="hero" onClick={() => handleApproveStudent(p.id, s.name)}>
                              <ThumbsUp className="mr-1 h-3 w-3" /> Approve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Inline rating panel */}
                  {ratingFor === p.id && (
                    <div className="mt-4 rounded-lg border border-border bg-muted/50 p-4">
                      <h5 className="font-display text-sm font-semibold text-foreground mb-2">Rate this student</h5>
                      <div className="flex items-center gap-1 mb-3">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button key={s} onClick={() => setSelectedRating(s)}>
                            <Star className={`h-6 w-6 cursor-pointer transition-colors ${s <= selectedRating ? "text-warning fill-warning" : "text-muted"}`} />
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="hero" onClick={() => handleRate(p.id)}>Submit Rating</Button>
                        <Button size="sm" variant="outline" onClick={() => setRatingFor(null)}>Cancel</Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Matched Students sidebar */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" /> Top Students
            </h3>
            {defaultMatched.map((s) => (
              <Card key={s.name} className="shadow-card">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-display font-semibold text-foreground text-sm">{s.name}</h4>
                      <p className="text-xs text-muted-foreground">{s.college}</p>
                    </div>
                    <Badge className="gradient-primary border-0 text-primary-foreground">{s.match}% match</Badge>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {s.skills.map((sk) => (
                      <Badge key={sk} variant="secondary" className="text-xs bg-accent text-accent-foreground">{sk}</Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-warning fill-warning" />
                    <span className="text-sm font-medium text-foreground">{s.rating}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessDashboard;
