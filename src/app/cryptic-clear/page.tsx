'use client';

import { useState, useEffect } from 'react';
import { ShieldCheck, Settings, Hash, FileText, Lock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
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
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-accent" />
            <h1 className="text-lg font-bold text-slate-900">Price Codes</h1>
          </div>
        </div>
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
          <Lock className="w-3 h-3" /> Secure Offline
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-3xl font-black font-headline text-slate-900 tracking-tight">Retail Utilities</h2>
          <p className="text-slate-500 text-sm mt-1">Encode prices and generate LKR cheque words securely.</p>
        </div>

        {!codeword && (
          <Alert className="mb-8 border-accent/30 bg-orange-50">
            <AlertTitle className="text-accent font-bold">Setup Required</AlertTitle>
            <AlertDescription className="text-slate-600">
              Please set your secret 10-letter codeword in settings to enable price encoding.
            </AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue={codeword ? "pricing" : "settings"} className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3 bg-white border p-1 h-12 rounded-xl">
            <TabsTrigger value="pricing" className="rounded-lg data-[state=active]:shadow-sm">Pricing</TabsTrigger>
            <TabsTrigger value="cheque" className="rounded-lg data-[state=active]:shadow-sm">Cheque</TabsTrigger>
            <TabsTrigger value="settings" className="rounded-lg data-[state=active]:shadow-sm">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="pricing">
            <PriceLogic codeword={codeword} />
          </TabsContent>

          <TabsContent value="cheque">
            <ChequeLogic />
          </TabsContent>

          <TabsContent value="settings">
            <CodewordConfig codeword={codeword} onSave={(word) => {
              setCodeword(word);
              localStorage.setItem('cryptic_codeword', word);
            }} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
