import React, { useState } from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { VerificationBadge } from "@/components/VerificationBadge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Users, ShieldCheck, CheckCircle2, XCircle, Atom } from "lucide-react";

const AdminStudents: React.FC = () => {
  const { students, toggleStudentVerification } = usePlatform();
  const [searchTerm, setSearchTerm] = useState("");
  const [clusterFilter, setClusterFilter] = useState("All");

  const filtered = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.college.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCluster = clusterFilter === "All" || s.clusterLabel === clusterFilter;
    return matchesSearch && matchesCluster;
  });

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold mb-2">
              <Users className="w-3.5 h-3.5" /> Talent Directory
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
              Manage Enrolled Students ({students.length})
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Inspect student canonical vectors, QML cluster assignments, and override verification statuses.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-card border border-border shadow-card">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              placeholder="Search student name, college, department..."
              className="pl-9 text-xs"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              className="w-full sm:w-auto text-xs px-3 py-2 rounded-xl bg-background border border-border"
              value={clusterFilter}
              onChange={e => setClusterFilter(e.target.value)}
            >
              <option value="All">All Clusters</option>
              <option value="AI & Machine Learning">AI & Machine Learning</option>
              <option value="Full Stack Development">Full Stack Development</option>
              <option value="UI/UX & Frontend">UI/UX & Frontend</option>
              <option value="Data Science & Analytics">Data Science & Analytics</option>
              <option value="Cloud & DevOps">Cloud & DevOps</option>
            </select>
          </div>
        </div>

        {/* Students Table */}
        <Card className="shadow-card border-border/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left divide-y divide-border/60">
              <thead className="bg-muted/40 text-muted-foreground font-semibold">
                <tr>
                  <th className="p-4">Student</th>
                  <th className="p-4">Institution & Year</th>
                  <th className="p-4">QML Cluster</th>
                  <th className="p-4">AI Score</th>
                  <th className="p-4">Verification</th>
                  <th className="p-4 text-right">Admin Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {filtered.map(s => (
                  <tr key={s.id} className="hover:bg-muted/20 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={s.avatar}
                          alt={s.name}
                          className="w-9 h-9 rounded-full object-cover border border-border"
                        />
                        <div>
                          <span className="font-bold text-foreground block">{s.name}</span>
                          <span className="text-[11px] text-muted-foreground">{s.email}</span>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="text-foreground block">{s.college}</span>
                      <span className="text-[11px] text-muted-foreground">{s.department}</span>
                    </td>

                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 font-medium text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                        <Atom className="w-3 h-3" /> {s.clusterLabel}
                      </span>
                    </td>

                    <td className="p-4">
                      <span className="font-mono font-bold text-emerald-600 text-sm">
                        {s.overallCompetency}%
                      </span>
                    </td>

                    <td className="p-4">
                      <VerificationBadge
                        type={s.verificationStatus === "verified" ? "ai_verified" : "self_declared"}
                        size="sm"
                      />
                    </td>

                    <td className="p-4 text-right space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-xl text-xs h-8"
                        onClick={() => toggleStudentVerification(s.id)}
                      >
                        {s.verificationStatus === "verified" ? "Revoke Badge" : "Verify Manually"}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminStudents;
