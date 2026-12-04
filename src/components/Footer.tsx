import React from "react";
import { Link } from "react-router-dom";
import { Atom, Github, BookOpen, ShieldCheck, Heart } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border bg-card/60 text-muted-foreground pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1 */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                <Atom className="h-4 w-4" />
              </div>
              <span className="font-display font-bold text-lg text-foreground">SkillNest</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Hybrid Quantum–Classical Learning-Based Intelligent Student Freelancing Platform for Skill Verification and Project Recommendation.
            </p>
            <div className="flex items-center gap-2 pt-2 text-xs">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" /> AI Verified Talent
              </span>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">Platform Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/about" className="hover:text-primary transition-colors">About & Research Motivation</Link></li>
              <li><Link to="/how-it-works" className="hover:text-primary transition-colors">20-Step Pipeline Architecture</Link></li>
              <li><Link to="/student/dashboard" className="hover:text-primary transition-colors">Student Verified Dashboard</Link></li>
              <li><Link to="/student/screening" className="hover:text-primary transition-colors">AI Technical Screening</Link></li>
              <li><Link to="/client/dashboard" className="hover:text-primary transition-colors">Client Project Manager</Link></li>
              <li><Link to="/client/projects/create" className="hover:text-primary transition-colors">GenAI Project Analyzer</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">Research & QML Methods</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/admin/clusters" className="hover:text-primary transition-colors">ZZ Feature Map & QML Clusters</Link></li>
              <li><Link to="/admin/recommendations" className="hover:text-primary transition-colors">Fidelity Kernel Recommendation</Link></li>
              <li><Link to="/admin/evaluation" className="hover:text-primary transition-colors">IEEE Evaluation Benchmark</Link></li>
              <li><Link to="/admin/screenings" className="hover:text-primary transition-colors">Screening Agreement & Recall</Link></li>
              <li><Link to="/student/skills" className="hover:text-primary transition-colors">40-D Skill Vector Taxonomy</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">Academic Project Notice</h4>
            <p className="text-xs leading-relaxed text-muted-foreground mb-3">
              Developed as a capstone research demonstration for solving cold-start and skill-trust challenges in student freelancing through Generative AI and Quantum Kernel Spectral Clustering.
            </p>
            <div className="flex items-center gap-3">
              <Link to="/about" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> Read Paper Summary
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs gap-3">
          <p>© 2025–2026 SkillNest Platform. All research algorithms and simulation models active.</p>
          <div className="flex items-center gap-4">
            <Link to="/how-it-works" className="hover:underline">Methodology</Link>
            <Link to="/admin/evaluation" className="hover:underline">Experimental Results</Link>
            <Link to="/contact" className="hover:underline">Research Inquiries</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
