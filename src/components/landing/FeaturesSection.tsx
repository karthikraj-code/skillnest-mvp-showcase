import { ShieldCheck, Brain, HeartHandshake, Star, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  { icon: ShieldCheck, title: "College Verified Profiles", description: "Students verify their college enrollment for trust and credibility." },
  { icon: Brain, title: "Skill Assessment", description: "Take quick assessments to prove competency and stand out to clients." },
  { icon: HeartHandshake, title: "Mentor Support", description: "Every project comes with optional mentor guidance for students." },
  { icon: Star, title: "Beginner-Safe Rating", description: "Forgiving rating system that encourages learning over perfection." },
  { icon: Briefcase, title: "Micro-Internships", description: "Short, real-world projects that fit into a student's schedule." },
];

const FeaturesSection = () => (
  <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
    <div className="text-center mb-12">
      <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">Platform Features</h2>
      <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
        Built specifically for students and beginner freelancers
      </p>
    </div>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((f) => (
        <Card key={f.title} className="group shadow-card hover:shadow-elevated transition-all duration-300 border-border hover:border-primary/20">
          <CardContent className="p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent group-hover:gradient-primary transition-all duration-300">
              <f.icon className="h-5 w-5 text-accent-foreground group-hover:text-primary-foreground transition-colors duration-300" />
            </div>
            <h3 className="font-display text-base font-semibold text-foreground">{f.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{f.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  </section>
);

export default FeaturesSection;
