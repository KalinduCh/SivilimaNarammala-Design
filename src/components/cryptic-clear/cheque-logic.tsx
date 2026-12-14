
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { FileText, Copy, Check, Printer } from 'lucide-react';
import { numberToWords } from '@/lib/number-to-words';

export default function ChequeLogic() {
  const [amount, setAmount] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const words = amount ? numberToWords(parseFloat(amount)) : '';

  const handleCopy = () => {
    navigator.clipboard.writeText(words);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="border-accent/20 overflow-hidden">
      <CardHeader className="bg-accent/5 border-b border-accent/10">
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-accent" />
          LKR Cheque Writer
        </CardTitle>
        <CardDescription>Convert numeric amounts into formal words for cheques.</CardDescription>
      </CardHeader>
      <CardContent className="p-6 space-y-8">
        <div className="max-w-md mx-auto space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Enter Amount (LKR)</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">LKR</span>
              <Input 
                type="number" 
                step="0.01" 
                placeholder="0.00" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
                className="pr-4 pl-12 text-2xl font-black h-14 border-accent/20 focus:ring-accent text-right"
              />
            </div>
          </div>
        </div>

        {words && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="relative p-8 bg-white border-2 border-slate-200 rounded-xl shadow-inner min-h-[160px] flex flex-col justify-center">
                <div className="absolute top-4 left-4 text-[10px] font-bold uppercase text-slate-300">Amount in Words</div>
                <p className="text-xl md:text-2xl font-serif text-slate-800 leading-relaxed text-center uppercase">
                  {words}
                </p>
                <div className="absolute bottom-4 right-4 text-[10px] font-bold uppercase text-slate-300">End of Text</div>
             </div>

             <div className="flex flex-col sm:flex-row gap-2 justify-center">
                <Button 
                  onClick={handleCopy} 
                  variant={copied ? "default" : "outline"} 
                  className={`gap-2 min-w-[140px] ${copied ? 'bg-green-600' : ''}`}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy to Clipboard'}
                </Button>
                <Button variant="outline" className="gap-2" onClick={() => window.print()}>
                  <Printer className="w-4 h-4" /> Print View
                </Button>
             </div>
          </div>
        )}

        <div className="bg-muted/50 p-4 rounded-lg border border-dashed text-center">
          <p className="text-xs text-muted-foreground italic">
            Tip: Always use the full uppercase format on physical cheques for better legibility and security.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
