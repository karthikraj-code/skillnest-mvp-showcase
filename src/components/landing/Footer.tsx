import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/AnimationUtils";

const Footer = () => (
  <footer className="relative border-t border-border bg-card/50 backdrop-blur-sm py-12">
    <ScrollReveal>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="inline-flex items-center gap-2 mb-4"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary shadow-glow">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">SkillNest</span>
        </motion.div>
        <p className="text-muted-foreground max-w-md mx-auto">
          Empowering students to learn, practice, and earn through real-world projects.
        </p>
        <div className="mt-6 flex justify-center gap-6 text-sm text-muted-foreground">
          {["About", "Blog", "Careers", "Contact"].map((link) => (
            <motion.a
              key={link}
              href="#"
              whileHover={{ y: -2, color: "hsl(225, 73%, 57%)" }}
              className="transition-colors hover:text-primary"
            >
              {link}
            </motion.a>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted-foreground/60">© 2026 SkillNest. All rights reserved.</p>
      </div>
    </ScrollReveal>
  </footer>
);

export default Footer;
