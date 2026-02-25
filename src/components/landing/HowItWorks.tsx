import { ShieldCheck, Puzzle, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/AnimationUtils";

const steps = [
  {
    icon: ShieldCheck,
    step: "01",
    title: "Verify Skills",
    description: "Complete skill assessments to prove your abilities and get a verified badge on your profile.",
    gradient: "from-primary to-info",
  },
  {
    icon: Puzzle,
    step: "02",
    title: "Get Matched",
    description: "Our matching engine connects you with projects that fit your skill level and interests.",
    gradient: "from-info to-secondary",
  },
  {
    icon: Trophy,
    step: "03",
    title: "Complete & Earn",
    description: "Deliver great work, earn money, build your portfolio, and grow your reputation.",
    gradient: "from-secondary to-success",
  },
];

const HowItWorks = () => (
  <section className="relative py-24 overflow-hidden">
    <div className="absolute inset-0 gradient-mesh opacity-50" />
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
      <ScrollReveal>
        <div className="text-center mb-16">
          <span className="inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-foreground mb-4">
            Simple Process
          </span>
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-5xl">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">Three simple steps to start your freelance journey</p>
        </div>
      </ScrollReveal>

      <StaggerContainer className="grid gap-8 md:grid-cols-3 relative" staggerDelay={0.2}>
        {/* Connecting line */}
        <div className="absolute top-[4.5rem] left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-primary via-info to-secondary hidden md:block opacity-20" />

        {steps.map((s, i) => (
          <StaggerItem key={s.step}>
            <div className="relative text-center group">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${s.gradient} shadow-lg group-hover:shadow-glow transition-shadow duration-500`}
              >
                <s.icon className="h-9 w-9 text-primary-foreground" />
              </motion.div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary/60">Step {s.step}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">{s.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed max-w-xs mx-auto">{s.description}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  </section>
);

export default HowItWorks;
