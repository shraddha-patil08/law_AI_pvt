
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Briefcase, Mail, Lock, MapPin, UserCheck, ShieldCheck, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from '@/context/language-context';

type AuthView = 'login' | 'type-selection' | 'citizen-signup' | 'lawyer-signup';

interface AuthModalsProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  defaultView?: AuthView;
}

export function AuthModals({ isOpen, onOpenChange, defaultView = 'login' }: AuthModalsProps) {
  const { t } = useLanguage();
  const [view, setView] = useState<AuthView>(defaultView);
  const [location, setLocation] = useState('');
  const router = useRouter();

  // Reset view when opening
  useEffect(() => {
    if (isOpen) setView(defaultView);
  }, [isOpen, defaultView]);

  // Handle Geolocation for Lawyer Signup
  useEffect(() => {
    if (view === 'lawyer-signup' && typeof window !== 'undefined' && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`);
        },
        () => {
          setLocation("Location access denied");
        }
      );
    }
  }, [view]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenChange(false);
    router.push('/dashboard');
  };

  const handleBack = () => {
    if (view === 'type-selection') {
      setView('login');
    } else if (view === 'citizen-signup' || view === 'lawyer-signup') {
      setView('type-selection');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className={cn(
        "p-0 overflow-hidden border-border bg-background shadow-2xl transition-all duration-300 ease-in-out",
        view === 'lawyer-signup' ? "sm:max-w-[650px]" : "sm:max-w-[450px]"
      )}>
        <div className="p-8 relative">
          {/* Back Button */}
          {view !== 'login' && (
            <button 
              onClick={handleBack}
              className="absolute left-6 top-6 p-2 rounded-full hover:bg-muted text-muted-foreground transition-colors"
            >
              <ArrowLeft className="size-5" />
            </button>
          )}

          {view === 'login' && (
            <div className="space-y-6 animate-in fade-in zoom-in duration-300">
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold tracking-tight">{t('auth.login')}</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  {t('auth.welcomeBack')}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">{t('auth.email')}</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="name@example.com" className="pl-10 h-12 rounded-xl" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">{t('auth.password')}</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <Input id="password" type="password" className="pl-10 h-12 rounded-xl" required />
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-lg">
                  {t('auth.login')}
                </Button>
              </form>
              <div className="text-center pt-4">
                <p className="text-sm text-muted-foreground">
                  {t('auth.noAccount')}{" "}
                  <button 
                    onClick={() => setView('type-selection')}
                    className="text-primary font-semibold hover:underline"
                  >
                    {t('auth.createHere')}
                  </button>
                </p>
              </div>
            </div>
          )}

          {view === 'type-selection' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300 pt-8">
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold tracking-tight text-center">{t('auth.whoAreYou')}</DialogTitle>
                <DialogDescription className="text-center text-muted-foreground">
                  {t('auth.chooseType')}
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setView('citizen-signup')}
                  className="group flex flex-col items-center gap-4 p-8 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
                >
                  <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <User className="size-8 text-primary" />
                  </div>
                  <span className="font-bold text-lg">{t('auth.citizen')}</span>
                </button>
                <button 
                  onClick={() => setView('lawyer-signup')}
                  className="group flex flex-col items-center gap-4 p-8 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
                >
                  <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Briefcase className="size-8 text-primary" />
                  </div>
                  <span className="font-bold text-lg">{t('auth.lawyer')}</span>
                </button>
              </div>
              <div className="text-center">
                <button 
                  onClick={() => setView('login')}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {t('auth.alreadyAccount')} {t('auth.loginHere')}
                </button>
              </div>
            </div>
          )}

          {view === 'citizen-signup' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300 pt-8">
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold tracking-tight">{t('auth.createCitizen')}</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  {t('auth.joinNyaySathi')}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="citizen-email">{t('auth.email')}</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <Input id="citizen-email" type="email" placeholder="name@example.com" className="pl-10 h-12 rounded-xl" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="citizen-password">{t('auth.password')}</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <Input id="citizen-password" type="password" className="pl-10 h-12 rounded-xl" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="citizen-repassword">{t('auth.rePassword')}</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <Input id="citizen-repassword" type="password" className="pl-10 h-12 rounded-xl" required />
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-lg">
                  {t('auth.createAccount')}
                </Button>
              </form>
              <div className="text-center pt-4">
                <p className="text-sm text-muted-foreground">
                  {t('auth.alreadyAccount')}{" "}
                  <button 
                    onClick={() => setView('login')}
                    className="text-primary font-semibold hover:underline"
                  >
                    {t('auth.loginHere')}
                  </button>
                </p>
              </div>
            </div>
          )}

          {view === 'lawyer-signup' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300 max-h-[80vh] overflow-y-auto pr-2 custom-scrollbar pt-8">
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold tracking-tight">{t('auth.createLawyer')}</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  {t('auth.registerLawyer')}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="full-name">{t('auth.fullName')}</Label>
                  <div className="relative">
                    <UserCheck className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <Input id="full-name" type="text" placeholder="Adv. John Doe" className="pl-10 h-12 rounded-xl" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lawyer-email">{t('auth.email')}</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <Input id="lawyer-email" type="email" placeholder="name@example.com" className="pl-10 h-12 rounded-xl" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="domain">{t('auth.domain')}</Label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-3 size-4 text-muted-foreground" />
                      <Input id="domain" type="text" placeholder="Criminal" className="pl-10 h-12 rounded-xl" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lawyer-id">{t('auth.lawyerId')}</Label>
                    <div className="relative">
                      <ShieldCheck className="absolute left-3 top-3 size-4 text-muted-foreground" />
                      <Input id="lawyer-id" type="text" placeholder="BAR-12345" className="pl-10 h-12 rounded-xl" required />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">{t('auth.location')}</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <Input 
                      id="location" 
                      type="text" 
                      value={location} 
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={t('auth.fetching')} 
                      className="pl-10 h-12 rounded-xl bg-muted/50" 
                      required 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lawyer-password">{t('auth.password')}</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <Input id="lawyer-password" type="password" className="pl-10 h-12 rounded-xl" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lawyer-repassword">{t('auth.rePassword')}</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <Input id="lawyer-repassword" type="password" className="pl-10 h-12 rounded-xl" required />
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-lg">
                  {t('auth.createAccount')}
                </Button>
              </form>
              <div className="text-center pt-4">
                <p className="text-sm text-muted-foreground">
                  {t('auth.alreadyAccount')}{" "}
                  <button 
                    onClick={() => setView('login')}
                    className="text-primary font-semibold hover:underline"
                  >
                    {t('auth.loginHere')}
                  </button>
                </p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
