
"use client";

import { 
  Scale, 
  Gavel, 
  Shield, 
  Globe, 
  CheckCircle2, 
  Languages, 
  Users,
  Paperclip,
  Mic,
  Send,
  BookOpen,
  Briefcase,
  Sun,
  Moon,
  ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useState, useEffect } from "react";
import { AuthModals } from "@/components/AuthModals";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

export default function LandingPage() {
  const [isFocused, setIsFocused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [language, setLanguage] = useState("English");

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('light', savedTheme === 'light');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('light', newTheme === 'light');
  };

  const heroImage = PlaceHolderImages.find(img => img.id === "hero-legal");

  if (!mounted) {
    return null;
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Fixed Background Image */}
      <div className="fixed inset-0 z-[-1] opacity-20">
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
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border/50 py-4 shadow-2xl">
        <div className="container mx-auto px-8 md:px-32 lg:px-48 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <Scale className="size-8 text-primary group-hover:rotate-12 transition-transform" />
            <h1 className="text-2xl font-bold tracking-tight">Nyay<span className="text-primary">Sathi</span></h1>
          </Link>
          
          <nav className="hidden md:flex items-center gap-10">
            <Link href="#about" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">About Us</Link>
            <Link href="#features" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">How it Works?</Link>
          </nav>

          <div className="flex items-center gap-4">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 rounded-xl text-muted-foreground hover:text-primary transition-colors h-10">
                  <Languages className="size-5" />
                  <span className="text-sm font-semibold hidden sm:inline">{language}</span>
                  <ChevronDown className="size-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem onClick={() => setLanguage("English")}>English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("Marathi")}>Marathi</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("Hindi")}>Hindi</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full hover:bg-muted"
            >
              {theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </Button>
            <Button 
              suppressHydrationWarning
              variant="default" 
              className="bg-primary hover:bg-primary/90 text-white shadow-lg px-8 rounded-xl font-bold" 
              onClick={() => setIsAuthOpen(true)}
            >
              Login
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center">
        <div className="container mx-auto px-8 md:px-32 lg:px-48 pt-24 pb-12 flex flex-col items-center">
          <div className="max-w-4xl w-full text-center space-y-12">
            <div className="space-y-6 animate-fade-in-up">
              <h2 className="text-5xl md:text-7xl font-bold leading-tight tracking-tighter">
                Justice within <span className="text-primary italic">reach</span>.
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
                Experience Indian law through advanced AI. Multilingual guidance, 
                precedent research, and document summaries for every citizen.
              </p>
              
              {/* Animated Glowing Query Box */}
              <div className="pt-10 w-full max-w-3xl mx-auto space-y-8">
                <div className="glow-border-wrapper rounded-[2.5rem] shadow-2xl">
                  <div className="glow-content p-4 md:p-6 rounded-[2.5rem]">
                    <div className="relative flex items-center bg-background border border-border rounded-full p-2 pl-6 shadow-inner group transition-all duration-500 overflow-hidden">
                      
                      {/* Animated Light Lines on Focus */}
                      {isFocused && (
                        <>
                          <div className="absolute inset-0 rounded-full border border-zinc-500/30 pointer-events-none z-10 animate-light-1" />
                          <div className="absolute inset-0 rounded-full border border-zinc-500/30 pointer-events-none z-10 animate-light-2" />
                        </>
                      )}

                      <input 
                        suppressHydrationWarning
                        type="text" 
                        placeholder="Type your legal query...." 
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        className="flex-1 bg-transparent border-none outline-none focus:ring-0 py-3 text-foreground text-base md:text-lg placeholder:text-muted-foreground font-light z-20"
                      />
                      
                      <div className="flex items-center gap-3 pr-2 z-20">
                        <button suppressHydrationWarning className="text-muted-foreground hover:text-primary transition-colors">
                          <Paperclip className="size-5 md:size-6" />
                        </button>
                        <button suppressHydrationWarning className="text-muted-foreground hover:text-primary transition-colors">
                          <Mic className="size-5 md:size-6" />
                        </button>
                        <button suppressHydrationWarning className="bg-primary hover:bg-primary/90 text-white rounded-full h-10 w-10 flex items-center justify-center shadow-lg transition-all hover:scale-105 active:scale-95">
                          <Send className="size-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Legal Domain Badges */}
                <div className="flex flex-wrap justify-center gap-3 md:gap-4 animate-fade-in-up delay-200">
                  {[
                    { name: "IPC Expert", icon: Shield },
                    { name: "Family Law", icon: Scale },
                    { name: "Tax Codes", icon: BookOpen },
                    { name: "Civil Law", icon: Briefcase },
                    { name: "Criminal", icon: Gavel }
                  ].map((domain, i) => (
                    <div 
                      key={i} 
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border hover:border-primary/40 hover:bg-muted/80 transition-all cursor-pointer group shadow-sm"
                    >
                      <domain.icon className="size-3.5 text-primary group-hover:scale-110 transition-transform" />
                      <span className="text-[10px] md:text-xs text-muted-foreground font-medium group-hover:text-foreground transition-colors uppercase tracking-wider">
                        {domain.name}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-sm text-muted-foreground font-light text-center">
                  Free to use. Your conversations are private.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section id="about" className="w-full bg-muted/50 py-24 mt-24 border-y border-border/50">
          <div className="container mx-auto px-8 md:px-32 lg:px-48">
            <div className="text-center space-y-4 mb-16">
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
                  className="p-8 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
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

        {/* Features Section */}
        <section id="features" className="container mx-auto px-8 md:px-32 lg:px-48 mt-32 text-center space-y-16 w-full">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">What You Can Do with NyaySathi</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-light text-lg">Empowering citizens with technology. All accessible in your own language.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { 
                title: "AI Legal Chat", 
                desc: "Chat with AI for instant legal advice in simple language, covering all major Indian acts.", 
                icon: Shield
              },
              { 
                title: "Multi Language", 
                desc: "Navigate the law in Marathi, Hindi, or English. Supports natural speech input.", 
                icon: Languages
              },
              { 
                title: "Voice Output", 
                desc: "Listen to legal guidance with clear text-to-speech for better accessibility and understanding.", 
                icon: CheckCircle2
              },
              { 
                title: "Case Laws & Lawyers", 
                desc: "Access a library of judgments and connect with verified legal professionals near you.", 
                icon: Users
              }
            ].map((feature, i) => (
              <div 
                key={i} 
                className="p-10 rounded-3xl bg-card border border-border hover:border-primary/30 hover:shadow-[0_20px_40px_-15px_rgba(172,76,39,0.15)] hover:-translate-y-2 transition-all duration-300 group text-left flex flex-col items-start gap-4"
              >
                <div className={`size-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform`}>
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

        {/* How it Works Section */}
        <section id="how-it-works" className="w-full bg-muted/50 py-24 mt-32 border-y border-border/50">
          <div className="container mx-auto px-8 md:px-32 lg:px-48 text-center space-y-16">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">How it Works?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto font-light text-lg">Simple steps to access the legal support you need.</p>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Inquire", desc: "Present your query or upload a legal document.", icon: Shield },
                { step: "02", title: "Process", desc: "AI analyzes Indian laws and case precedents.", icon: Gavel },
                { step: "03", title: "Translate", desc: "Insights are translated into your mother tongue.", icon: Globe },
                { step: "04", title: "Resolve", desc: "Receive clear guidance for your next steps.", icon: CheckCircle2 }
              ].map((item, i) => (
                <div 
                  key={i} 
                  className="p-8 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group text-left relative overflow-hidden"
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
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-8 md:px-32 lg:px-48 mt-32 mb-12 text-center space-y-8 w-full">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">Have a Legal Query? <span className="text-primary italic">Ask for Free.</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-light text-lg leading-relaxed">
              Don't let legal complexities hold you back. Our AI is trained on Indian laws to provide you with clear, 
              concise answers instantly. Get the guidance you need without the heavy consultation fees.
              We are dedicated to making justice accessible for everyone, anywhere.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              suppressHydrationWarning
              variant="outline" 
              size="lg" 
              className="border-primary/50 text-primary hover:bg-primary/10 px-10 h-14 rounded-2xl font-bold text-lg w-full sm:w-auto"
              onClick={() => setIsAuthOpen(true)}
            >
              Ask a Sample Question
            </Button>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-muted/50 border-t border-border mt-40 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto px-8 md:px-32 lg:px-48 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Scale className="size-8 text-primary" />
                <span className="text-2xl font-bold">Nyay<span className="text-primary">Sathi</span></span>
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
          
          <div className="mt-20 pt-10 text-center">
            <div className="mx-auto max-w-6xl h-px bg-border mb-10" />
            <p className="text-sm text-muted-foreground font-light">
              © 2026 NyaySathi. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Auth System */}
      <AuthModals isOpen={isAuthOpen} onOpenChange={setIsAuthOpen} />
    </div>
  );
}
