
'use client';

import { useState, useMemo, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Percent, ArrowRightLeft, TrendingUp, DollarSign, Calculator, Tag } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface PriceLogicProps {
  codeword: string;
}

export default function PriceLogic({ codeword }: PriceLogicProps) {
  const [codeToDecode, setCodeToDecode] = useState('');
  const [priceToEncode, setPriceToEncode] = useState('');
  
  const [costPrice, setCostPrice] = useState<number>(0);
  const [sellingPrice, setSellingPrice] = useState<number>(0);
  const [targetMargin, setTargetMargin] = useState<number>(20);

  // Decoding Logic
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
      const val = parseFloat(decodedPrice);
      setCostPrice(val);
      // Update selling price based on current margin
      setSellingPrice(Math.round(val / (1 - (targetMargin / 100))));
    }
  }, [decodedPrice]);

  // Encoding Logic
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

  // Handle Cost Change
  const handleCostChange = (val: number) => {
    setCostPrice(val);
    if (val > 0) {
      setSellingPrice(Math.round(val / (1 - (targetMargin / 100))));
    }
  };

  // Handle Selling Change
  const handleSellingChange = (val: number) => {
    setSellingPrice(val);
    if (val > costPrice && costPrice > 0) {
      const margin = (1 - costPrice / val) * 100;
      setTargetMargin(Math.round(margin));
    }
  };

  // Handle Margin Change
  const handleMarginChange = (val: number) => {
    setTargetMargin(val);
    if (costPrice > 0) {
      setSellingPrice(Math.round(costPrice / (1 - (val / 100))));
    }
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
            <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Decode Label to Price</Label>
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
            <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Encode Price to Label</Label>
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
      <Card className="border-primary/20 shadow-sm overflow-hidden">
        <CardHeader className="pb-4 bg-slate-50/50">
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Margin Analyzer
          </CardTitle>
          <CardDescription>Adjust cost or selling to see margins.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase text-muted-foreground">Cost Price</Label>
              <div className="relative">
                <Input 
                  type="number" 
                  value={costPrice || ''} 
                  onChange={(e) => handleCostChange(+e.target.value)} 
                  placeholder="Cost" 
                  className="font-bold text-lg border-primary/20 bg-muted/20"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase text-muted-foreground">Selling Price</Label>
              <div className="relative">
                <Input 
                  type="number" 
                  value={sellingPrice || ''} 
                  onChange={(e) => handleSellingChange(+e.target.value)} 
                  placeholder="Selling" 
                  className="font-bold text-lg border-accent/20 focus:ring-accent"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-[10px] font-bold uppercase text-muted-foreground flex items-center gap-2">
              <Calculator className="w-3 h-3" /> Standard Profit Tiers
            </Label>
            <div className="grid grid-cols-5 gap-2">
              {instantMargins.map((m) => {
                const price = costPrice > 0 ? Math.round(costPrice / (1 - (m / 100))) : 0;
                return (
                  <button 
                    key={m} 
                    onClick={() => handleMarginChange(m)}
                    className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-all ${targetMargin === m ? 'bg-primary text-white border-primary shadow-sm' : 'bg-white border-slate-200 hover:border-primary/50'}`}
                  >
                    <span className="text-[10px] font-bold">{m}%</span>
                    <span className="text-[8px] opacity-60">Tier</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Separator className="opacity-50" />

          <div className="space-y-4 pt-2">
             <div className="flex items-center justify-between">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground flex items-center gap-2">
                  <Percent className="w-3.5 h-3.5" /> Manual Adjuster
                </Label>
                <div className="flex items-baseline gap-1">
                   <span className="text-xl font-black text-primary">{targetMargin}%</span>
                   <span className="text-[8px] font-bold text-muted-foreground">MARGIN</span>
                </div>
             </div>
             <Input 
                type="range" 
                min="1" 
                max="80" 
                value={targetMargin} 
                onChange={(e) => handleMarginChange(+e.target.value)}
                className="h-2 bg-primary/20 rounded-lg appearance-none cursor-pointer accent-primary" 
             />
             
             <div className="p-5 bg-gradient-to-br from-primary to-blue-700 text-white rounded-xl shadow-lg flex justify-between items-center group overflow-hidden relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 blur-2xl group-hover:scale-125 transition-transform" />
                <div className="relative z-10">
                   <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1">Final Result</p>
                   <p className="text-2xl font-black">LKR {sellingPrice.toLocaleString()}</p>
                </div>
                <div className="text-right relative z-10">
                   <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1">Profit</p>
                   <p className="text-lg font-bold text-accent-foreground">+{((sellingPrice - costPrice) || 0).toLocaleString()}</p>
                </div>
             </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
