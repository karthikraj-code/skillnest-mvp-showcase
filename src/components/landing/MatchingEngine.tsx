import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/AnimationUtils";

const steps = [
  { label: "Project Posted", emoji: "📋", color: "from-primary to-primary/80" },
  { label: "Skill Matching", emoji: "🔍", color: "from-info to-info/80" },
  { label: "Verified Student", emoji: "✅", color: "from-secondary to-secondary/80" },
  { label: "Mentor Assigned", emoji: "🧑‍🏫", color: "from-warning to-warning/80" },
  { label: "Project Completed", emoji: "🎉", color: "from-success to-success/80" },
];

const MatchingEngine = () => (
  <section className="relative py-24 overflow-hidden">
    <div className="absolute inset-0 gradient-mesh opacity-40" />
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
      <ScrollReveal>
        <div className="text-center mb-16">
          <span className="inline-block rounded-full bg-info/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-info mb-4">
            AI-Powered
          </span>
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-5xl">
            Smart <span className="text-gradient">Matching</span> Engine
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">Our intelligent pipeline ensures the right student for every project</p>
        </div>
      </ScrollReveal>

      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-0">
        {steps.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, type: "spring", stiffness: 200, damping: 15 }}
            className="flex items-center"
          >
            <motion.div
              whileHover={{ scale: 1.15, y: -8 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex flex-col items-center cursor-pointer group"
            >
              <div className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${s.color} shadow-lg group-hover:shadow-glow transition-shadow duration-500`}>
                <span className="text-3xl">{s.emoji}</span>
              </div>
              <span className="mt-3 text-sm font-medium text-foreground text-center max-w-[110px]">{s.label}</span>
            </motion.div>
            {i < steps.length - 1 && (
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.3, duration: 0.4 }}
                className="mx-4 hidden sm:block"
              >
                <ArrowRight className="h-6 w-6 text-primary/40" />
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MatchingEngine;
