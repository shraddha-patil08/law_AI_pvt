
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { 
  MapPin, 
  Search, 
  Briefcase, 
  Navigation,
  Loader2,
  Phone,
  Mail,
  Scale
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useLanguage } from "@/context/language-context";

// Leaflet requires window, so we dynamic import with ssr: false
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false });

// Mock Lawyer Data
const MOCK_LAWYERS = [
  { id: 1, name: "Adv. Rajesh Kumar", domain: "Criminal", lat: 19.0760, lng: 72.8777, contact: "+91 9876543210", email: "rajesh@legal.com" },
  { id: 2, name: "Adv. Sunita Sharma", domain: "Family", lat: 19.1176, lng: 72.8480, contact: "+91 8765432109", email: "sunita@legal.com" },
  { id: 3, name: "Adv. Amit Patel", domain: "Tax", lat: 19.0330, lng: 73.0297, contact: "+91 7654321098", email: "amit@legal.com" },
  { id: 4, name: "Adv. Neha Gupta", domain: "Civil", lat: 19.2183, lng: 72.9781, contact: "+91 6543210987", email: "neha@legal.com" },
  { id: 5, name: "Adv. Vikram Singh", domain: "IPC", lat: 18.9220, lng: 72.8347, contact: "+91 5432109876", email: "vikram@legal.com" },
  { id: 6, name: "Adv. Priya Deshmukh", domain: "Criminal", lat: 19.0178, lng: 72.8478, contact: "+91 4321098765", email: "priya@legal.com" },
  { id: 7, name: "Adv. Anjali Mehta", domain: "Family", lat: 19.1550, lng: 72.8850, contact: "+91 3210987654", email: "anjali@legal.com" },
];

const DOMAINS = ["Civil", "Family", "Criminal", "Tax", "IPC"];

// Haversine formula to calculate distance in km
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function LawyersPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number, lng: number } | null>(null);
  const [selectedDomain, setSelectedDomain] = useState<string>("all");
  const [filteredLawyers, setFilteredLawyers] = useState(MOCK_LAWYERS);
  const [isLocating, setIsLocating] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Client-side leaflet setup for icons
    import('leaflet').then(leaflet => {
      // Fix marker icon issue in Next.js
      delete (leaflet.Icon.Default.prototype as any)._getIconUrl;
      leaflet.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      });
    });
  }, []);

  const handleUseCurrentLocation = () => {
    if (!("geolocation" in navigator)) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setIsLocating(false);
      },
      () => setIsLocating(false)
    );
  };

  const handleSearch = () => {
    let results = MOCK_LAWYERS;

    // Filter by Domain
    if (selectedDomain !== "all") {
      results = results.filter(l => l.domain === selectedDomain);
    }

    // Filter by Radius if user location is available
    if (userLocation) {
      results = results.filter(l => {
        const dist = calculateDistance(userLocation.lat, userLocation.lng, l.lat, l.lng);
        return dist <= 25; // 25km radius
      });
    }

    setFilteredLawyers(results);
  };

  if (!mounted) return null;

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex h-screen w-full bg-background overflow-hidden">
        <DashboardSidebar />
        
        <main className="flex-1 relative">
          {/* Map Section */}
          <div className="absolute inset-0 z-0">
            <MapContainer 
              center={[19.0760, 72.8777]} 
              zoom={11} 
              scrollWheelZoom={true}
              className="h-full w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* User Location Marker */}
              {userLocation && (
                <Marker position={[userLocation.lat, userLocation.lng]}>
                  <Popup>
                    <div className="font-bold">You are here</div>
                  </Popup>
                </Marker>
              )}

              {/* Lawyer Markers */}
              {filteredLawyers.map(lawyer => (
                <Marker key={lawyer.id} position={[lawyer.lat, lawyer.lng]}>
                  <Popup>
                    <div className="p-2 min-w-[200px] space-y-2">
                      <div className="flex items-center gap-2 border-b pb-2">
                        <Scale className="size-4 text-primary" />
                        <h3 className="font-bold text-base">{lawyer.name}</h3>
                      </div>
                      <div className="space-y-1 text-sm">
                        <p className="flex items-center gap-2 text-muted-foreground">
                          <Briefcase className="size-3" /> {lawyer.domain} {t('lawyers.expert')}
                        </p>
                        <p className="flex items-center gap-2">
                          <Phone className="size-3" /> {lawyer.contact}
                        </p>
                        <p className="flex items-center gap-2">
                          <Mail className="size-3" /> {lawyer.email}
                        </p>
                      </div>
                      <Button size="sm" className="w-full mt-2 bg-primary hover:bg-primary/90">
                        {t('lawyers.connect')}
                      </Button>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Overlay Interface */}
          <div className="absolute top-6 left-6 z-10 w-full max-w-sm">
            <div className="bg-background/95 backdrop-blur-md border border-border rounded-3xl p-6 shadow-2xl space-y-6">
              <div className="space-y-1">
                <h2 className="text-xl font-bold tracking-tight">{t('lawyers.title')}</h2>
                <p className="text-xs text-muted-foreground font-light leading-relaxed">
                  {t('lawyers.subtext')}
                </p>
              </div>

              <div className="space-y-4">
                <Button 
                  onClick={handleUseCurrentLocation}
                  variant="outline" 
                  disabled={isLocating}
                  className="w-full h-11 rounded-xl gap-2 border-primary/20 hover:bg-primary/5 hover:border-primary/40 transition-all"
                >
                  {isLocating ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Navigation className="size-4 text-primary" />
                  )}
                  {userLocation ? `${t('lawyers.locationSet')}: ${userLocation.lat.toFixed(2)}, ${userLocation.lng.toFixed(2)}` : t('lawyers.locationButton')}
                </Button>

                <div className="grid grid-cols-1 gap-3">
                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground px-1">{t('lawyers.selectDomain')}</span>
                    <Select onValueChange={setSelectedDomain} defaultValue="all">
                      <SelectTrigger className="h-11 rounded-xl bg-muted/30 border-border">
                        <SelectValue placeholder={t('lawyers.allDomains')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">{t('lawyers.allDomains')}</SelectItem>
                        {DOMAINS.map(d => (
                          <SelectItem key={d} value={d}>{d}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button 
                    onClick={handleSearch}
                    className="h-11 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-lg"
                  >
                    <Search className="size-4 mr-2" />
                    {t('lawyers.searchButton')}
                  </Button>
                </div>
              </div>

              {filteredLawyers.length === 0 && (
                <div className="pt-2 text-center">
                  <p className="text-xs text-destructive font-medium">{t('lawyers.noResults')}</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
