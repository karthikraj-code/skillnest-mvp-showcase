import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => (
  <section className="relative overflow-hidden gradient-hero">
    <div className="absolute inset-0 opacity-30">
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
    </div>
    <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32 text-center">
      <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
        <Sparkles className="h-4 w-4" /> Student-First Freelancing
      </div>
      <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
        Skill<span className="text-gradient">Nest</span>
      </h1>
      <p className="mt-4 font-display text-xl font-semibold text-primary sm:text-2xl">
        Learn → Practice → Earn
      </p>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
        A student-first freelance platform designed for beginners. Get real projects, earn real money, with mentor support every step of the way.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Button variant="hero" size="lg" asChild>
          <Link to="/login">
            Join as Student <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
        <Button variant="hero-outline" size="lg" asChild>
          <Link to="/login">Hire Student Talent</Link>
        </Button>
      </div>
    </div>
  </section>
);

export default HeroSection;
