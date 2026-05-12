
"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Send, 
  Mic, 
  Volume2, 
  Globe, 
  Scale, 
  Shield, 
  Languages, 
  VolumeX,
  Loader2,
  Trash2
} from "lucide-react";
import { aiLegalChatGuidance } from "@/ai/flows/ai-legal-chat-guidance-flow";
import { cn } from "@/lib/utils";

type Message = {
  role: "user" | "ai";
  content: string;
  language?: string;
};

function ChatContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState<'English' | 'Hindi' | 'Marathi'>('English');
  const [isSpeaking, setIsSpeaking] = useState<number | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialQuery && messages.length === 0) {
      handleSend(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    const viewport = scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]');
    if (viewport) {
      viewport.scrollTop = viewport.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (queryToUse?: string) => {
    const query = queryToUse || input;
    if (!query.trim()) return;

    const userMessage: Message = { role: "user", content: query };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await aiLegalChatGuidance({ query, language });
      const aiMessage: Message = { 
        role: "ai", 
        content: response.legalAdvice, 
        language 
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [...prev, { role: "ai", content: "Apologies, I encountered an error processing your legal query." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const speak = (text: string, index: number) => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(null);
      if (isSpeaking === index) return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to select correct language voice
    const voices = window.speechSynthesis.getVoices();
    if (language === 'Hindi') {
      utterance.voice = voices.find(v => v.lang.includes('hi')) || null;
    } else if (language === 'Marathi') {
       utterance.voice = voices.find(v => v.lang.includes('mr')) || null;
    }

    utterance.onend = () => setIsSpeaking(null);
    utterance.onstart = () => setIsSpeaking(index);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <Navigation />
      
      {/* Header Bar */}
      <div className="border-b border-border bg-card/50 backdrop-blur-md px-6 py-4 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-primary/10">
            <Scale className="size-5 text-primary" />
          </div>
          <div>
            <h1 className="font-bold">Legal <span className="text-primary">Assistant</span></h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">AI Portal Active</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-muted/50 rounded-lg p-1 border border-border">
            {(['English', 'Hindi', 'Marathi'] as const).map((lang) => (
              <Button
                key={lang}
                variant="ghost"
                size="sm"
                onClick={() => setLanguage(lang)}
                className={cn(
                  "px-3 h-8 text-xs rounded-md transition-all",
                  language === lang ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {lang}
              </Button>
            ))}
          </div>
          <Button 
            variant="outline" 
            size="icon" 
            className="h-9 w-9 border-border text-muted-foreground hover:text-destructive transition-colors"
            onClick={() => setMessages([])}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
        <div className="max-w-4xl mx-auto space-y-8">
          {messages.length === 0 && !isLoading && (
            <div className="flex flex-col items-center justify-center pt-20 text-center space-y-6">
              <div className="size-20 rounded-3xl bg-primary/5 flex items-center justify-center border border-primary/10 animate-pulse">
                <Shield className="size-10 text-primary" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Ask anything about Indian Law</h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Get instant, simplified guidance on IPC, Family Law, or Taxation in Marathi, Hindi, or English.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 w-full max-w-lg">
                <Button variant="outline" className="justify-start h-auto py-3 px-4 text-left font-light border-border/50 hover:border-primary/50" onClick={() => setInput("What are basic child custody laws in India?")}>
                  Child custody basics?
                </Button>
                <Button variant="outline" className="justify-start h-auto py-3 px-4 text-left font-light border-border/50 hover:border-primary/50" onClick={() => setInput("What is Section 498A?")}>
                  IPC Section 498A?
                </Button>
              </div>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={cn(
                "flex items-start gap-4 animate-fade-in-up",
                msg.role === "user" ? "flex-row-reverse" : "flex-row"
              )}
            >
              <Avatar className={cn(
                "mt-1 size-9",
                msg.role === "user" ? "border border-primary/20" : "border border-border bg-primary/10"
              )}>
                {msg.role === "user" ? (
                  <AvatarFallback className="bg-primary/5 text-primary">ME</AvatarFallback>
                ) : (
                  <AvatarFallback className="bg-primary text-white"><Scale className="size-4" /></AvatarFallback>
                )}
              </Avatar>
              <div className={cn(
                "max-w-[80%] rounded-2xl p-4 shadow-sm space-y-3",
                msg.role === "user" 
                  ? "bg-primary text-white rounded-tr-none" 
                  : "bg-muted/30 border border-border rounded-tl-none"
              )}>
                <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                {msg.role === "ai" && (
                  <div className="flex justify-end pt-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 px-2 text-highlight hover:text-white"
                      onClick={() => speak(msg.content, idx)}
                    >
                      {isSpeaking === idx ? <VolumeX className="size-4 mr-2" /> : <Volume2 className="size-4 mr-2" />}
                      <span className="text-[10px] font-bold uppercase tracking-wider">{isSpeaking === idx ? "Stop Voice" : "Legal Voice"}</span>
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start gap-4 animate-pulse">
              <Avatar className="mt-1 size-9 border border-border bg-primary/10">
                <AvatarFallback className="bg-primary text-white"><Scale className="size-4" /></AvatarFallback>
              </Avatar>
              <div className="max-w-[80%] rounded-2xl p-6 bg-muted/20 border border-border rounded-tl-none">
                <div className="flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin text-primary" />
                  <span className="text-sm font-light text-muted-foreground italic">AI is consulting legal records...</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-6 border-t border-border bg-card/30 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto relative group">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-3"
          >
            <div className="relative flex-1">
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask in ${language}...`}
                className="pr-12 h-14 bg-muted/50 border-border focus-visible:ring-primary/20 rounded-2xl text-lg font-light"
                disabled={isLoading}
              />
              <Button 
                type="button"
                variant="ghost" 
                size="icon" 
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                title="Voice input (Coming Soon)"
              >
                <Mic className="size-5" />
              </Button>
            </div>
            <Button 
              type="submit" 
              className="h-14 w-14 rounded-2xl bg-primary hover:bg-primary/90 shadow-lg flex-shrink-0"
              disabled={isLoading || !input.trim()}
            >
              {isLoading ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-5" />}
            </Button>
          </form>
          <p className="mt-3 text-[10px] text-center text-muted-foreground uppercase tracking-widest font-medium opacity-50">
            NyaySathi AI may provide general legal guidance. Always consult a certified professional for final decisions.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen bg-background"><Loader2 className="size-8 animate-spin text-primary" /></div>}>
      <ChatContent />
    </Suspense>
  );
}
