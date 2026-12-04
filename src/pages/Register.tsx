import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { usePlatform } from "@/contexts/PlatformContext";
import { UserRole } from "@/types/platform";
import {
  Atom,
  GraduationCap,
  Briefcase,
  ArrowRight,
  UploadCloud,
  CheckCircle2,
  Sparkles,
  Plus,
  X
} from "lucide-react";
import { toast } from "sonner";

const Register: React.FC = () => {
  const { setRole, updateStudentProfile, addStudentSkill } = usePlatform();
  const navigate = useNavigate();

  const [role, setRegisterRole] = useState<UserRole>("student");
  const [step, setStep] = useState(1);

  // Student Form State
  const [studentForm, setStudentForm] = useState({
    name: "",
    email: "",
    college: "IIT Delhi",
    department: "Computer Science & Engineering",
    degree: "B.Tech",
    year: "Final Year (2025)",
    domain: "AI / Machine Learning",
    bio: "",
    skillsInput: "Python, PyTorch, React, SQL",
    interestsInput: "Neural Networks, Computer Vision, LLMs",
    githubUrl: "",
    linkedinUrl: "",
    resumeFileName: ""
  });

  // Client Form State
  const [clientForm, setClientForm] = useState({
    name: "",
    email: "",
    company: "",
    organizationType: "Startup",
    website: "",
    industry: "Artificial Intelligence",
    description: ""
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setStudentForm(prev => ({ ...prev, resumeFileName: file.name }));
      toast.success(`Resume "${file.name}" uploaded for AI skill parsing`);
    }
  };

  const handleStudentComplete = (e: React.FormEvent) => {
    e.preventDefault();
    setRole("student");

    // Parse self declared skills
    const skillsList = studentForm.skillsInput.split(",").map(s => s.trim()).filter(Boolean);
    const interestsList = studentForm.interestsInput.split(",").map(i => i.trim()).filter(Boolean);

    updateStudentProfile({
      name: studentForm.name || "Student Freelancer",
      email: studentForm.email || "student@university.edu",
      college: studentForm.college,
      department: studentForm.department,
      degree: studentForm.degree,
      year: studentForm.year,
      bio: studentForm.bio || "Passionate engineering student looking to build verified freelance deliverables.",
      domains: [studentForm.domain],
      interests: interestsList,
      githubUrl: studentForm.githubUrl,
      linkedinUrl: studentForm.linkedinUrl,
      resumeFileName: studentForm.resumeFileName || "Student_Resume.pdf",
      verificationStatus: "unverified"
    });

    // Add skills
    skillsList.forEach(sk => {
      addStudentSkill({
        name: sk,
        normalizedName: sk,
        category: "Core CS",
        score: 75,
        badge: "self_declared"
      });
    });

    toast.success("Registration complete! Launching AI Competency Screening...");
    navigate("/student/screening");
  };

  const handleClientComplete = (e: React.FormEvent) => {
    e.preventDefault();
    setRole("client");
    toast.success("Client organization registered successfully!");
    navigate("/client/dashboard");
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center py-12 px-4 sm:px-6">
      <div className="max-w-2xl w-full space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-glow">
              <Atom className="h-5 w-5" />
            </div>
            <span className="font-display text-2xl font-bold text-foreground">SkillNest</span>
          </Link>
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            Create Your Account
          </h2>
          <p className="text-xs text-muted-foreground">
            Join the hybrid quantum-classical student freelancing and project recommendation platform
          </p>
        </div>

        {/* Role Toggle */}
        <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-muted/70 border border-border/80">
          <button
            type="button"
            onClick={() => {
              setRegisterRole("student");
              setStep(1);
            }}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all ${
              role === "student"
                ? "bg-primary text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <GraduationCap className="w-4 h-4" /> Register as Student Freelancer
          </button>

          <button
            type="button"
            onClick={() => {
              setRegisterRole("client");
              setStep(1);
            }}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all ${
              role === "client"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Briefcase className="w-4 h-4" /> Register as Client / Org
          </button>
        </div>

        {/* Student Multi-Step Onboarding Form */}
        {role === "student" ? (
          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-3 border-b border-border/50">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-primary font-bold">
                  Step {step} of 3: {step === 1 ? "Academic & Basic Info" : step === 2 ? "Resume & Skills" : "Portfolio & Screening"}
                </span>
                <span className="text-[10px] uppercase font-bold text-muted-foreground bg-muted px-2 py-0.5 rounded">
                  Student Onboarding
                </span>
              </div>
            </CardHeader>

            <CardContent className="pt-5">
              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">Full Name *</label>
                      <Input
                        placeholder="e.g. Priya Sharma"
                        value={studentForm.name}
                        onChange={e => setStudentForm({ ...studentForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">Institutional Email *</label>
                      <Input
                        type="email"
                        placeholder="student@iitd.ac.in"
                        value={studentForm.email}
                        onChange={e => setStudentForm({ ...studentForm, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">University / College *</label>
                      <Input
                        value={studentForm.college}
                        onChange={e => setStudentForm({ ...studentForm, college: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">Department *</label>
                      <Input
                        value={studentForm.department}
                        onChange={e => setStudentForm({ ...studentForm, department: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">Degree Program</label>
                      <Input
                        value={studentForm.degree}
                        onChange={e => setStudentForm({ ...studentForm, degree: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">Academic Year</label>
                      <Input
                        value={studentForm.year}
                        onChange={e => setStudentForm({ ...studentForm, year: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Primary Technical Domain</label>
                    <select
                      className="w-full text-xs px-3 py-2 rounded-xl bg-background border border-border"
                      value={studentForm.domain}
                      onChange={e => setStudentForm({ ...studentForm, domain: e.target.value })}
                    >
                      <option value="AI / Machine Learning">AI / Machine Learning</option>
                      <option value="Full Stack Development">Full Stack Development</option>
                      <option value="UI/UX & Frontend">UI/UX & Frontend</option>
                      <option value="Data Science">Data Science</option>
                      <option value="Cloud & DevOps">Cloud & DevOps</option>
                    </select>
                  </div>

                  <Button
                    type="button"
                    className="w-full rounded-xl bg-primary text-white mt-4"
                    onClick={() => {
                      if (!studentForm.name || !studentForm.email) {
                        toast.error("Please provide your name and email");
                        return;
                      }
                      setStep(2);
                    }}
                  >
                    Next: Resume & Skills <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  {/* Resume Upload Box */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Upload Resume (PDF / DOCX)</label>
                    <div className="border-2 border-dashed border-border rounded-2xl p-6 text-center space-y-2 hover:border-primary/50 transition-colors cursor-pointer relative bg-muted/20">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <UploadCloud className="w-8 h-8 text-primary mx-auto" />
                      <p className="text-xs font-medium text-foreground">
                        {studentForm.resumeFileName ? `Selected: ${studentForm.resumeFileName}` : "Drag and drop resume here or click to browse"}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        Used by GenAI for automated skill taxonomy extraction
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Self-Declared Skills (Comma Separated)</label>
                    <Input
                      placeholder="e.g. Python, Machine Learning, PyTorch, React, SQL"
                      value={studentForm.skillsInput}
                      onChange={e => setStudentForm({ ...studentForm, skillsInput: e.target.value })}
                    />
                    <p className="text-[10px] text-muted-foreground">
                      * Marked as "Self-Declared" until verified by AI Screening.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Specialized Interests & Sub-fields</label>
                    <Input
                      placeholder="e.g. Transformers, Computer Vision, FastAPI, Distributed Systems"
                      value={studentForm.interestsInput}
                      onChange={e => setStudentForm({ ...studentForm, interestsInput: e.target.value })}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4">
                    <Button variant="outline" className="rounded-xl" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button className="rounded-xl bg-primary text-white" onClick={() => setStep(3)}>
                      Next: Portfolio & Verify <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">GitHub Profile URL</label>
                      <Input
                        placeholder="https://github.com/username"
                        value={studentForm.githubUrl}
                        onChange={e => setStudentForm({ ...studentForm, githubUrl: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">LinkedIn / Portfolio URL</label>
                      <Input
                        placeholder="https://linkedin.com/in/username"
                        value={studentForm.linkedinUrl}
                        onChange={e => setStudentForm({ ...studentForm, linkedinUrl: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Short Bio</label>
                    <Textarea
                      rows={3}
                      placeholder="Tell potential clients about your academic projects and freelancing goals..."
                      value={studentForm.bio}
                      onChange={e => setStudentForm({ ...studentForm, bio: e.target.value })}
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-primary">
                      <Sparkles className="w-4 h-4" /> Next Step: Automated AI Competency Screening
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      To earn the <strong className="text-emerald-600">✓ AI Verified</strong> badge and be recommended to clients, you will take a brief 5-minute technical assessment in {studentForm.domain}.
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <Button variant="outline" className="rounded-xl" onClick={() => setStep(2)}>
                      Back
                    </Button>
                    <Button className="rounded-xl bg-primary text-white" onClick={handleStudentComplete}>
                      Complete Registration & Start AI Screening <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          /* Client Registration Form */
          <Card className="shadow-card border-border/80">
            <CardHeader className="pb-3 border-b border-border/50">
              <CardTitle className="text-base font-bold">Client / Organization Details</CardTitle>
              <CardDescription className="text-xs">
                Register to post projects and receive Top-N verified student talent recommendations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-5">
              <form onSubmit={handleClientComplete} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Contact Person Name *</label>
                    <Input
                      placeholder="Rahul Verma"
                      value={clientForm.name}
                      onChange={e => setClientForm({ ...clientForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Work Email *</label>
                    <Input
                      type="email"
                      placeholder="rahul@startupx.io"
                      value={clientForm.email}
                      onChange={e => setClientForm({ ...clientForm, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Company / Organization Name *</label>
                    <Input
                      placeholder="StartupX Technologies"
                      value={clientForm.company}
                      onChange={e => setClientForm({ ...clientForm, company: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Organization Type</label>
                    <select
                      className="w-full text-xs px-3 py-2 rounded-xl bg-background border border-border"
                      value={clientForm.organizationType}
                      onChange={e => setClientForm({ ...clientForm, organizationType: e.target.value as any })}
                    >
                      <option value="Startup">Startup</option>
                      <option value="Enterprise">Enterprise</option>
                      <option value="Academic Lab">Academic Lab</option>
                      <option value="Non-Profit">Non-Profit</option>
                      <option value="Individual">Individual Founder</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Website / Portfolio</label>
                  <Input
                    placeholder="https://startupx.io"
                    value={clientForm.website}
                    onChange={e => setClientForm({ ...clientForm, website: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Organization Summary</label>
                  <Textarea
                    rows={3}
                    placeholder="Describe what your organization builds..."
                    value={clientForm.description}
                    onChange={e => setClientForm({ ...clientForm, description: e.target.value })}
                  />
                </div>

                <Button type="submit" className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white">
                  Register Organization & Enter Client Dashboard <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="text-center text-xs text-muted-foreground">
          Already registered?{" "}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            Sign In to Existing Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
