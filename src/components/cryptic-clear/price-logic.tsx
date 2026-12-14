'use client';

import { useState, useMemo, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Percent, ArrowRightLeft, TrendingUp, DollarSign, Calculator } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface PriceLogicProps {
  codeword: string;
}

export default function PriceLogic({ codeword }: PriceLogicProps) {
  const [codeToDecode, setCodeToDecode] = useState('');
  const [priceToEncode, setPriceToEncode] = useState('');
  
  const [costPrice, setCostPrice] = useState<number>(0);
  const [targetMargin, setTargetMargin] = useState<number>(20);

  // Encoding/Decoding Logic
  const decodedPrice = useMemo(() => {
    if (!codeword || !codeToDecode) return '';
    let res = '';
    for (let char of codeToDecode.toUpperCase()) {
      const idx = codeword.indexOf(char);
      if (idx !== -1) {
        res += idx;
      } else if (char === '.') {
        res += '.';
      }
    }
    return res;
  }, [codeword, codeToDecode]);

  // Sync decoded price to cost price automatically
  useEffect(() => {
    if (decodedPrice && !isNaN(parseFloat(decodedPrice))) {
      setCostPrice(parseFloat(decodedPrice));
    }
  }, [decodedPrice]);

  const encodedCode = useMemo(() => {
    if (!codeword || !priceToEncode) return '';
    let res = '';
    for (let char of priceToEncode) {
      if (/[0-9]/.test(char)) {
        res += codeword[parseInt(char)];
      } else if (char === '.') {
        res += '.';
      }
    }
    return res;
  }, [codeword, priceToEncode]);

  const calculateSuggestedPrice = (margin: number) => {
    if (!costPrice || margin >= 100) return 0;
    return costPrice / (1 - (margin / 100));
  };

  const instantMargins = [10, 20, 30, 40, 50];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Code Converter */}
      <Card className="border-primary/20 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <ArrowRightLeft className="w-5 h-5 text-primary" />
            Code Converter
          </CardTitle>
          <CardDescription>Encrypt or decrypt price labels.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase text-muted-foreground">Decode Label to Price</Label>
            <Input 
              placeholder="e.g. OET" 
              value={codeToDecode} 
              onChange={(e) => setCodeToDecode(e.target.value)} 
              className="uppercase font-mono text-xl h-12 tracking-widest border-primary/20 focus:ring-primary"
            />
            {decodedPrice && (
               <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 flex justify-between items-center animate-in fade-in slide-in-from-top-1">
                  <span className="text-xs font-bold uppercase text-muted-foreground">Retail Cost</span>
                  <span className="text-2xl font-black text-primary">LKR {parseFloat(decodedPrice).toLocaleString()}</span>
               </div>
            )}
          </div>

          <Separator className="opacity-50" />

          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase text-muted-foreground">Encode Price to Label</Label>
            <Input 
              type="number" 
              placeholder="e.g. 1500" 
              value={priceToEncode} 
              onChange={(e) => setPriceToEncode(e.target.value)}
              className="font-mono text-xl h-12 border-primary/20 focus:ring-primary"
            />
            {encodedCode && (
               <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 flex justify-between items-center animate-in fade-in slide-in-from-bottom-1">
                  <span className="text-xs font-bold uppercase text-muted-foreground">Secret Code</span>
                  <span className="text-2xl font-black text-primary tracking-tighter uppercase">{encodedCode}</span>
               </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Margin Analyzer */}
      <Card className="border-primary/20 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Margin Analyzer
          </CardTitle>
          <CardDescription>Instant selling price suggestions.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase text-muted-foreground">Base Cost Price (LKR)</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">LKR</span>
              <Input 
                type="number" 
                value={costPrice || ''} 
                onChange={(e) => setCostPrice(+e.target.value)} 
                placeholder="0.00" 
                className="pl-12 font-bold text-lg border-primary/20"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
              <Calculator className="w-3.5 h-3.5" /> Quick Profit Tiers
            </Label>
            <div className="grid grid-cols-1 gap-2">
              {instantMargins.map((m) => {
                const price = calculateSuggestedPrice(m);
                return (
                  <div key={m} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100 hover:border-primary/30 transition-colors group">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold bg-white px-2 py-1 rounded border shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">{m}%</span>
                      <span className="text-xs font-medium text-slate-500">Margin</span>
                    </div>
                    <span className="font-bold text-slate-900">
                      LKR {price.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <Separator className="opacity-50" />

          <div className="space-y-4 pt-2">
             <div className="flex items-center justify-between">
                <Label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                  <Percent className="w-3.5 h-3.5" /> Manual Adjuster
                </Label>
                <div className="flex items-baseline gap-1">
                   <span className="text-xl font-black text-primary">{targetMargin}%</span>
                   <span className="text-[10px] font-bold text-muted-foreground">MARGIN</span>
                </div>
             </div>
             <Input 
                type="range" 
                min="1" 
                max="80" 
                value={targetMargin} 
                onChange={(e) => setTargetMargin(+e.target.value)}
                className="h-2 bg-primary/20 rounded-lg appearance-none cursor-pointer accent-primary" 
             />
             <div className="p-4 bg-primary text-white rounded-xl shadow-md flex justify-between items-center group overflow-hidden relative">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10 blur-xl group-hover:scale-110 transition-transform" />
                <div className="relative z-10">
                   <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Selling Price</p>
                   <p className="text-2xl font-black">LKR {calculateSuggestedPrice(targetMargin).toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                </div>
                <DollarSign className="w-8 h-8 opacity-20 relative z-10" />
             </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
