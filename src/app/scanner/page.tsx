
"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, Loader2, CheckCircle2, AlertCircle, FileSearch, Hash, Calendar, Scale } from "lucide-react";
import { documentSummarizationAndEntityExtraction, DocumentSummarizationAndEntityExtractionOutput } from "@/ai/flows/document-summarization-and-entity-extraction-flow";

export default function ScannerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DocumentSummarizationAndEntityExtractionOutput | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleScan = async () => {
    if (!file) return;

    setIsLoading(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const dataUri = reader.result as string;
        const res = await documentSummarizationAndEntityExtraction({ documentDataUri: dataUri });
        setResult(res);
        setIsLoading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Scan error:", error);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      <Navigation />
      
      <main className="container mx-auto px-6 pt-20 max-w-4xl">
        <div className="text-center space-y-6 mb-16">
          <div className="size-16 rounded-2xl bg-primary/10 mx-auto flex items-center justify-center border border-primary/20">
            <FileText className="size-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Intelligent Document <span className="text-primary">Scanner</span></h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto font-light leading-relaxed">
            Upload PDF or physical legal document photos to extract key entities and generated instant summaries.
          </p>
        </div>

        {!result && (
          <div className="space-y-8 animate-fade-in-up">
            <Card className="bg-muted/20 border-border border-dashed border-2 relative group hover:border-primary/40 transition-all cursor-pointer overflow-hidden">
              <input 
                type="file" 
                accept="image/*,application/pdf"
                className="absolute inset-0 opacity-0 cursor-pointer z-10" 
                onChange={handleFileChange}
              />
              <CardContent className="py-20 flex flex-col items-center justify-center space-y-4">
                <div className="size-16 rounded-full bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Upload className="size-8 text-highlight" />
                </div>
                <div className="text-center">
                  <p className="text-xl font-semibold">{file ? file.name : "Choose a file to scan"}</p>
                  <p className="text-muted-foreground text-sm">PDF, JPEG, or PNG formats supported</p>
                </div>
                {file && (
                  <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30">
                    File Ready: {(file.size / 1024 / 1024).toFixed(2)} MB
                  </Badge>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 px-12 h-14 rounded-2xl text-lg shadow-xl"
                disabled={!file || isLoading}
                onClick={handleScan}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    AI Analyzing Document...
                  </>
                ) : (
                  "Start Intelligent Scan"
                )}
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm text-muted-foreground font-light">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/30 border border-border">
                <CheckCircle2 className="size-4 text-emerald-400" />
                <span>Automatic entity extraction (Parties, Dates, etc.)</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/30 border border-border">
                <CheckCircle2 className="size-4 text-emerald-400" />
                <span>Multi-page PDF support with OCR processing</span>
              </div>
            </div>
          </div>
        )}

        {result && (
          <div className="space-y-8 animate-fade-in-up">
            <div className="flex justify-between items-center mb-6">
               <Button variant="ghost" className="text-muted-foreground hover:text-primary" onClick={() => {setResult(null); setFile(null);}}>
                ← Scan Another Document
               </Button>
               <Badge className="bg-primary hover:bg-primary">Analysis Complete</Badge>
            </div>

            <Card className="bg-card border-border shadow-2xl">
              <CardHeader className="border-b border-border/50">
                <div className="flex items-center gap-3">
                   <div className="p-2 rounded-lg bg-primary/10"><FileSearch className="size-5 text-primary" /></div>
                   <CardTitle>Executive Summary</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-lg font-light leading-relaxed text-muted-foreground whitespace-pre-wrap">
                  {result.summary}
                </p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
               <Card className="bg-card border-border">
                  <CardHeader className="flex flex-row items-center gap-3 border-b border-border/50">
                    <Hash className="size-5 text-highlight" />
                    <CardTitle className="text-lg">Extracted Legal Entities</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="flex flex-wrap gap-2">
                      {result.extractedEntities.map((entity, i) => (
                        <Badge key={i} variant="secondary" className="px-3 py-1 bg-secondary hover:bg-secondary/80 text-foreground font-light border-border">
                          {entity}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
               </Card>

               <div className="space-y-6">
                  <Card className="bg-muted/20 border-border">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                        <Calendar className="size-4" /> Timeline Data
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                       <p className="text-xs text-muted-foreground font-mono italic">Timeline analysis feature coming in v2.0</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted/20 border-border">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                        <Scale className="size-4" /> Legal Context
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                       <p className="text-xs text-muted-foreground font-mono italic">Automatic law section mapping pending...</p>
                    </CardContent>
                  </Card>
               </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
