import { ShieldCheck, Brain, HeartHandshake, Star, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ScrollReveal, StaggerContainer, StaggerItem, TiltCard } from "@/components/animations/AnimationUtils";

const features = [
  { icon: ShieldCheck, title: "College Verified Profiles", description: "Students verify their college enrollment for trust and credibility.", gradient: "from-primary to-primary/60" },
  { icon: Brain, title: "Skill Assessment", description: "Take quick assessments to prove competency and stand out to clients.", gradient: "from-info to-info/60" },
  { icon: HeartHandshake, title: "Mentor Support", description: "Every project comes with optional mentor guidance for students.", gradient: "from-secondary to-secondary/60" },
  { icon: Star, title: "Beginner-Safe Rating", description: "Forgiving rating system that encourages learning over perfection.", gradient: "from-warning to-warning/60" },
  { icon: Briefcase, title: "Micro-Internships", description: "Short, real-world projects that fit into a student's schedule.", gradient: "from-primary to-info" },
];

const FeaturesSection = () => (
  <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
    <ScrollReveal>
      <div className="text-center mb-16">
        <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-secondary mb-4">
          Features
        </span>
        <h2 className="font-display text-3xl font-bold text-foreground sm:text-5xl">
          Built for <span className="text-gradient">Beginners</span>
        </h2>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
          Everything a student needs to succeed in freelancing
        </p>
      </div>
    </ScrollReveal>

    <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.1}>
      {features.map((f) => (
        <StaggerItem key={f.title}>
          <TiltCard className="h-full">
            <Card className="glass-card hover-lift border-0 h-full group overflow-hidden relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />
              <CardContent className="p-8 relative">
                <motion.div
                  whileHover={{ rotate: -10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${f.gradient}`}
                >
                  <f.icon className="h-7 w-7 text-primary-foreground" />
                </motion.div>
                <h3 className="font-display text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{f.description}</p>
              </CardContent>
            </Card>
          </TiltCard>
        </StaggerItem>
      ))}
    </StaggerContainer>
  </section>
);

export default FeaturesSection;
