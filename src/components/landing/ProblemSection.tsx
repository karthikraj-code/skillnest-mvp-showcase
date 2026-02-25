import { AlertTriangle, Users, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollReveal, StaggerContainer, StaggerItem, TiltCard } from "@/components/animations/AnimationUtils";

const problems = [
  {
    icon: AlertTriangle,
    title: "Students Can't Get Started",
    description: "Lack of experience creates a catch-22 — need projects to build a portfolio, but need a portfolio to get projects.",
    color: "text-destructive",
    bg: "bg-destructive/10",
  },
  {
    icon: Users,
    title: "Platforms Favor Pros",
    description: "Existing freelance platforms prioritize experienced professionals, leaving students invisible and overlooked.",
    color: "text-warning",
    bg: "bg-warning/10",
  },
  {
    icon: Briefcase,
    title: "Businesses Need Affordable Talent",
    description: "Startups and SMEs struggle to find budget-friendly entry-level talent for their smaller projects.",
    color: "text-info",
    bg: "bg-info/10",
  },
];

const ProblemSection = () => (
  <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
    <ScrollReveal>
      <div className="text-center mb-16">
        <span className="inline-block rounded-full bg-destructive/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-destructive mb-4">
          The Problem
        </span>
        <h2 className="font-display text-3xl font-bold text-foreground sm:text-5xl">
          Why Students <span className="text-gradient">Struggle</span>
        </h2>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
          The current freelance ecosystem isn't built for beginners. SkillNest changes that.
        </p>
      </div>
    </ScrollReveal>

    <StaggerContainer className="grid gap-8 md:grid-cols-3" staggerDelay={0.15}>
      {problems.map((p) => (
        <StaggerItem key={p.title}>
          <TiltCard>
            <Card className="glass-card hover-lift hover-glow border-0 h-full">
              <CardContent className="p-8">
                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${p.bg}`}>
                  <p.icon className={`h-7 w-7 ${p.color}`} />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">{p.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{p.description}</p>
              </CardContent>
            </Card>
          </TiltCard>
        </StaggerItem>
      ))}
    </StaggerContainer>
  </section>
);

export default ProblemSection;
