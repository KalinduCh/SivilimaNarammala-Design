
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Key, Save, AlertCircle, CheckCircle2, Share2, Copy } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { toast } from '@/hooks/use-toast';

interface CodewordConfigProps {
  codeword: string;
  onSave: (word: string) => void;
  shopName: string;
}

export default function CodewordConfig({ codeword, onSave, shopName }: CodewordConfigProps) {
  const [input, setInput] = useState(codeword);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const validateAndSave = () => {
    const word = input.toUpperCase().trim();
    if (word.length !== 10) {
      setError('Codeword must be exactly 10 letters.');
      return;
    }
    const uniqueLetters = new Set(word.split(''));
    if (uniqueLetters.size !== 10) {
      setError('Codeword must contain 10 unique letters.');
      return;
    }
    
    setError('');
    onSave(word);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleCopyLink = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const syncUrl = `${baseUrl}?shop=${encodeURIComponent(shopName)}&sync=${encodeURIComponent(codeword)}`;
    
    navigator.clipboard.writeText(syncUrl);
    toast({
      title: "Sync Link Copied",
      description: "Send this link to teammates to sync this codeword.",
    });
  };

  return (
    <Card className="border-accent/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Key className="w-5 h-5 text-accent" />
          Mapping Settings
        </CardTitle>
        <CardDescription>
          Example: <code>MONEYTALKS</code> (M=0, O=1, N=2, E=3, Y=4, T=5, A=6, L=7, K=8, S=9)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Master Codeword (10 Unique Letters)</Label>
          <Input 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="e.g. MONEYTALKS"
            className="uppercase tracking-widest font-mono text-lg"
            maxLength={10}
          />
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="border-green-500 bg-green-50">
            <CheckCircle2 className="h-4 w-4 text-green-500" />
            <AlertTitle className="text-green-700">Success</AlertTitle>
            <AlertDescription className="text-green-600">Codeword updated successfully.</AlertDescription>
          </Alert>
        )}

        <div className="p-4 bg-muted rounded-lg space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Current Mapping</h4>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {codeword ? codeword.split('').map((char, i) => (
              <div key={i} className="flex flex-col items-center border rounded p-1 bg-background">
                <span className="text-xs text-muted-foreground">{i}</span>
                <span className="font-bold text-accent">{char}</span>
              </div>
            )) : (
              <p className="col-span-full text-xs italic text-muted-foreground">No codeword set yet.</p>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-3">
        <Button onClick={validateAndSave} className="w-full gap-2 bg-accent hover:bg-accent/90 text-white h-12 text-base font-bold">
          <Save className="w-4 h-4" /> Update Mapping
        </Button>
        
        {codeword && (
          <Button variant="outline" onClick={handleCopyLink} className="w-full gap-2 h-12 text-slate-600">
            <Share2 className="w-4 h-4" /> Share Sync Link
          </Button>
        )}
        
        <p className="text-[10px] text-center text-muted-foreground uppercase font-bold tracking-wider px-4">
          Share the sync link to update the codeword for other users automatically.
        </p>
      </CardFooter>
    </Card>
  );
}
