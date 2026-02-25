import { GraduationCap } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card py-10">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
      <div className="flex items-center justify-center gap-2 mb-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
          <GraduationCap className="h-4 w-4 text-primary-foreground" />
        </div>
        <span className="font-display text-lg font-bold text-foreground">SkillNest</span>
      </div>
      <p className="text-sm text-muted-foreground">
        Empowering students to learn, practice, and earn through real-world projects.
      </p>
      <p className="mt-4 text-xs text-muted-foreground">© 2026 SkillNest. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
