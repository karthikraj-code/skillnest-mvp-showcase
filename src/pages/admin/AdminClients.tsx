import React from "react";
import { usePlatform } from "@/contexts/PlatformContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, Building, Globe, Mail, Star } from "lucide-react";

const AdminClients: React.FC = () => {
  const { clients } = usePlatform();

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold mb-2">
            <Briefcase className="w-3.5 h-3.5" /> Client Network
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
            Registered Client Organizations ({clients.length})
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Startups, academic labs, and enterprises recruiting verified student talent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {clients.map(c => (
            <Card key={c.id} className="shadow-card border-border/80 p-6 rounded-3xl space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={c.avatar}
                  alt={c.name}
                  className="w-12 h-12 rounded-2xl object-cover border border-border"
                />
                <div>
                  <h3 className="font-bold text-base text-foreground">{c.company}</h3>
                  <span className="text-[11px] text-muted-foreground">{c.organizationType} • {c.location}</span>
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {c.description}
              </p>

              <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                <span className="font-bold text-foreground">{c.projectsPosted} Projects Posted</span>
                <span className="font-semibold text-amber-500 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-500" /> {c.rating}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminClients;
