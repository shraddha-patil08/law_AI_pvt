'use client';

import React, { useState, useEffect, useRef } from 'react';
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
  Gavel,
  Loader2,
  User,
  Copy,
  Volume2,
  VolumeX,
  Check
} from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useChat } from "@/context/chat-context";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { aiLegalChatGuidance } from '@/ai/flows/ai-legal-chat-guidance-flow';
import { useToast } from "@/hooks/use-toast";

export default function DashboardPage() {
  const { t, language } = useLanguage();
  const { messages, addMessage, isLoading, setIsLoading } = useChat();
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  // Handle canceling speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSendMessage = async () => {
    if (!query.trim() || isLoading) return;

    const userQuery = query.trim();
    setQuery("");
    
    addMessage(userQuery, 'user');
    setIsLoading(true);

    try {
      // Force response in the website's current selected language
      const response = await aiLegalChatGuidance({
        query: userQuery,
        language: language as 'English' | 'Marathi' | 'Hindi'
      });

      addMessage(response.legalAdvice, 'assistant');
    } catch (error) {
      addMessage("I apologize, but I encountered an error processing your request. Please try again.", 'assistant');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      toast({
        description: "Copied to clipboard",
      });
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleSpeak = (text: string, msgId: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      toast({
        variant: "destructive",
        description: "Text-to-speech is not supported in your browser.",
      });
      return;
    }

    // If already speaking this message, stop it
    if (speakingMsgId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Map language to BCP 47 codes
    const langCodes: Record<string, string> = {
      'English': 'en-IN',
      'Hindi': 'hi-IN',
      'Marathi': 'mr-IN'
    };
    
    utterance.lang = langCodes[language] || 'en-IN';
    
    // Try to find a matching voice
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith(utterance.lang));
    if (voice) utterance.voice = voice;

    // Track speech state
    utterance.onstart = () => setSpeakingMsgId(msgId);
    utterance.onend = () => setSpeakingMsgId(null);
    utterance.onerror = () => setSpeakingMsgId(null);

    window.speechSynthesis.speak(utterance);
  };

  if (!mounted) return null;

  const isChatStarted = messages.length > 0;

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen w-full bg-background text-foreground transition-colors duration-300">
        <DashboardSidebar />
        
        <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
          
          {/* Messages Area */}
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full w-full px-6 md:px-10 py-6">
              <div className="max-w-4xl mx-auto w-full flex flex-col gap-6">
                
                {!isChatStarted && (
                  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                      {t('dashboard.welcome')} <span className="text-primary italic">{t('dashboard.ready')}</span>
                    </h2>
                    <p className="mt-4 text-muted-foreground text-lg font-light">
                      Ask me anything about Indian laws (IPC, Family, Tax).
                    </p>
                  </div>
                )}

                {messages.map((msg) => (
                  <div 
                    key={msg.id}
                    className={cn(
                      "flex w-full animate-in fade-in slide-in-from-bottom-2 duration-300",
                      msg.role === 'user' ? "justify-end" : "justify-start"
                    )}
                  >
                    <div className={cn(
                      "flex gap-3 max-w-[85%] md:max-w-[70%]",
                      msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                    )}>
                      <div className={cn(
                        "size-8 rounded-full flex items-center justify-center shrink-0 mt-1 shadow-sm",
                        msg.role === 'user' ? "bg-primary" : "bg-muted border border-border"
                      )}>
                        {msg.role === 'user' ? <User className="size-4 text-white" /> : <Scale className="size-4 text-primary" />}
                      </div>
                      
                      <div className="flex flex-col">
                        <div className={cn(
                          "p-4 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-wrap",
                          msg.role === 'user' 
                            ? "bg-primary text-white rounded-tr-none" 
                            : "bg-muted border border-border text-foreground rounded-tl-none"
                        )}>
                          {msg.content}
                        </div>
                        
                        {/* Message Actions - Copy & Speech */}
                        {msg.role === 'assistant' && (
                          <div className="flex items-center gap-1 mt-2 ml-1">
                            <button 
                              onClick={() => handleCopy(msg.content, msg.id)}
                              className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-all flex items-center justify-center"
                              title={t('actions.copy')}
                            >
                              {copiedId === msg.id ? (
                                <Check className="size-3.5 text-green-500" />
                              ) : (
                                <Copy className="size-3.5 hover:text-primary transition-colors" />
                              )}
                            </button>
                            <button 
                              onClick={() => handleSpeak(msg.content, msg.id)}
                              className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-all flex items-center justify-center"
                              title={t('actions.speak')}
                            >
                              {speakingMsgId === msg.id ? (
                                <VolumeX className="size-3.5 text-primary animate-pulse" />
                              ) : (
                                <Volume2 className="size-3.5 hover:text-primary transition-colors" />
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                {isLoading && (
                  <div className="flex justify-start animate-in fade-in duration-300">
                    <div className="flex gap-3 max-w-[70%] flex-row">
                      <div className="size-8 rounded-full bg-muted border border-border flex items-center justify-center shrink-0">
                        <Scale className="size-4 text-primary" />
                      </div>
                      <div className="bg-muted border border-border p-4 rounded-2xl rounded-tl-none flex items-center gap-2 shadow-sm">
                        <Loader2 className="size-4 animate-spin text-primary" />
                        <span className="text-xs text-muted-foreground italic">Analyzing legal context...</span>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={scrollRef} className="h-4" />
              </div>
            </ScrollArea>
          </div>

          {/* Input Area */}
          <div className="p-6 md:p-10 bg-background/80 backdrop-blur-sm border-t border-border/50">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="relative flex items-center bg-muted/30 border border-border rounded-2xl p-2 pl-6 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all duration-300 shadow-sm">
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={t('dashboard.placeholder')} 
                  disabled={isLoading}
                  className="flex-1 bg-transparent border-none outline-none focus:ring-0 py-4 text-foreground text-lg placeholder:text-muted-foreground font-light"
                />
                
                <div className="flex items-center gap-3 pr-2">
                  <button className="text-muted-foreground hover:text-primary transition-colors p-2">
                    <Paperclip className="size-5" />
                  </button>
                  <button className="text-muted-foreground hover:text-primary transition-colors p-2">
                    <Mic className="size-5" />
                  </button>
                  <button 
                    onClick={handleSendMessage}
                    disabled={isLoading || !query.trim()}
                    className="bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl h-11 w-11 flex items-center justify-center shadow-lg transition-all hover:scale-105 active:scale-95"
                  >
                    {isLoading ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-5" />}
                  </button>
                </div>
              </div>

              {!isChatStarted && (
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
                      onClick={() => setQuery(domain.name + " inquiry: ")}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border hover:border-primary/40 hover:bg-muted/80 transition-all cursor-pointer group shadow-sm"
                    >
                      <domain.icon className="size-3.5 text-primary group-hover:scale-110 transition-transform" />
                      <span className="text-[10px] md:text-xs text-muted-foreground font-medium group-hover:text-foreground transition-colors uppercase tracking-wider">
                        {domain.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}