import { Percent, Crown, Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ScrollReveal, StaggerContainer, StaggerItem, TiltCard, AnimatedCounter } from "@/components/animations/AnimationUtils";

const revenueStreams = [
  { icon: Percent, title: "Platform Commission", value: 10, suffix: "%", description: "On every completed project transaction", gradient: "from-primary to-info" },
  { icon: Crown, title: "Premium Student Plan", prefix: "₹", value: 299, suffix: "/mo", description: "Priority matching, mentor access, profile boost", gradient: "from-secondary to-success" },
  { icon: Building2, title: "Business Hiring Fee", value: 5, suffix: "%", description: "One-time fee per successful hire", gradient: "from-info to-primary" },
];

const RevenueSection = () => (
  <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
    <ScrollReveal>
      <div className="text-center mb-16">
        <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary mb-4">
          Transparent
        </span>
        <h2 className="font-display text-3xl font-bold text-foreground sm:text-5xl">
          Revenue <span className="text-gradient">Model</span>
        </h2>
        <p className="mt-4 text-muted-foreground text-lg">Sustainable pricing that works for everyone</p>
      </div>
    </ScrollReveal>

    <StaggerContainer className="grid gap-8 md:grid-cols-3" staggerDelay={0.15}>
      {revenueStreams.map((r) => (
        <StaggerItem key={r.title}>
          <TiltCard className="h-full">
            <Card className="glass-card hover-lift border-0 text-center h-full group">
              <CardContent className="p-8">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${r.gradient} shadow-lg`}
                >
                  <r.icon className="h-8 w-8 text-primary-foreground" />
                </motion.div>
                <p className="font-display text-4xl font-bold text-gradient">
                  <AnimatedCounter value={r.value} prefix={r.prefix} suffix={r.suffix} />
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-foreground">{r.title}</h3>
                <p className="mt-2 text-muted-foreground">{r.description}</p>
              </CardContent>
            </Card>
          </TiltCard>
        </StaggerItem>
      ))}
    </StaggerContainer>
  </section>
);

export default RevenueSection;
