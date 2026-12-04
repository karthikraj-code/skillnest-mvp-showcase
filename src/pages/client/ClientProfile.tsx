import React, { useState } from "react";
import { usePlatform } from "@/contexts/PlatformContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Briefcase, Building, Globe, MapPin, Save, Star } from "lucide-react";
import { toast } from "sonner";

const ClientProfile: React.FC = () => {
  const { currentClient } = usePlatform();

  const [form, setForm] = useState({
    company: currentClient.company,
    name: currentClient.name,
    email: currentClient.email,
    website: currentClient.website,
    industry: currentClient.industry,
    location: currentClient.location,
    description: currentClient.description
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Organization profile updated successfully!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
            Organization Profile
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Manage your company branding, industry classification, and verified project history.
          </p>
        </div>

        <Card className="shadow-card border-border/80">
          <CardHeader className="pb-4 border-b border-border/50">
            <div className="flex items-center gap-4">
              <img
                src={currentClient.avatar}
                alt={currentClient.name}
                className="w-16 h-16 rounded-2xl object-cover border border-border"
              />
              <div>
                <CardTitle className="text-lg font-bold">{currentClient.company}</CardTitle>
                <CardDescription className="text-xs">
                  {currentClient.organizationType} • {currentClient.industry}
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Company Name</label>
                  <Input
                    value={form.company}
                    onChange={e => setForm({ ...form, company: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Primary Contact Person</label>
                  <Input
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Work Email</label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Website</label>
                  <Input
                    value={form.website}
                    onChange={e => setForm({ ...form, website: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Location</label>
                  <Input
                    value={form.location}
                    onChange={e => setForm({ ...form, location: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Company Overview & Missions</label>
                <Textarea
                  rows={4}
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="submit" className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs gap-1.5">
                  <Save className="w-4 h-4" /> Save Organization Profile
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ClientProfile;
