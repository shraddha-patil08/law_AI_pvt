
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Scale, Gavel, Shield, ArrowRight, BookOpen, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/chat?q=${encodeURIComponent(query)}`);
    }
  };

  const heroImage = PlaceHolderImages.find(img => img.id === "hero-legal");

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="fixed inset-0 z-[-1] opacity-30 pointer-events-none"
        style={{
          transform: `translateY(${isScrolled ? '-20px' : '0px'})`,
          transition: 'transform 1s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {heroImage && (
          <Image 
            src={heroImage.imageUrl} 
            alt="NyaySathi Legal Background" 
            fill 
            className="object-cover"
            priority
            data-ai-hint="legal justice"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      {/* Header */}
      <header className="container mx-auto px-6 py-8 flex justify-between items-center z-10 relative">
        <div className="flex items-center gap-2">
          <Scale className="size-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Nyay<span className="text-primary">Sathi</span></h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">About Us</Link>
          <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Features</Link>
          <Link href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">How it Works?</Link>
        </nav>

        <div className="flex gap-4">
          <Button variant="default" className="bg-primary hover:bg-primary/90 text-white shadow-lg px-8 rounded-xl" onClick={() => router.push('/chat')}>
            Login
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-6 pt-20 pb-32">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div id="about" className="space-y-4 animate-fade-in-up">
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              Justice within <span className="text-primary italic">reach</span>.
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
              Experience Indian law through advanced AI. Multilingual guidance, 
              precedent research, and document summaries for every citizen.
            </p>
          </div>

          {/* Hero Input Box */}
          <div className="relative max-w-2xl mx-auto group animate-fade-in-up [animation-delay:200ms]">
            <form onSubmit={handleSearch} className="relative z-10">
              <div className="flex items-center p-2 rounded-2xl bg-muted/40 backdrop-blur-xl border border-border group-focus-within:border-primary/50 transition-all duration-500 shadow-2xl">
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
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-700 -z-10" />
            
            <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/50 border border-border"><Shield className="size-3.5" /> IPC Expert</span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/50 border border-border"><Scale className="size-3.5" /> Family Law</span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/50 border border-border"><BookOpen className="size-3.5" /> Tax Codes</span>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div id="features" className="grid md:grid-cols-3 gap-8 mt-40">
          {[
            {
              title: "AI Legal Research",
              desc: "Deep search into Supreme & High Court precedents using contextual reasoning.",
              icon: Gavel,
              delay: "300ms"
            },
            {
              title: "Multilingual AI",
              desc: "Instant legal advice in Hindi, Marathi, and English with voice output support.",
              icon: Globe,
              delay: "400ms"
            },
            {
              title: "Smart OCR Scanner",
              desc: "Upload complex legal documents and get clear entity-based summaries instantly.",
              icon: FileText,
              delay: "500ms"
            }
          ].map((feature, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-3xl bg-muted/20 border border-border hover:border-primary/30 transition-all group animate-fade-in-up"
              style={{ animationDelay: feature.delay }}
            >
              <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="size-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed font-light">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* How it Works Section */}
        <div id="how-it-works" className="mt-40 text-center space-y-12 animate-fade-in-up">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold">How it Works?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-light">Simple steps to resolve your legal inquiries efficiently.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { step: "01", title: "Inquire", desc: "Ask your question in your preferred language." },
              { step: "02", title: "Analyze", desc: "Our AI processes IPC, Family, and Tax laws." },
              { step: "03", title: "Research", desc: "Relevant judgments are retrieved from database." },
              { step: "04", title: "Guidance", desc: "Get clear, actionable legal advice instantly." }
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-secondary/20 border border-border text-left relative overflow-hidden group">
                <span className="absolute top-4 right-4 text-4xl font-black text-primary/5 group-hover:text-primary/10 transition-colors">{item.step}</span>
                <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-muted/30 border-t border-border mt-40">
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Left Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Scale className="size-6 text-primary" />
                <span className="text-xl font-bold">Nyay<span className="text-primary">Sathi</span></span>
              </div>
              <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-xs">
                Understand the law without paying for a lawyer. Empowering citizens with instant AI-driven legal guidance.
              </p>
            </div>

            {/* Middle Column */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-widest text-primary">Navigate:</h4>
              <nav className="flex flex-col gap-2">
                <Link href="#about" className="text-muted-foreground hover:text-primary transition-colors text-sm">About us</Link>
                <Link href="#features" className="text-muted-foreground hover:text-primary transition-colors text-sm">Features</Link>
                <Link href="#how-it-works" className="text-muted-foreground hover:text-primary transition-colors text-sm">How it works?</Link>
              </nav>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-widest text-primary">Legal</h4>
              <nav className="flex flex-col gap-2">
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Privacy Policy</Link>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Terms of Service</Link>
              </nav>
            </div>
          </div>
          
          <div className="border-t border-border mt-16 pt-8 text-center">
            <p className="text-xs text-muted-foreground font-light">
              © 2026 NyaySathi. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const FileText = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </svg>
);
