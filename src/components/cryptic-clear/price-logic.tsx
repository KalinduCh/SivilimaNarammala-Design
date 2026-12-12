
'use client';

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Hash, Percent, ArrowRightLeft, TrendingUp, DollarSign } from 'lucide-react';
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

  // Financial Logic
  const currentMargin = useMemo(() => {
    if (!costPrice || !sellingPrice || sellingPrice <= 0) return 0;
    const profit = sellingPrice - costPrice;
    return (profit / sellingPrice) * 100;
  }, [costPrice, sellingPrice]);

  const suggestedSellingPrice = useMemo(() => {
    if (!costPrice || !targetMargin || targetMargin >= 100) return 0;
    return costPrice / (1 - (targetMargin / 100));
  }, [costPrice, targetMargin]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Code Converter */}
      <Card className="border-accent/20">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <ArrowRightLeft className="w-5 h-5 text-accent" />
            Price Converter
          </CardTitle>
          <CardDescription>Encrypt and decrypt prices with your codeword.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Enter Code to Decode</Label>
            <Input 
              placeholder="e.g. OET" 
              value={codeToDecode} 
              onChange={(e) => setCodeToDecode(e.target.value)} 
              className="uppercase font-mono text-xl tracking-widest border-accent/30"
            />
            {decodedPrice && (
               <div className="p-3 bg-accent/5 rounded border border-accent/10 flex justify-between items-center">
                  <span className="text-xs font-bold uppercase text-muted-foreground">Decoded Price</span>
                  <span className="text-xl font-black text-accent">LKR {parseFloat(decodedPrice).toLocaleString()}</span>
               </div>
            )}
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Enter Price to Encode</Label>
            <Input 
              type="number" 
              placeholder="e.g. 1500" 
              value={priceToEncode} 
              onChange={(e) => setPriceToEncode(e.target.value)}
              className="font-mono text-xl border-accent/30"
            />
            {encodedCode && (
               <div className="p-3 bg-accent/5 rounded border border-accent/10 flex justify-between items-center">
                  <span className="text-xs font-bold uppercase text-muted-foreground">Encoded Code</span>
                  <span className="text-xl font-black text-accent tracking-tighter uppercase">{encodedCode}</span>
               </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Margin Calculator */}
      <Card className="border-accent/20">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            Margin Analyzer
          </CardTitle>
          <CardDescription>Calculate margins based on revenue.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Cost Price (LKR)</Label>
              <Input type="number" value={costPrice || ''} onChange={(e) => setCostPrice(+e.target.value)} placeholder="0.00" />
            </div>
            <div className="space-y-2">
              <Label>Selling Price (LKR)</Label>
              <Input type="number" value={sellingPrice || ''} onChange={(e) => setSellingPrice(+e.target.value)} placeholder="0.00" />
            </div>
          </div>

          <div className="p-4 bg-muted rounded-lg flex justify-between items-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Current Margin</p>
              <p className={`text-2xl font-black ${currentMargin > 0 ? 'text-green-600' : 'text-red-500'}`}>
                {currentMargin.toFixed(1)}%
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Profit</p>
              <p className="text-lg font-bold">LKR {(sellingPrice - costPrice).toLocaleString()}</p>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
             <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2"><Percent className="w-3 h-3" /> Desired Margin</Label>
                <span className="font-bold text-accent">{targetMargin}%</span>
             </div>
             <Input 
                type="range" 
                min="1" 
                max="99" 
                value={targetMargin} 
                onChange={(e) => setTargetMargin(+e.target.value)}
                className="h-2 bg-accent/20 rounded-lg appearance-none cursor-pointer" 
             />
             <div className="p-4 border-2 border-dashed border-accent/20 rounded-lg bg-accent/5 flex justify-between items-center">
                <div>
                   <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Suggested Selling Price</p>
                   <p className="text-2xl font-black text-accent">LKR {suggestedSellingPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                </div>
                <DollarSign className="w-8 h-8 text-accent/20" />
             </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
