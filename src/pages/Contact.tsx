import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Mail, MessageSquare, Send, CheckCircle2, Sparkles } from "lucide-react";
import { toast } from "sonner";

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", affiliation: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please complete all required fields");
      return;
    }
    setSubmitted(true);
    toast.success("Research inquiry submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
            Get in Touch
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-foreground">
            Academic Collaboration & Inquiries
          </h1>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            Interested in the hybrid quantum–classical student verification algorithms, dataset collaboration, or platform deployment?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-6 md:col-span-1">
            <div className="p-5 rounded-2xl bg-card border border-border shadow-card space-y-2">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-fit">
                <Mail className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-foreground">Research Office</h4>
              <p className="text-xs text-muted-foreground">research@skillnest-qml.edu</p>
              <p className="text-xs text-muted-foreground">capstone-lab@skillnest.org</p>
            </div>

            <div className="p-5 rounded-2xl bg-card border border-border shadow-card space-y-2">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 w-fit">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-foreground">Community & Discord</h4>
              <p className="text-xs text-muted-foreground">Join our QML & Student AI Freelancing discussion channel.</p>
            </div>
          </div>

          <Card className="md:col-span-2 shadow-card border-border/80">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Send a Message</CardTitle>
              <CardDescription className="text-xs">We typically respond to academic and platform inquiries within 24 hours.</CardDescription>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-foreground">Inquiry Received</h3>
                  <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                    Thank you, {form.name}. Our research team will review your message regarding the QML student platform.
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>Send Another Message</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">Full Name *</label>
                      <Input
                        placeholder="Dr. Rajesh Kumar"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">Email Address *</label>
                      <Input
                        type="email"
                        placeholder="rajesh@university.ac.in"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Institutional Affiliation / Organization</label>
                    <Input
                      placeholder="e.g. Department of CSE, IIT / Startup Founder"
                      value={form.affiliation}
                      onChange={e => setForm({ ...form, affiliation: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Message / Collaboration Proposal *</label>
                    <Textarea
                      rows={4}
                      placeholder="Describe your research question or project integration requirement..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full rounded-xl bg-primary text-white">
                    <Send className="w-4 h-4 mr-2" /> Send Research Inquiry
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
