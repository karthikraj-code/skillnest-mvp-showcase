import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Users, TrendingUp, Award, Layers, Cpu } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem, FloatingElement } from "@/components/animations/AnimationUtils";
import { useEffect, useState, useRef } from "react";

const CursorBlueGlow = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current?.parentElement;
    if (!container) return;

    const move = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div ref={containerRef}>
      <motion.div
        className="pointer-events-none absolute z-10 h-[500px] w-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, hsl(225 73% 57% / 0.15) 0%, hsl(199 89% 48% / 0.08) 30%, transparent 70%)",
          filter: "blur(20px)",
        }}
        animate={{
          left: pos.x - 250,
          top: pos.y - 250,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 25, mass: 0.8 }}
      />
    </div>
  );
};

const stats = [
  { icon: Shield, label: "Verified Students", value: "2,500+" },
  { icon: Users, label: "Active Businesses", value: "800+" },
  { icon: TrendingUp, label: "Projects Delivered", value: "5,000+" },
  { icon: Award, label: "Satisfaction Rate", value: "98.5%" },
];

const features = [
  {
    icon: Layers,
    title: "Smart Skill Matching",
    description: "AI-powered engine that pairs the right student with the right project based on verified skills.",
  },
  {
    icon: Shield,
    title: "Beginner Protection",
    description: "Escrow payments, dispute resolution, and mentor oversight keep every project safe.",
  },
  {
    icon: Cpu,
    title: "Real-Time Tracking",
    description: "Live dashboards for both students and businesses to monitor progress and milestones.",
  },
];

const DarkShowcase = () => (
  <section className="relative overflow-hidden bg-[hsl(224,30%,6%)] text-[hsl(210,40%,98%)]">
    {/* Cursor-responsive blue glow */}
    <CursorBlueGlow />

    {/* Subtle grid pattern */}
    <div
      className="absolute inset-0 opacity-[0.04]"
      style={{
        backgroundImage:
          "linear-gradient(hsl(225 73% 57% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(225 73% 57% / 0.3) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    />

    {/* Floating glass orbs */}
    <FloatingElement duration={8} distance={20} delay={0} className="absolute top-20 right-[12%] hidden lg:block">
      <div className="h-20 w-20 rounded-2xl border border-[hsl(225,73%,57%,0.15)] bg-[hsl(225,73%,57%,0.06)] backdrop-blur-md flex items-center justify-center rotate-12">
        <Layers className="h-8 w-8 text-[hsl(225,73%,62%,0.5)]" />
      </div>
    </FloatingElement>
    <FloatingElement duration={10} distance={15} delay={2} className="absolute bottom-32 left-[8%] hidden lg:block">
      <div className="h-16 w-16 rounded-xl border border-[hsl(199,89%,48%,0.15)] bg-[hsl(199,89%,48%,0.06)] backdrop-blur-md flex items-center justify-center -rotate-6">
        <Cpu className="h-6 w-6 text-[hsl(199,89%,48%,0.5)]" />
      </div>
    </FloatingElement>
    <FloatingElement duration={7} distance={18} delay={4} className="absolute top-[40%] left-[5%] hidden lg:block">
      <div className="h-12 w-12 rounded-full border border-[hsl(162,55%,45%,0.15)] bg-[hsl(162,55%,45%,0.06)] backdrop-blur-md flex items-center justify-center">
        <Award className="h-5 w-5 text-[hsl(162,55%,45%,0.5)]" />
      </div>
    </FloatingElement>
    <FloatingElement duration={9} distance={12} delay={1} className="absolute bottom-[20%] right-[6%] hidden lg:block">
      <div className="h-14 w-14 rounded-lg border border-[hsl(225,73%,57%,0.12)] bg-[hsl(225,73%,57%,0.04)] backdrop-blur-md flex items-center justify-center rotate-6">
        <Shield className="h-5 w-5 text-[hsl(225,73%,62%,0.4)]" />
      </div>
    </FloatingElement>

    <div className="relative z-20 mx-auto max-w-7xl px-4 py-28 sm:px-6">
      {/* Section header */}
      <ScrollReveal>
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-[hsl(225,73%,57%,0.2)] bg-[hsl(225,73%,57%,0.08)] px-5 py-2 text-sm font-medium text-[hsl(225,73%,70%)] mb-6"
          >
            <span className="h-2 w-2 rounded-full bg-[hsl(225,73%,57%)] animate-pulse" />
            The Future of Student Freelancing
          </motion.span>
          <h2 className="font-display text-4xl font-bold sm:text-6xl lg:text-7xl tracking-tight">
            Built for the{" "}
            <span
              className="bg-gradient-to-r from-[hsl(225,73%,62%)] via-[hsl(199,89%,55%)] to-[hsl(162,55%,50%)] bg-clip-text"
              style={{ WebkitTextFillColor: "transparent" }}
            >
              Next Generation
            </span>
          </h2>
          <p className="mt-6 text-lg text-[hsl(220,15%,55%)] max-w-2xl mx-auto leading-relaxed">
            SkillNest is not just a platform — it&apos;s a launchpad. We&apos;re redefining how students enter the workforce.
          </p>
        </div>
      </ScrollReveal>

      {/* Stats row */}
      <ScrollReveal delay={0.2}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, borderColor: "hsl(225 73% 57% / 0.3)" }}
              className="relative group rounded-2xl border border-[hsl(220,20%,15%)] bg-[hsl(224,30%,9%,0.6)] backdrop-blur-md p-6 text-center transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[hsl(225,73%,57%,0.05)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <stat.icon className="h-6 w-6 text-[hsl(225,73%,62%)] mx-auto mb-3 relative z-10" />
              <p className="font-display text-2xl font-bold text-[hsl(210,40%,98%)] relative z-10">{stat.value}</p>
              <p className="text-sm text-[hsl(220,15%,50%)] mt-1 relative z-10">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </ScrollReveal>

      {/* Feature cards */}
      <StaggerContainer className="grid gap-6 md:grid-cols-3" staggerDelay={0.15}>
        {features.map((f) => (
          <StaggerItem key={f.title}>
            <motion.div
              whileHover={{ y: -8, borderColor: "hsl(225 73% 57% / 0.3)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative rounded-2xl border border-[hsl(220,20%,15%)] bg-[hsl(224,30%,9%,0.5)] backdrop-blur-lg p-8 h-full overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-[hsl(225,73%,57%,0.08)] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[hsl(225,73%,57%,0.15)] to-[hsl(199,89%,48%,0.1)] border border-[hsl(225,73%,57%,0.15)] mb-6">
                  <f.icon className="h-7 w-7 text-[hsl(225,73%,62%)]" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[hsl(210,40%,98%)] mb-3">{f.title}</h3>
                <p className="text-[hsl(220,15%,55%)] leading-relaxed">{f.description}</p>
              </div>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* CTA */}
      <ScrollReveal delay={0.3}>
        <div className="mt-20 text-center">
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Button
              asChild
              size="lg"
              className="rounded-2xl px-10 py-7 text-base font-semibold bg-gradient-to-r from-[hsl(225,73%,57%)] to-[hsl(199,89%,48%)] text-[hsl(0,0%,100%)] border-0 shadow-[0_0_40px_-10px_hsl(225,73%,57%/0.5)] hover:shadow-[0_0_60px_-10px_hsl(225,73%,57%/0.7)] transition-shadow duration-500"
            >
              <Link to="/login">
                Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
          <p className="mt-4 text-sm text-[hsl(220,15%,45%)]">No credit card required • Free forever for students</p>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default DarkShowcase;
