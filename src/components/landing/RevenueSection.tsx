import { Percent, Crown, Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const revenueStreams = [
  { icon: Percent, title: "Platform Commission", value: "10%", description: "On every completed project transaction" },
  { icon: Crown, title: "Premium Student Plan", value: "₹299/mo", description: "Priority matching, mentor access, profile boost" },
  { icon: Building2, title: "Business Hiring Fee", value: "5%", description: "One-time fee per successful hire" },
];

const RevenueSection = () => (
  <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
    <div className="text-center mb-12">
      <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">Revenue Model</h2>
      <p className="mt-3 text-muted-foreground">Transparent and sustainable pricing</p>
    </div>
    <div className="grid gap-6 md:grid-cols-3">
      {revenueStreams.map((r) => (
        <Card key={r.title} className="text-center shadow-card border-border">
          <CardContent className="p-6">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
              <r.icon className="h-6 w-6 text-accent-foreground" />
            </div>
            <p className="font-display text-3xl font-bold text-gradient">{r.value}</p>
            <h3 className="mt-2 font-display text-base font-semibold text-foreground">{r.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{r.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  </section>
);

export default RevenueSection;
