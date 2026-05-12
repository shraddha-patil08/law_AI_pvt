
'use client';

import React, { useState, useEffect } from 'react';
import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { 
  Paperclip, 
  Mic, 
  Send,
  Shield,
  Scale,
  BookOpen,
  Briefcase,
  Gavel
} from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function DashboardPage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen w-full bg-background text-foreground transition-colors duration-300">
        <DashboardSidebar />
        
        <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-10 relative overflow-hidden">
          
          <div className="w-full max-w-4xl space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Centered Welcome Message */}
            <div className="text-center">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                {t('dashboard.welcome')} <span className="text-primary italic">{t('dashboard.ready')}</span>
              </h2>
            </div>

            {/* Centered Input Area */}
            <div className="space-y-8">
              <div className="relative flex items-center bg-muted/30 border border-border rounded-2xl p-2 pl-6 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all duration-300 shadow-sm">
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('dashboard.placeholder')} 
                  className="flex-1 bg-transparent border-none outline-none focus:ring-0 py-4 text-foreground text-lg placeholder:text-muted-foreground font-light"
                />
                
                <div className="flex items-center gap-3 pr-2">
                  <button className="text-muted-foreground hover:text-primary transition-colors p-2">
                    <Paperclip className="size-5" />
                  </button>
                  <button className="text-muted-foreground hover:text-primary transition-colors p-2">
                    <Mic className="size-5" />
                  </button>
                  <button className="bg-primary hover:bg-primary/90 text-white rounded-xl h-11 w-11 flex items-center justify-center shadow-lg transition-all hover:scale-105 active:scale-95">
                    <Send className="size-5" />
                  </button>
                </div>
              </div>

              {/* Legal Domain Badges */}
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                {[
                  { name: t('domains.ipc'), icon: Shield },
                  { name: t('domains.family'), icon: Scale },
                  { name: t('domains.tax'), icon: BookOpen },
                  { name: t('domains.civil'), icon: Briefcase },
                  { name: t('domains.criminal'), icon: Gavel }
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
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
