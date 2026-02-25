import { ShieldCheck, Puzzle, Trophy } from "lucide-react";

const steps = [
  {
    icon: ShieldCheck,
    step: "01",
    title: "Verify Skills",
    description: "Complete skill assessments to prove your abilities and get a verified badge on your profile.",
  },
  {
    icon: Puzzle,
    step: "02",
    title: "Get Matched",
    description: "Our matching engine connects you with projects that fit your skill level and interests.",
  },
  {
    icon: Trophy,
    step: "03",
    title: "Complete & Earn",
    description: "Deliver great work, earn money, build your portfolio, and grow your reputation.",
  },
];

const HowItWorks = () => (
  <section className="bg-muted/50 py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">How It Works</h2>
        <p className="mt-3 text-muted-foreground">Three simple steps to start your freelance journey</p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {steps.map((s) => (
          <div key={s.step} className="relative text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary shadow-lg">
              <s.icon className="h-7 w-7 text-primary-foreground" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Step {s.step}</span>
            <h3 className="mt-2 font-display text-xl font-semibold text-foreground">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
