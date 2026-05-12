
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Scale, 
  Gavel, 
  Shield, 
  ArrowRight, 
  BookOpen, 
  Globe, 
  FileText, 
  CheckCircle2, 
  MessageSquare, 
  Languages, 
  Volume2, 
  Users 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/chat?q=${encodeURIComponent(query)}`);
    }
  };

  const heroImage = PlaceHolderImages.find(img => img.id === "hero-legal");

  return (
    <div className="relative min-h-screen bg-background">
      {/* Fixed Background Image */}
      <div className="fixed inset-0 z-[-1] opacity-20">
        {heroImage && (
          <Image 
            src={heroImage.imageUrl} 
            alt="NyaySathi Legal Background" 
            fill 
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full bg-black border-b border-border/50 py-4 shadow-2xl">
        <div className="container mx-auto px-8 md:px-24 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <Scale className="size-8 text-primary group-hover:rotate-12 transition-transform" />
            <h1 className="text-2xl font-bold tracking-tight text-white">Nyay<span className="text-primary">Sathi</span></h1>
          </Link>
          
          <nav className="hidden md:flex items-center gap-10">
            <Link href="#about" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">About Us</Link>
            <Link href="#features" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">How it Works?</Link>
          </nav>

          <div className="flex gap-4">
            <Button 
              variant="default" 
              className="bg-primary hover:bg-primary/90 text-white shadow-lg px-8 rounded-xl font-bold" 
              onClick={() => router.push('/chat')}
            >
              Login
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center">
        <div className="container mx-auto px-8 md:px-24 pt-24 pb-12 flex flex-col items-center">
          <div className="max-w-4xl w-full text-center space-y-12">
            <div id="about" className="space-y-6 animate-fade-in-up">
              <h2 className="text-5xl md:text-7xl font-bold leading-tight tracking-tighter">
                Justice within <span className="text-primary italic">reach</span>.
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
                Experience Indian law through advanced AI. Multilingual guidance, 
                precedent research, and document summaries for every citizen.
              </p>
            </div>

            {/* Hero Input Box */}
            <div className="relative max-w-2xl mx-auto w-full group animate-fade-in-up [animation-delay:200ms]">
              <form onSubmit={handleSearch} className="relative z-10">
                <div className="flex items-center p-2 rounded-2xl bg-muted/60 backdrop-blur-xl border border-border group-focus-within:border-primary/50 group-focus-within:ring-4 group-focus-within:ring-primary/10 transition-all duration-500 shadow-2xl">
                  <div className="p-3 text-muted-foreground">
                    <Globe className="size-5 group-focus-within:text-primary transition-colors" />
                  </div>
                  <Input 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask any legal question (English, Hindi, Marathi)..."
                    className="border-none bg-transparent focus-visible:ring-0 text-lg h-14"
                  />
                  <Button 
                    type="submit"
                    size="icon" 
                    className="bg-primary hover:bg-primary/90 size-12 rounded-xl flex-shrink-0 group-focus-within:scale-105 transition-transform"
                  >
                    <ArrowRight className="size-5" />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* About Section - Full-width highlight */}
        <section className="w-full bg-zinc-900/50 py-24 mt-24 border-y border-border/50">
          <div className="container mx-auto px-8 md:px-24">
            <div className="text-center space-y-4 mb-16 animate-fade-in-up">
              <h2 className="text-4xl font-bold tracking-tight">Covers Every Area of Indian Law</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto font-light text-lg leading-relaxed">
                Whether you're a citizen with a tenant dispute, a startup checking GST compliance, or a lawyer cross-referencing case law, just ask.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "All major acts", desc: "Criminal, Tax, IPC, Family", icon: Scale },
                { title: "Real case reference", desc: "High court judgements", icon: Gavel },
                { title: "Free use", desc: "Use it anytime, anywhere freely", icon: Shield },
                { title: "Multilingual", desc: "Guidance in Marathi, Hindi & English", icon: Globe }
              ].map((card, i) => (
                <div 
                  key={i} 
                  className="p-8 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer animate-fade-in-up"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                    <card.icon className="size-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="font-bold text-lg mb-2">{card.title}</h4>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section - 2x2 Grid */}
        <section id="features" className="container mx-auto px-8 md:px-24 mt-32 text-center space-y-16 w-full animate-fade-in-up">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">What You Can Do with NyaySathi</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-light text-lg">All included free. From chat to document OCR to voice output.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { 
                title: "AI Legal Chat", 
                desc: "Chat with AI for instant legal advice in simple language. Navigate complex IPC codes with ease.", 
                icon: MessageSquare,
                bg: "bg-primary/10"
              },
              { 
                title: "Multi Language", 
                desc: "Supports Marathi, English, Hindi – speak naturally in your mother tongue for clear understanding.", 
                icon: Languages,
                bg: "bg-primary/10"
              },
              { 
                title: "Voice Output", 
                desc: "Listen to answers with clear text-to-speech, ensuring accessibility for all citizens.", 
                icon: Volume2,
                bg: "bg-primary/10"
              },
              { 
                title: "Case Laws & Lawyers", 
                desc: "Access verified judgments from High Courts and connect with legal experts in your area.", 
                icon: Users,
                bg: "bg-primary/10"
              }
            ].map((feature, i) => (
              <div 
                key={i} 
                className="p-10 rounded-3xl bg-card border border-border hover:border-primary/30 hover:shadow-[0_20px_40px_-15px_rgba(172,76,39,0.15)] hover:-translate-y-2 transition-all duration-300 group text-left flex flex-col items-start gap-4"
              >
                <div className={`size-14 rounded-2xl ${feature.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <feature.icon className="size-7 text-primary" />
                </div>
                <div className="space-y-3">
                  <h4 className="font-bold text-2xl tracking-tight">{feature.title}</h4>
                  <p className="text-muted-foreground leading-relaxed font-light text-lg">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How it Works Section - Updated to match card style */}
        <div id="how-it-works" className="container mx-auto px-8 md:px-24 mt-32 text-center space-y-16 w-full animate-fade-in-up">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">How it Works?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-light text-lg">Simple steps to resolve your legal inquiries efficiently.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Inquire", desc: "Ask your question in your preferred language.", icon: MessageSquare },
              { step: "02", title: "Analyze", desc: "Our AI processes IPC, Family, and Tax laws.", icon: Shield },
              { step: "03", title: "Research", desc: "Relevant judgments are retrieved from database.", icon: Gavel },
              { step: "04", title: "Guidance", desc: "Get clear, actionable legal advice instantly.", icon: CheckCircle2 }
            ].map((item, i) => (
              <div 
                key={i} 
                className="p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group text-left relative overflow-hidden"
              >
                <span className="absolute top-4 right-4 text-5xl font-black text-primary/5 group-hover:text-primary/10 transition-colors">{item.step}</span>
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <item.icon className="size-6 text-primary" />
                </div>
                <h4 className="font-bold text-xl mb-3 tracking-tight">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* New CTA Section */}
        <section className="container mx-auto px-8 md:px-24 mt-32 mb-12 text-center space-y-8 w-full animate-fade-in-up">
          <h2 className="text-4xl font-bold tracking-tight">Have a Legal Query? <span className="text-primary italic">Ask for Free.</span></h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white px-10 h-14 rounded-2xl font-bold text-lg shadow-xl w-full sm:w-auto"
              onClick={() => router.push('/chat')}
            >
              Start Free
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-primary/50 text-primary hover:bg-primary/10 px-10 h-14 rounded-2xl font-bold text-lg w-full sm:w-auto"
              onClick={() => router.push('/chat?q=What are my rights as a tenant in India?')}
            >
              Ask a Sample Question
            </Button>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-black border-t border-border mt-40 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)]">
        <div className="container mx-auto px-8 md:px-24 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Scale className="size-8 text-primary" />
                <span className="text-2xl font-bold text-white">Nyay<span className="text-primary">Sathi</span></span>
              </div>
              <p className="text-muted-foreground text-base font-light leading-relaxed max-w-xs">
                Understand the law without paying for a lawyer. Empowering citizens with instant AI-driven legal guidance.
              </p>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold text-sm uppercase tracking-[0.2em] text-primary">Navigate:</h4>
              <nav className="flex flex-col gap-4">
                <Link href="#about" className="text-muted-foreground hover:text-primary transition-colors text-base">About us</Link>
                <Link href="#features" className="text-muted-foreground hover:text-primary transition-colors text-base">Features</Link>
                <Link href="#how-it-works" className="text-muted-foreground hover:text-primary transition-colors text-base">How it works?</Link>
              </nav>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold text-sm uppercase tracking-[0.2em] text-primary">Legal</h4>
              <nav className="flex flex-col gap-4">
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-base">Privacy Policy</Link>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-base">Terms of Service</Link>
              </nav>
            </div>
          </div>
          
          <div className="border-t border-border/50 mt-20 pt-10 text-center">
            <p className="text-sm text-muted-foreground font-light">
              © 2026 NyaySathi. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
