import React from "react";
import { usePlatform } from "@/contexts/PlatformContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileCheck2, ShieldCheck, CheckCircle2, XCircle, BrainCircuit } from "lucide-react";

const AdminScreenings: React.FC = () => {
  const { screenings } = usePlatform();

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold mb-2">
            <FileCheck2 className="w-3.5 h-3.5" /> Assessment Logs
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
            AI Screening Submissions & Verification Logs ({screenings.length})
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Real-time telemetry of automated student technical evaluations across all domains.
          </p>
        </div>

        <div className="space-y-4">
          {screenings.map(scr => (
            <Card key={scr.id} className="shadow-card border-border/80 p-6 rounded-3xl space-y-3">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-border/60">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-muted text-foreground">
                      {scr.domain}
                    </span>
                    <span className="text-xs text-muted-foreground">{scr.date}</span>
                  </div>
                  <h3 className="font-bold text-base text-foreground">{scr.studentName}</h3>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono font-extrabold text-base text-emerald-600">
                    {scr.overallScore}% Overall
                  </span>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      scr.status === "Passed"
                        ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20"
                        : "bg-red-500/10 text-red-600 border border-red-500/20"
                    }`}
                  >
                    {scr.status === "Passed" ? "✓ Passed & Verified" : "✕ Below Threshold"}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-muted/30 p-3 rounded-2xl">
                <div>Technical: <strong className="font-mono text-foreground">{scr.technicalScore}%</strong></div>
                <div>Problem Solving: <strong className="font-mono text-foreground">{scr.problemSolvingScore}%</strong></div>
                <div>Domain Knowledge: <strong className="font-mono text-foreground">{scr.domainKnowledgeScore}%</strong></div>
                <div>Communication: <strong className="font-mono text-foreground">{scr.communicationScore}%</strong></div>
              </div>

              <p className="text-xs text-muted-foreground italic">
                Feedback: "{scr.feedback}"
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminScreenings;
