
"use client";

import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Scale, 
  Search, 
  Shield, 
  FileText, 
  MapPin, 
  Clock, 
  TrendingUp,
  ArrowUpRight,
  Plus
} from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const stats = [
    { label: "Research Queries", value: "3", icon: Search, color: "text-blue-400" },
    { label: "Documents Scanned", value: "12", icon: FileText, color: "text-amber-400" },
    { label: "Judgments Saved", value: "45", icon: Shield, color: "text-primary" },
    { label: "Database Coverage", value: "99%", icon: TrendingUp, color: "text-emerald-400" },
  ];

  const recentResearch = [
    { title: "Property Dispute (Section 44)", time: "2 hours ago", status: "Resolved" },
    { title: "Tax Filing Guidance for Startups", time: "1 day ago", status: "In Progress" },
    { title: "Child Custody Precedents", time: "3 days ago", status: "Archived" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <Navigation />
      
      <main className="container mx-auto px-6 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold mb-2">Legal <span className="text-primary">Dashboard</span></h1>
            <p className="text-muted-foreground">Welcome back. Your legal portal is active.</p>
          </div>
          <div className="flex gap-4">
            <Link href="/research">
              <Button className="bg-primary hover:bg-primary/90 text-white shadow-xl flex items-center gap-2">
                <Plus className="size-4" /> New Research
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <Card key={idx} className="bg-muted/30 border-border hover:border-primary/30 transition-all">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2 rounded-lg bg-secondary/50 ${stat.color}`}>
                    <stat.icon className="size-5" />
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">LIVE</span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold tracking-tight">{stat.value}</h3>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="bg-muted/20 border-border">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent Research Inquiries</CardTitle>
                  <CardDescription>Track your active and previous research workflows.</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">View All</Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentResearch.map((query, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors border border-border/50">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-full bg-background border border-border">
                        <Clock className="size-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{query.title}</p>
                        <p className="text-xs text-muted-foreground">{query.time}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${
                      query.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-400' : 
                      query.status === 'In Progress' ? 'bg-amber-500/10 text-amber-400' : 
                      'bg-muted text-muted-foreground'
                    }`}>
                      {query.status}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="rust-gradient text-white border-none shadow-2xl">
                <CardContent className="pt-8 pb-10 space-y-4">
                  <div className="size-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Shield className="size-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Research Vault</h3>
                    <p className="text-white/70 text-sm font-light leading-relaxed">Access your saved Supreme Court and High Court precedents securely.</p>
                  </div>
                  <Button variant="secondary" className="bg-white/10 hover:bg-white/20 border-none text-white w-full">
                    Enter Vault <ArrowUpRight className="ml-2 size-4" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-muted/40 border-border flex flex-col justify-center">
                <CardContent className="pt-8 text-center space-y-4">
                  <div className="size-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="size-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Nearby Advocates</h3>
                    <p className="text-muted-foreground text-sm">Find 12 legal professionals within 5km radius of your location.</p>
                  </div>
                  <Link href="/lawyers">
                    <Button variant="outline" className="w-full">Open Map</Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            <Card className="bg-muted/30 border-border">
              <CardHeader>
                <CardTitle className="text-lg">Specialized Tools</CardTitle>
                <CardDescription>Shortcut to AI modules.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "IPC Guide", icon: Scale, href: "/research" },
                  { name: "Tax Context AI", icon: TrendingUp, href: "/research" },
                  { name: "Scanner Tool", icon: FileText, href: "/scanner" },
                  { name: "Precedent Search", icon: Search, href: "/research" },
                ].map((tool, idx) => (
                  <Button key={idx} variant="ghost" className="w-full justify-start gap-3 hover:bg-secondary/50" asChild>
                    <Link href={tool.href}>
                      <tool.icon className="size-4 text-highlight" />
                      <span>{tool.name}</span>
                    </Link>
                  </Button>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-muted/30 border-border overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Scale className="size-24 rotate-12" />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">Compliance Alert</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                  <Shield className="size-5 flex-shrink-0 mt-0.5" />
                  <p className="text-xs leading-relaxed font-medium">
                    New amendment in Section 138 of the Negotiable Instruments Act affects pending disputes.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
