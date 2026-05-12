
"use client";

import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MapPin, Search, Star, Phone, Mail, Award, Filter, Globe } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const lawyers = [
  {
    name: "Adv. Rajesh K. Sharma",
    specialty: "Criminal & Family Law",
    experience: "15+ Years",
    rating: 4.9,
    reviews: 124,
    distance: "1.2 km",
    address: "B-22, High Court Enclave, Mumbai",
    image: PlaceHolderImages.find(i => i.id === "lawyer-1")?.imageUrl,
    languages: ["English", "Hindi", "Marathi"]
  },
  {
    name: "Adv. Meera Deshmukh",
    specialty: "Property & Civil Disputes",
    experience: "10+ Years",
    rating: 4.8,
    reviews: 89,
    distance: "2.5 km",
    address: "Office 405, Prestige Chambers, Pune",
    image: PlaceHolderImages.find(i => i.id === "lawyer-2")?.imageUrl,
    languages: ["Marathi", "English"]
  },
  {
    name: "Adv. Animesh Gupta",
    specialty: "Corporate & Tax Law",
    experience: "12+ Years",
    rating: 5.0,
    reviews: 210,
    distance: "3.8 km",
    address: "Global Business Park, Gurgaon",
    image: PlaceHolderImages.find(i => i.id === "lawyer-3")?.imageUrl,
    languages: ["Hindi", "English"]
  }
];

export default function LawyerFinder() {
  return (
    <div className="min-h-screen bg-background pb-32">
      <Navigation />
      
      <main className="container mx-auto px-6 pt-12 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12 animate-fade-in-up">
          <div className="space-y-2">
             <div className="flex items-center gap-2 text-primary uppercase text-[10px] font-bold tracking-[0.2em] mb-2">
                <MapPin className="size-3" /> Proximity Directory
             </div>
            <h1 className="text-4xl font-bold tracking-tight">Verified Legal <span className="text-primary">Professionals</span></h1>
            <p className="text-muted-foreground font-light">Interactive directory mapped by your live location.</p>
          </div>
          <div className="flex w-full md:w-auto gap-3">
            <div className="relative flex-1 md:w-80">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
               <Input placeholder="Search by name or specialty..." className="pl-10 h-11 bg-muted/50 border-border focus-visible:ring-primary/20" />
            </div>
            <Button variant="outline" className="h-11 px-4 gap-2">
              <Filter className="size-4" /> Filters
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
           {/* Mock Map View Placeholder */}
           <div className="lg:col-span-2 space-y-8 animate-fade-in-up [animation-delay:200ms]">
              <div className="grid gap-6">
                {lawyers.map((lawyer, idx) => (
                  <Card key={idx} className="bg-card border-border hover:border-primary/20 transition-all overflow-hidden group">
                    <div className="flex flex-col md:flex-row">
                       <div className="relative w-full md:w-48 h-48 md:h-auto overflow-hidden">
                          {lawyer.image && (
                            <Image 
                              src={lawyer.image} 
                              alt={lawyer.name} 
                              fill 
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          )}
                          <div className="absolute top-2 left-2">
                             <Badge className="bg-primary/90 text-white border-none backdrop-blur-md">{lawyer.distance}</Badge>
                          </div>
                       </div>
                       <CardContent className="flex-1 p-6 space-y-4">
                          <div className="flex justify-between items-start">
                             <div>
                                <h3 className="text-xl font-bold mb-1">{lawyer.name}</h3>
                                <p className="text-highlight text-sm font-medium">{lawyer.specialty}</p>
                             </div>
                             <div className="flex items-center gap-1 bg-secondary/50 px-2 py-1 rounded-lg">
                                <Star className="size-3.5 fill-amber-400 text-amber-400" />
                                <span className="text-sm font-bold">{lawyer.rating}</span>
                                <span className="text-[10px] text-muted-foreground">({lawyer.reviews})</span>
                             </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                             <div className="flex items-center gap-2 font-light">
                                <Award className="size-4 text-primary" />
                                {lawyer.experience} Experience
                             </div>
                             <div className="flex items-center gap-2 font-light">
                                <Globe className="size-4 text-primary" />
                                {lawyer.languages.join(", ")}
                             </div>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-muted-foreground font-light border-t border-border pt-4">
                             <MapPin className="size-3.5 text-primary" />
                             {lawyer.address}
                          </div>

                          <div className="flex gap-3 pt-2">
                             <Button className="flex-1 bg-primary hover:bg-primary/90 gap-2 h-10">
                                <Phone className="size-4" /> Consultation
                             </Button>
                             <Button variant="outline" size="icon" className="h-10 w-10">
                                <Mail className="size-4" />
                             </Button>
                          </div>
                       </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
           </div>

           {/* Sidebar Info */}
           <div className="space-y-6 animate-fade-in-up [animation-delay:400ms]">
              <Card className="bg-muted/30 border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Location Context</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="aspect-square bg-muted rounded-xl border border-border flex flex-col items-center justify-center text-center p-6 space-y-3 relative overflow-hidden">
                      <div className="absolute inset-0 opacity-10">
                         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
                      </div>
                      <MapPin className="size-10 text-primary animate-bounce" />
                      <p className="font-bold">Colaba, Mumbai</p>
                      <p className="text-xs text-muted-foreground font-light">High lawyer density area found within your immediate vicinity.</p>
                      <Button variant="link" className="text-primary text-xs h-auto p-0">Refresh Location</Button>
                   </div>
                </CardContent>
              </Card>

              <Card className="rust-gradient text-white border-none shadow-xl">
                 <CardContent className="pt-8 pb-8 space-y-4">
                    <div className="size-10 rounded-lg bg-white/20 flex items-center justify-center">
                       <Award className="size-5" />
                    </div>
                    <h3 className="text-lg font-bold">NyaySathi Verified</h3>
                    <p className="text-sm font-light text-white/70 leading-relaxed">
                       All listed professionals have verified Bar Council credentials and positive citizen feedback.
                    </p>
                 </CardContent>
              </Card>
           </div>
        </div>
      </main>
    </div>
  );
}
