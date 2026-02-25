import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, GraduationCap, Zap, Globe, Code, Palette, Camera, BarChart3, Rocket, Heart, Star, Briefcase, Music } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal, FloatingElement, MagneticButton } from "@/components/animations/AnimationUtils";

const HeroSection = () => (
  <section className="relative overflow-hidden min-h-[90vh] flex items-center">
    {/* Animated background */}
    <div className="absolute inset-0 gradient-hero animate-gradient-shift" style={{ backgroundSize: "400% 400%" }} />
    <div className="absolute inset-0 grid-pattern opacity-40" />

    {/* Floating orbs */}
    <FloatingElement duration={7} distance={30} className="absolute top-20 right-[15%] hidden lg:block">
      <div className="h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
    </FloatingElement>
    <FloatingElement duration={9} distance={25} delay={2} className="absolute bottom-20 left-[10%] hidden lg:block">
      <div className="h-48 w-48 rounded-full bg-secondary/5 blur-3xl" />
    </FloatingElement>
    <FloatingElement duration={5} distance={15} delay={1} className="absolute top-40 left-[20%] hidden lg:block">
      <div className="h-20 w-20 rounded-2xl glass flex items-center justify-center rotate-12 shadow-elevated">
        <GraduationCap className="h-8 w-8 text-primary/60" />
      </div>
    </FloatingElement>
    <FloatingElement duration={6} distance={18} delay={3} className="absolute bottom-32 right-[20%] hidden lg:block">
      <div className="h-16 w-16 rounded-xl glass flex items-center justify-center -rotate-6 shadow-elevated">
        <Zap className="h-6 w-6 text-secondary/60" />
      </div>
    </FloatingElement>
    <FloatingElement duration={8} distance={12} delay={4} className="absolute top-60 right-[35%] hidden lg:block">
      <div className="h-14 w-14 rounded-full glass flex items-center justify-center shadow-elevated">
        <Globe className="h-5 w-5 text-info/60" />
      </div>
    </FloatingElement>
    <FloatingElement duration={7} distance={20} delay={2} className="absolute top-28 left-[8%] hidden lg:block">
      <div className="h-14 w-14 rounded-2xl glass flex items-center justify-center rotate-6 shadow-elevated">
        <Code className="h-6 w-6 text-primary/50" />
      </div>
    </FloatingElement>
    <FloatingElement duration={9} distance={14} delay={5} className="absolute bottom-48 left-[30%] hidden lg:block">
      <div className="h-12 w-12 rounded-xl glass flex items-center justify-center -rotate-12 shadow-elevated">
        <Palette className="h-5 w-5 text-secondary/50" />
      </div>
    </FloatingElement>
    <FloatingElement duration={6} distance={22} delay={1.5} className="absolute top-72 right-[10%] hidden lg:block">
      <div className="h-16 w-16 rounded-2xl glass flex items-center justify-center rotate-3 shadow-elevated">
        <Camera className="h-6 w-6 text-info/50" />
      </div>
    </FloatingElement>
    <FloatingElement duration={10} distance={10} delay={3.5} className="absolute bottom-20 right-[40%] hidden lg:block">
      <div className="h-12 w-12 rounded-full glass flex items-center justify-center shadow-elevated">
        <BarChart3 className="h-5 w-5 text-primary/50" />
      </div>
    </FloatingElement>
    <FloatingElement duration={5.5} distance={16} delay={0.5} className="absolute top-16 right-[45%] hidden lg:block">
      <div className="h-10 w-10 rounded-lg glass flex items-center justify-center -rotate-8 shadow-elevated">
        <Rocket className="h-4 w-4 text-secondary/50" />
      </div>
    </FloatingElement>
    <FloatingElement duration={8} distance={18} delay={4.5} className="absolute bottom-60 left-[5%] hidden lg:block">
      <div className="h-14 w-14 rounded-xl glass flex items-center justify-center rotate-15 shadow-elevated">
        <Briefcase className="h-5 w-5 text-info/50" />
      </div>
    </FloatingElement>
    <FloatingElement duration={7.5} distance={13} delay={2.5} className="absolute top-48 left-[42%] hidden lg:block">
      <div className="h-10 w-10 rounded-full glass flex items-center justify-center shadow-elevated">
        <Star className="h-4 w-4 text-warning/50" />
      </div>
    </FloatingElement>

    <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32 text-center z-10">
      <ScrollReveal>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto inline-flex items-center gap-2 rounded-full glass px-5 py-2 text-sm font-medium text-primary mb-8"
        >
          <Sparkles className="h-4 w-4" />
          <span>Student-First Freelancing Platform</span>
          <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse" />
        </motion.div>
      </ScrollReveal>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-8xl"
      >
        Skill<span className="text-gradient">Nest</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-6 flex items-center justify-center gap-3"
      >
        {["Learn", "Practice", "Earn"].map((word, i) => (
          <motion.span
            key={word}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + i * 0.15, type: "spring", stiffness: 200 }}
            className="font-display text-xl font-semibold sm:text-2xl"
          >
            <span className={i === 0 ? "text-primary" : i === 1 ? "text-info" : "text-secondary"}>
              {word}
            </span>
            {i < 2 && <span className="ml-3 text-muted-foreground">→</span>}
          </motion.span>
        ))}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed"
      >
        A student-first freelance platform designed for beginners. Get real projects, earn real money, with mentor support every step of the way.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.3 }}
        className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
      >
        <MagneticButton>
          <Button variant="hero" size="lg" className="text-base px-8 py-6 rounded-2xl shadow-glow" asChild>
            <Link to="/login">
              Join as Student <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </MagneticButton>
        <MagneticButton>
          <Button variant="hero-outline" size="lg" className="text-base px-8 py-6 rounded-2xl" asChild>
            <Link to="/login">Hire Student Talent</Link>
          </Button>
        </MagneticButton>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.6 }}
        className="mt-16 mx-auto inline-flex glass rounded-2xl px-8 py-4 gap-8 sm:gap-12"
      >
        {[
          { value: "2K+", label: "Students" },
          { value: "500+", label: "Projects" },
          { value: "98%", label: "Success Rate" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-2xl font-bold text-gradient">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
