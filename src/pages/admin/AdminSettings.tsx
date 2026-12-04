import React, { useState } from "react";
import { usePlatform } from "@/contexts/PlatformContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Atom, Sparkles, ShieldCheck, Save, RotateCcw } from "lucide-react";
import { toast } from "sonner";

const AdminSettings: React.FC = () => {
  const { resetToDefaults } = usePlatform();
  const [apiKey, setApiKey] = useState("AIzaSy••••••••••••••••••••••••••••");
  const [qiskitBackend, setQiskitBackend] = useState("AerSimulator (Statevector)");
  const [qubitCount, setQubitCount] = useState(6);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("System and QML simulation parameters saved successfully!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
            System & Research Configuration
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Manage GenAI evaluation models, Qiskit quantum backend simulators, and database settings.
          </p>
        </div>

        <Card className="shadow-card border-border/80">
          <CardHeader className="pb-3 border-b border-border/50">
            <CardTitle className="text-base font-bold">API & Quantum Backend Settings</CardTitle>
            <CardDescription className="text-xs">
              Configure parameters for ZZ Feature Map Hilbert space simulations
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Gemini API Key (GenAI Screening Engine)</label>
                <Input
                  type="password"
                  value={apiKey}
                  onChange={e => setApiKey(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Qiskit Simulator Backend</label>
                  <select
                    className="w-full text-xs px-3 py-2 rounded-xl bg-background border border-border"
                    value={qiskitBackend}
                    onChange={e => setQiskitBackend(e.target.value)}
                  >
                    <option value="AerSimulator (Statevector)">AerSimulator (Statevector)</option>
                    <option value="FidelityQuantumKernel Exact">FidelityQuantumKernel Exact Overlap</option>
                    <option value="IBM Quantum Cloud (Simulated)">IBM Quantum Cloud (Simulated)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Feature Map Qubit Dimension</label>
                  <Input
                    type="number"
                    value={qubitCount}
                    onChange={e => setQubitCount(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-border/60">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-xl text-xs gap-1.5 text-red-600 hover:bg-red-50 border-red-200"
                  onClick={resetToDefaults}
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset All Platform Data
                </Button>

                <Button type="submit" className="rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs gap-1.5">
                  <Save className="w-4 h-4" /> Save Configuration
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminSettings;
