
'use client';

import { useState, useEffect } from 'react';
import { ShieldCheck, Settings, Hash, FileText, Calculator, HelpCircle, Lock } from 'lucide-react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import CodewordConfig from '@/components/cryptic-clear/codeword-config';
import PriceLogic from '@/components/cryptic-clear/price-logic';
import ChequeLogic from '@/components/cryptic-clear/cheque-logic';

export default function CrypticClearPage() {
  const [codeword, setCodeword] = useState<string>('');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const saved = localStorage.getItem('cryptic_codeword');
    if (saved) setCodeword(saved);
  }, []);

  if (!isClient) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-20">
        <div className="container mx-auto flex items-center justify-between p-4">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ShieldCheck className="w-6 h-6 text-accent" />
            <h1 className="text-xl font-bold font-headline text-foreground tracking-tight">
              Cryptic<span className="text-accent">Clear</span>
            </h1>
          </Link>
          <div className="hidden sm:flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <Lock className="w-3 h-3" /> Secure Offline Utility
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 md:p-8 max-w-5xl">
        <div className="mb-8 space-y-2">
          <h2 className="text-3xl font-black font-headline tracking-tighter uppercase italic">Retail Operations Toolkit</h2>
          <p className="text-muted-foreground text-sm max-w-2xl">
            Securely encode cost prices, calculate retail margins, and generate formal LKR cheque wording for your daily business operations.
          </p>
        </div>

        {!codeword && (
          <Alert className="mb-8 border-accent/50 bg-accent/5">
            <HelpCircle className="h-4 w-4 text-accent" />
            <AlertTitle>Setup Required</AlertTitle>
            <AlertDescription>
              Please set your secret 10-letter codeword in the settings tab to enable price encoding and decoding.
            </AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue={codeword ? "pricing" : "settings"} className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="pricing" className="gap-2">
              <Hash className="w-4 h-4" /> Pricing
            </TabsTrigger>
            <TabsTrigger value="cheque" className="gap-2">
              <FileText className="w-4 h-4" /> Cheque
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="w-4 h-4" /> Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pricing" className="space-y-6">
            <PriceLogic codeword={codeword} />
          </TabsContent>

          <TabsContent value="cheque" className="space-y-6">
            <ChequeLogic />
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <CodewordConfig codeword={codeword} onSave={(word) => {
              setCodeword(word);
              localStorage.setItem('cryptic_codeword', word);
            }} />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="py-8 border-t bg-muted/20 mt-auto">
        <div className="container flex flex-col items-center justify-center gap-2 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <ShieldCheck className="w-3 h-3" /> Data is stored locally and never leaves your device.
          </p>
          <p className="text-[10px] text-muted-foreground">
            &copy; {new Date().getFullYear()} DesignPro CrypticClear Utility
          </p>
        </div>
      </footer>
    </div>
  );
}
