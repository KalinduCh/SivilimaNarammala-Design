
'use client';

import { useState, useEffect, Suspense } from 'react';
import { ShieldCheck, Store, KeyRound, LogOut, ChevronRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import CodewordConfig from '@/components/cryptic-clear/codeword-config';
import PriceLogic from '@/components/cryptic-clear/price-logic';
import ChequeLogic from '@/components/cryptic-clear/cheque-logic';
import { toast } from '@/hooks/use-toast';

const SHOPS = {
  'Narammala': 'Sivilima1961',
  'Galgamuwa': 'Galgamuwa321'
} as const;

type ShopKey = keyof typeof SHOPS;

function CrypticClearContent() {
  const [codeword, setCodeword] = useState<string>('');
  const [isClient, setIsClient] = useState(false);
  const [authenticatedShop, setAuthenticatedShop] = useState<ShopKey | null>(null);
  const [selectedShop, setSelectedShop] = useState<ShopKey | null>(null);
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
    const savedShop = sessionStorage.getItem('active_shop') as ShopKey;
    
    // 1. Handle URL Sync
    const syncWord = searchParams.get('sync');
    const syncShop = searchParams.get('shop') as ShopKey;

    if (syncWord && syncShop && SHOPS[syncShop]) {
      localStorage.setItem(`codeword_${syncShop.toLowerCase()}`, syncWord.toUpperCase());
      toast({
        title: "Sync Link Detected",
        description: `Codeword for ${syncShop} has been updated.`,
      });
      // Clear the URL params
      router.replace('/cryptic-clear');
    }

    // 2. Load Local state
    if (savedShop && SHOPS[savedShop]) {
      setAuthenticatedShop(savedShop);
      const savedWord = localStorage.getItem(`codeword_${savedShop.toLowerCase()}`);
      setCodeword(savedWord || '');
    }
  }, [searchParams, router]);

  if (!isClient) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedShop) return;

    if (password === SHOPS[selectedShop]) {
      setIsLoading(true);
      setAuthenticatedShop(selectedShop);
      sessionStorage.setItem('active_shop', selectedShop);
      
      const savedWord = localStorage.getItem(`codeword_${selectedShop.toLowerCase()}`);
      setCodeword(savedWord || '');
      
      setIsLoading(false);
      
      toast({
        title: "Access Granted",
        description: `Welcome to ${selectedShop} Price Codes.`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Invalid Password",
        description: "Please check your password and try again.",
      });
    }
  };

  const handleLogout = () => {
    setAuthenticatedShop(null);
    setSelectedShop(null);
    setPassword('');
    setCodeword('');
    sessionStorage.removeItem('active_shop');
  };

  const handleSaveCodeword = (word: string) => {
    if (!authenticatedShop) return;
    localStorage.setItem(`codeword_${authenticatedShop.toLowerCase()}`, word);
    setCodeword(word);
    toast({
      title: "Codeword Saved",
      description: "Local mapping updated. Use 'Share Link' to sync with others.",
    });
  };

  if (!authenticatedShop) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="bg-primary/10 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Price Codes</h1>
            <p className="text-slate-500 text-sm">Select your shop to continue</p>
          </div>

          {!selectedShop ? (
            <div className="grid gap-3">
              {(Object.keys(SHOPS) as ShopKey[]).map((shop) => (
                <Card 
                  key={shop} 
                  className="cursor-pointer hover:border-primary/50 transition-all active:scale-[0.98] group"
                  onClick={() => setSelectedShop(shop)}
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                        <Store className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-slate-800">{shop}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </CardContent>
                </Card>
              ))}
              <Link href="/" className="flex items-center justify-center gap-2 text-xs font-bold text-slate-400 mt-4 hover:text-primary transition-colors">
                <ArrowLeft className="w-3 h-3" /> Back to Home
              </Link>
            </div>
          ) : (
            <Card className="border-none shadow-xl">
              <form onSubmit={handleLogin}>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-1">
                    <Store className="w-3 h-3" /> {selectedShop}
                  </div>
                  <CardTitle>Enter Password</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">Security Password</Label>
                    <div className="relative">
                      <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input 
                        id="password"
                        type="password" 
                        placeholder="••••••••" 
                        className="pl-10 h-12 text-lg"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoFocus
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-3">
                  <Button type="submit" disabled={isLoading} className="w-full h-12 text-lg font-bold">
                    {isLoading ? "Verifying..." : "Verify Access"}
                  </Button>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={() => setSelectedShop(null)}
                    className="w-full text-slate-400 text-xs font-bold uppercase tracking-widest"
                  >
                    Change Shop
                  </Button>
                </CardFooter>
              </form>
            </Card>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <h1 className="text-lg font-bold text-slate-900 tracking-tight">Price Codes</h1>
            </div>
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{authenticatedShop}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
          <LogOut className="w-4 h-4 text-slate-400" />
        </Button>
      </header>

      <main className="max-w-4xl mx-auto p-6 pb-12">
        <div className="mb-8">
          <h2 className="text-3xl font-black font-headline text-slate-900 tracking-tight">Retail Utilities</h2>
          <p className="text-slate-500 text-sm mt-1">Pricing and cheque tools for {authenticatedShop}.</p>
        </div>

        {!codeword && (
          <Alert className="mb-8 border-primary/30 bg-blue-50">
            <AlertTitle className="text-primary font-bold">Codeword Missing</AlertTitle>
            <AlertDescription className="text-slate-600">
              Set your 10-letter codeword in **Settings** or ask a teammate for a **Sync Link**.
            </AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue={codeword ? "pricing" : "settings"} className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3 bg-white border p-1 h-12 rounded-xl">
            <TabsTrigger value="pricing" className="rounded-lg data-[state=active]:shadow-sm">Pricing</TabsTrigger>
            <TabsTrigger value="cheque" className="rounded-lg data-[state=active]:shadow-sm">Cheque</TabsTrigger>
            <TabsTrigger value="settings" className="rounded-lg data-[state=active]:shadow-sm">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="pricing" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <PriceLogic codeword={codeword} />
          </TabsContent>

          <TabsContent value="cheque" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <ChequeLogic />
          </TabsContent>

          <TabsContent value="settings" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <CodewordConfig 
              codeword={codeword} 
              onSave={handleSaveCodeword} 
              shopName={authenticatedShop}
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default function CrypticClearPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading tools...</div>}>
      <CrypticClearContent />
    </Suspense>
  );
}
