import React, { useState } from "react";
import { usePlatform } from "@/contexts/PlatformContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { User, Bell, ShieldCheck, Atom, Save } from "lucide-react";
import { toast } from "sonner";

const StudentSettings: React.FC = () => {
  const { currentStudent, updateStudentProfile } = usePlatform();

  const [form, setForm] = useState({
    name: currentStudent.name,
    email: currentStudent.email,
    college: currentStudent.college,
    department: currentStudent.department,
    degree: currentStudent.degree,
    year: currentStudent.year,
    bio: currentStudent.bio,
    githubUrl: currentStudent.githubUrl || "",
    linkedinUrl: currentStudent.linkedinUrl || "",
    portfolioUrl: currentStudent.portfolioUrl || ""
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudentProfile(form);
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
            Student Account Settings
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Manage your academic profile, credentials, and freelancing preferences.
          </p>
        </div>

        <Card className="shadow-card border-border/80">
          <CardHeader className="pb-3 border-b border-border/50">
            <CardTitle className="text-base font-bold">Academic & Profile Details</CardTitle>
            <CardDescription className="text-xs">
              Changes will update your canonical skill vector and quantum cluster embeddings
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Full Name</label>
                  <Input
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Email Address</label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">College / University</label>
                  <Input
                    value={form.college}
                    onChange={e => setForm({ ...form, college: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Department</label>
                  <Input
                    value={form.department}
                    onChange={e => setForm({ ...form, department: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Degree Program</label>
                  <Input
                    value={form.degree}
                    onChange={e => setForm({ ...form, degree: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Academic Year</label>
                  <Input
                    value={form.year}
                    onChange={e => setForm({ ...form, year: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Bio</label>
                <Textarea
                  rows={3}
                  value={form.bio}
                  onChange={e => setForm({ ...form, bio: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">GitHub URL</label>
                  <Input
                    value={form.githubUrl}
                    onChange={e => setForm({ ...form, githubUrl: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">LinkedIn URL</label>
                  <Input
                    value={form.linkedinUrl}
                    onChange={e => setForm({ ...form, linkedinUrl: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Portfolio URL</label>
                  <Input
                    value={form.portfolioUrl}
                    onChange={e => setForm({ ...form, portfolioUrl: e.target.value })}
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="submit" className="rounded-xl bg-primary text-white text-xs gap-1.5">
                  <Save className="w-4 h-4" /> Save Changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentSettings;
