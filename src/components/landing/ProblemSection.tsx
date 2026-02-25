import { AlertTriangle, Users, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const problems = [
  {
    icon: AlertTriangle,
    title: "Students Can't Get Started",
    description: "Lack of experience creates a catch-22 — need projects to build a portfolio, but need a portfolio to get projects.",
  },
  {
    icon: Users,
    title: "Platforms Favor Pros",
    description: "Existing freelance platforms prioritize experienced professionals, leaving students invisible and overlooked.",
  },
  {
    icon: Briefcase,
    title: "Businesses Need Affordable Talent",
    description: "Startups and SMEs struggle to find budget-friendly entry-level talent for their smaller projects.",
  },
];

const ProblemSection = () => (
  <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
    <div className="text-center mb-12">
      <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">The Problem We Solve</h2>
      <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
        The current freelance ecosystem isn't built for beginners. SkillNest changes that.
      </p>
    </div>
    <div className="grid gap-6 md:grid-cols-3">
      {problems.map((p) => (
        <Card key={p.title} className="shadow-card hover:shadow-elevated transition-shadow duration-300 border-border">
          <CardContent className="p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
              <p.icon className="h-6 w-6 text-destructive" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  </section>
);

export default ProblemSection;
