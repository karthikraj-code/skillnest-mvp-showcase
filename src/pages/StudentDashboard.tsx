import Navbar from "@/components/Navbar";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { demoStudentProfile, demoProjects, type Project } from "@/data/demoData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { toast } from "@/hooks/use-toast";
import {
  ShieldCheck, Star, IndianRupee, Briefcase, MessageSquare, Filter,
  Clock, CheckCircle2, Send, XCircle,
} from "lucide-react";
import { useState } from "react";

const StudentDashboard = () => {
  const { isLoggedIn, role } = useAuth();
  const [skillFilter, setSkillFilter] = useState<string | null>(null);
  const [projects, setProjects] = useLocalStorage<Project[]>("skillnest_projects", demoProjects);
  const [appliedIds, setAppliedIds] = useLocalStorage<string[]>("skillnest_applied", []);
  const [earnings] = useLocalStorage<number>("skillnest_student_earnings", demoStudentProfile.earnings);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useLocalStorage("skillnest_chat", [
    { from: "mentor", text: "Hi Priya! How's the logo project going?" },
    { from: "student", text: "Great! Almost done with the second revision." },
    { from: "mentor", text: "Awesome, remember to focus on scalability for small sizes." },
  ]);

  if (!isLoggedIn || role !== "student") return <Navigate to="/login" />;

  const profile = { ...demoStudentProfile, earnings };

  const availableProjects = projects.filter(
    (p) => p.status === "Open" && (!skillFilter || p.skills.some((s) => s.toLowerCase().includes(skillFilter.toLowerCase())))
  );
  const activeProjects = projects.filter((p) => p.status === "In Progress" && p.assignedTo === profile.name);
  const completedProjects = projects.filter((p) => p.status === "Completed" && p.assignedTo === profile.name);

  const handleApply = (projectId: string) => {
    setAppliedIds([...appliedIds, projectId]);
    setProjects(projects.map((p) =>
      p.id === projectId ? { ...p, applicants: p.applicants + 1 } : p
    ));
    toast({ title: "Application Sent! ✅", description: "You've applied to this project. The client will review your profile." });
  };

  const handleWithdraw = (projectId: string) => {
    setAppliedIds(appliedIds.filter((id) => id !== projectId));
    setProjects(projects.map((p) =>
      p.id === projectId ? { ...p, applicants: Math.max(0, p.applicants - 1) } : p
    ));
    toast({ title: "Application Withdrawn", description: "Your application has been withdrawn." });
  };

  const handleSubmitProject = (projectId: string) => {
    setProjects(projects.map((p) =>
      p.id === projectId ? { ...p, status: "Review" as const } : p
    ));
    toast({ title: "Project Submitted! 🎉", description: "Your work has been submitted for review." });
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const newMessages = [...chatMessages, { from: "student", text: chatInput }];
    setChatMessages(newMessages);
    setChatInput("");
    // Simulate mentor reply
    setTimeout(() => {
      setChatMessages((prev: typeof chatMessages) => [...prev, { from: "mentor", text: "Thanks for the update! Keep up the great work 👍" }]);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl mb-6">Student Dashboard</h1>

        {/* Profile Overview */}
        <Card className="mb-6 shadow-card">
          <CardContent className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full gradient-primary text-primary-foreground font-display font-bold text-xl">
                  {profile.avatar}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-xl font-semibold text-foreground">{profile.name}</h2>
                    {profile.verified && (
                      <Badge variant="default" className="gap-1 gradient-primary border-0">
                        <ShieldCheck className="h-3 w-3" /> Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{profile.college}</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-foreground">{completedProjects.length + profile.projectsCompleted}</p>
                  <p className="text-xs text-muted-foreground">Projects</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Star className="h-4 w-4 text-warning" />
                    <span className="font-display text-2xl font-bold text-foreground">{profile.rating}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Rating</p>
                </div>
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-foreground">₹{profile.earnings.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Earned</p>
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.skills.map((s) => (
                <Badge key={s} variant="secondary" className="bg-accent text-accent-foreground">{s}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Available Projects */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" /> Available Projects
              </h3>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <select
                  className="rounded-lg border border-input bg-background px-3 py-1.5 text-sm text-foreground"
                  value={skillFilter || ""}
                  onChange={(e) => setSkillFilter(e.target.value || null)}
                >
                  <option value="">All Skills</option>
                  {["React", "Figma", "Python", "Data Entry", "WordPress"].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            {availableProjects.length === 0 && (
              <p className="text-sm text-muted-foreground py-4 text-center">No projects match this filter.</p>
            )}
            {availableProjects.map((p) => {
              const hasApplied = appliedIds.includes(p.id);
              return (
                <Card key={p.id} className="shadow-card hover:shadow-elevated transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-display font-semibold text-foreground">{p.title}</h4>
                        <p className="text-sm text-muted-foreground mt-0.5">{p.description}</p>
                      </div>
                      <Badge variant="outline" className="shrink-0 border-success text-success">{p.difficulty}</Badge>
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
                      </div>
                      {hasApplied ? (
                        <Button size="sm" variant="outline" onClick={() => handleWithdraw(p.id)}>
                          <XCircle className="mr-1 h-3.5 w-3.5" /> Withdraw
                        </Button>
                      ) : (
                        <Button size="sm" variant="hero" onClick={() => handleApply(p.id)}>Apply</Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            {/* Active Projects */}
            {activeProjects.length > 0 && (
              <>
                <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2 mt-6">
                  <Clock className="h-5 w-5 text-warning" /> Active Projects
                </h3>
                {activeProjects.map((p) => (
                  <Card key={p.id} className="shadow-card border-l-4 border-l-warning">
                    <CardContent className="p-5">
                      <h4 className="font-display font-semibold text-foreground">{p.title}</h4>
                      <p className="text-sm text-muted-foreground">{p.postedBy} · {p.timeline}</p>
                      <div className="mt-2">
                        <div className="h-2 w-full rounded-full bg-muted">
                          <div className="h-2 rounded-full bg-warning" style={{ width: "60%" }} />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">60% complete</p>
                      </div>
                      <div className="mt-3">
                        <Button size="sm" variant="success" onClick={() => handleSubmitProject(p.id)}>
                          <CheckCircle2 className="mr-1 h-3.5 w-3.5" /> Submit Work
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </>
            )}

            {/* Review */}
            {projects.filter((p) => p.status === "Review" && p.assignedTo === profile.name).length > 0 && (
              <>
                <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2 mt-6">
                  <Clock className="h-5 w-5 text-info" /> Under Review
                </h3>
                {projects.filter((p) => p.status === "Review" && p.assignedTo === profile.name).map((p) => (
                  <Card key={p.id} className="shadow-card border-l-4 border-l-info">
                    <CardContent className="p-5">
                      <h4 className="font-display font-semibold text-foreground">{p.title}</h4>
                      <p className="text-sm text-muted-foreground">{p.postedBy} · Awaiting client review</p>
                    </CardContent>
                  </Card>
                ))}
              </>
            )}

            {/* Completed */}
            {completedProjects.length > 0 && (
              <>
                <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2 mt-6">
                  <CheckCircle2 className="h-5 w-5 text-success" /> Completed Projects
                </h3>
                {completedProjects.map((p) => (
                  <Card key={p.id} className="shadow-card border-l-4 border-l-success">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-display font-semibold text-foreground">{p.title}</h4>
                          <p className="text-sm text-muted-foreground">{p.postedBy} · {p.budget}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className={`h-4 w-4 ${s <= 4 ? "text-warning fill-warning" : "text-muted"}`} />
                          ))}
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground italic">"Great work, delivered on time!"</p>
                    </CardContent>
                  </Card>
                ))}
              </>
            )}
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            {/* Earnings */}
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-base flex items-center gap-2">
                  <IndianRupee className="h-5 w-5 text-success" /> Earnings Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Earned</span>
                  <span className="font-semibold text-foreground">₹{profile.earnings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">This Month</span>
                  <span className="font-semibold text-success">₹4,500</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Pending</span>
                  <span className="font-semibold text-warning">₹2,500</span>
                </div>
              </CardContent>
            </Card>

            {/* Mentor Chat */}
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-base flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" /> Mentor Chat
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-60 overflow-y-auto mb-3">
                  {chatMessages.map((m: { from: string; text: string }, i: number) => (
                    <div key={i} className={`flex ${m.from === "student" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                        m.from === "student"
                          ? "gradient-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
                    placeholder="Type a message..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  />
                  <Button size="icon" variant="hero" onClick={handleSendMessage}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
