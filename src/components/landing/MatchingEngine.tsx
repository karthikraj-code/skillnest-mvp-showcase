import { ArrowRight } from "lucide-react";

const steps = [
  { label: "Project Posted", color: "bg-primary" },
  { label: "Skill Matching", color: "bg-info" },
  { label: "Verified Student", color: "bg-success" },
  { label: "Mentor Assigned", color: "bg-warning" },
  { label: "Project Completed", color: "bg-secondary" },
];

const MatchingEngine = () => (
  <section className="bg-muted/50 py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">Smart Matching Engine</h2>
        <p className="mt-3 text-muted-foreground">Our intelligent pipeline ensures the right student for every project</p>
      </div>
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-0">
        {steps.map((s, i) => (
          <div key={s.label} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className={`flex h-14 w-14 items-center justify-center rounded-full ${s.color} text-primary-foreground font-bold text-lg shadow-lg`}>
                {i + 1}
              </div>
              <span className="mt-2 text-xs font-medium text-foreground text-center max-w-[100px]">{s.label}</span>
            </div>
            {i < steps.length - 1 && (
              <ArrowRight className="mx-3 h-5 w-5 text-muted-foreground hidden sm:block" />
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default MatchingEngine;
