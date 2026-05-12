
"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Gavel, Scale, ExternalLink, Loader2, BookOpen, Clock, ShieldCheck } from "lucide-react";
import { retrieveJudgmentPrecedent, JudgmentPrecedentRetrievalOutput } from "@/ai/flows/judgment-precedent-retrieval-flow";

export default function ResearchPage() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<JudgmentPrecedentRetrievalOutput | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    try {
      const data = await retrieveJudgmentPrecedent({ query });
      setResults(data);
    } catch (error) {
      console.error("Research error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      <Navigation />
      
      {/* Search Header */}
      <div className="bg-card border-b border-border pt-12 pb-20">
        <div className="container mx-auto px-6 max-w-4xl text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            <Gavel className="size-3" /> Precedent Research AI
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight">Identify Relevant <span className="text-primary">Case Laws</span></h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
              Enter any legal scenario to find matching Supreme Court and High Court judgments.
            </p>
          </div>

          <form onSubmit={handleSearch} className="relative mt-12">
            <div className="flex gap-3 p-2 bg-background border border-border rounded-2xl shadow-2xl focus-within:border-primary/50 transition-all">
              <div className="flex-1 flex items-center px-4">
                <Search className="size-5 text-muted-foreground mr-3" />
                <Input 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g., Land acquisition compensation in tribal areas..."
                  className="border-none bg-transparent focus-visible:ring-0 text-lg h-12 p-0"
                />
              </div>
              <Button 
                type="submit" 
                className="bg-primary hover:bg-primary/90 h-12 px-8 rounded-xl"
                disabled={isLoading}
              >
                {isLoading ? <Loader2 className="size-5 animate-spin" /> : "Search Database"}
              </Button>
            </div>
          </form>
        </div>
      </div>

      <main className="container mx-auto px-6 max-w-5xl -mt-10">
        {!results && !isLoading && (
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Direct Citations", icon: Scale, desc: "Official citations from SC & HC records." },
              { title: "Smart Analysis", icon: BookOpen, desc: "Summaries focused on your specific query context." },
              { title: "Deep Linking", icon: ExternalLink, desc: "Direct access to full judgment transcripts." },
            ].map((box, i) => (
              <Card key={i} className="bg-card border-border hover:border-primary/20 transition-all text-center p-4">
                <CardContent className="pt-6 space-y-3">
                  <div className="size-10 rounded-full bg-secondary mx-auto flex items-center justify-center">
                    <box.icon className="size-5 text-highlight" />
                  </div>
                  <h3 className="font-bold">{box.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{box.desc}</p>
                </CardContent>
              </Card>
            </EPbox>
            ))}
          </div>
        )}

        {isLoading && (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse bg-muted/20 border-border">
                <CardContent className="h-40" />
              </Card>
            ))}
          </div>
        )}

        {results && (
          <div className="space-y-12 animate-fade-in-up">
            <section className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-border" />
                <h2 className="text-xl font-bold px-4">Research Summary</h2>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div className="p-6 rounded-2xl bg-secondary/20 border border-primary/10 text-lg font-light leading-relaxed">
                {results.explanation}
              </div>
            </section>

            <section className="space-y-6">
               <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-border" />
                <h2 className="text-xl font-bold px-4">Identified Judgments</h2>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div className="grid gap-6">
                {results.judgments.map((j, idx) => (
                  <Card key={idx} className="bg-card border-border hover:border-primary/30 transition-all group overflow-hidden">
                    <CardHeader className="border-b border-border/50 bg-muted/20">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <CardTitle className="text-xl group-hover:text-primary transition-colors">{j.title}</CardTitle>
                          <CardDescription className="flex items-center gap-2">
                            <Badge variant="outline" className="bg-background">{j.court}</Badge>
                            <span className="text-highlight font-mono text-xs">{j.citation}</span>
                          </CardDescription>
                        </div>
                        {j.link && (
                          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary" asChild>
                            <a href={j.link} target="_blank" rel="noopener noreferrer"><ExternalLink className="size-5" /></a>
                          </Button>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="flex gap-4">
                         <div className="hidden sm:flex size-10 rounded-full bg-secondary flex-shrink-0 items-center justify-center">
                            <ShieldCheck className="size-5 text-primary" />
                         </div>
                         <p className="text-muted-foreground leading-relaxed font-light">{j.summary}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
