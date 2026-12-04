import React, { useState } from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "@/contexts/PlatformContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, Search, Sparkles, ArrowRight } from "lucide-react";

const AdminProjects: React.FC = () => {
  const { projects } = usePlatform();
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.clientCompany.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.domain.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold mb-2">
            <Briefcase className="w-3.5 h-3.5" /> Project Repository
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
            Platform Projects ({projects.length})
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Comprehensive registry of freelance deliverables across all 5 technical specialization domains.
          </p>
        </div>

        <Card className="shadow-card border-border/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left divide-y divide-border/60">
              <thead className="bg-muted/40 text-muted-foreground font-semibold">
                <tr>
                  <th className="p-4">Project Title</th>
                  <th className="p-4">Client Company</th>
                  <th className="p-4">Domain</th>
                  <th className="p-4">Budget</th>
                  <th className="p-4">Applicants</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {filtered.map(p => (
                  <tr key={p.id} className="hover:bg-muted/20 transition-colors">
                    <td className="p-4 font-bold text-foreground">{p.title}</td>
                    <td className="p-4 text-muted-foreground">{p.clientCompany}</td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded bg-muted text-foreground font-medium">
                        {p.domain}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-emerald-600">{p.budget}</td>
                    <td className="p-4 font-mono">{p.applicantsCount}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-600">
                        {p.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <Button asChild size="sm" variant="outline" className="rounded-xl text-xs h-8">
                        <Link to={`/client/projects/${p.id}/recommendations`}>
                          View Matches <ArrowRight className="w-3 h-3 ml-1" />
                        </Link>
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

export default AdminProjects;
