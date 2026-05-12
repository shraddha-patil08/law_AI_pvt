
"use client";

import Link from "use/navigation";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Scale, Search, FileText, MapPin, MessageSquare } from "lucide-react";

const navItems = [
  { name: "Legal Chat", href: "/chat", icon: MessageSquare },
  { name: "Research", href: "/research", icon: Search },
  { name: "Scanner", href: "/scanner", icon: FileText },
  { name: "Find Lawyer", href: "/lawyers", icon: MapPin },
];

export function Navigation() {
  const pathname = usePathname();

  // If we are on the landing page, we don't show the bottom floating nav
  if (pathname === "/") return null;

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 legal-glass rounded-full border border-primary/20 shadow-2xl md:top-6 md:bottom-auto md:w-auto w-[90%] flex justify-around md:gap-8 items-center">
      <Link href="/" className="hidden md:flex items-center gap-2 mr-4 text-highlight font-bold">
        <Scale className="size-5 text-primary" />
        <span className="tracking-tighter text-lg">NyaySathi</span>
      </Link>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-1.5 rounded-md transition-all duration-300",
              isActive 
                ? "text-primary bg-primary/10 shadow-[0_0_15px_rgba(172,76,39,0.2)]" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className="size-5" />
            <span className="text-[10px] md:text-sm font-medium">{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
