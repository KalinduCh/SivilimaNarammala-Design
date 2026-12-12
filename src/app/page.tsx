'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { 
  PanelsTopLeft, 
  Grid3x3, 
  LayoutPanelLeft, 
  ShieldCheck, 
  Settings,
  Plus,
  ArrowRight,
  Calculator,
  Palette
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  return (
    <div className="min-h-screen bg-background p-6 max-w-md mx-auto">
      {/* App Header */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-black font-headline tracking-tighter">Home</h1>
        </div>
        <div className="flex items-center gap-2">
           <button className="p-2 rounded-full bg-card shadow-sm border border-border/50">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </header>

      {/* User Status / Family Members Style */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Active Projects</p>
        <div className="flex -space-x-2">
          {[1, 2, 3].map((i) => (
            <Avatar key={i} className="border-2 border-background w-8 h-8 shadow-sm">
              <AvatarImage src={`https://picsum.photos/seed/${i}/100/100`} />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          ))}
        </div>
      </div>

      {/* Main Feature Card (Gradient Status) */}
      <Card className="relative overflow-hidden border-none shadow-2xl mb-8 bg-gradient-to-br from-[#A855F7] via-[#EC4899] to-[#F97316] text-white">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-xl font-bold">Quick Quote</h2>
              <p className="text-white/80 text-xs">Narammala Showroom</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-black">LKR</p>
              <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest">Pricing Enabled</p>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4 text-xs font-medium">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span>Service Online</span>
             </div>
             <div className="opacity-80">
                Updated Just Now
             </div>
          </div>
        </CardContent>
      </Card>

      {/* Section Tabs */}
      <Tabs defaultValue="calculators" className="w-full mb-8">
        <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1 rounded-xl h-11">
          <TabsTrigger value="calculators" className="rounded-lg data-[state=active]:shadow-md">Calculators</TabsTrigger>
          <TabsTrigger value="designer" className="rounded-lg data-[state=active]:shadow-md">Designer</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Tool Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {/* Suspended Ceiling */}
        <Link href="/ceiling" className="block">
          <Card className="border-none shadow-xl bg-card hover:bg-muted/30 transition-colors h-full flex flex-col p-4 rounded-3xl relative">
            <div className="bg-primary/10 p-3 rounded-2xl w-fit mb-4">
              <PanelsTopLeft className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-sm leading-tight mb-1">Suspended Ceiling</h3>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">2x2 Grid</p>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-primary/80">Active</span>
              <div className="w-8 h-4 rounded-full bg-primary/20 relative">
                <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-primary rounded-full" />
              </div>
            </div>
          </Card>
        </Link>

        {/* PVC Panel Ceiling */}
        <Link href="/panel-ceiling" className="block">
          <Card className="border-none shadow-xl bg-card hover:bg-muted/30 transition-colors h-full flex flex-col p-4 rounded-3xl">
            <div className="bg-[#10B981]/10 p-3 rounded-2xl w-fit mb-4">
              <Grid3x3 className="w-6 h-6 text-[#10B981]" />
            </div>
            <div>
              <h3 className="font-bold text-sm leading-tight mb-1">PVC Panel Ceiling</h3>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">Standard</p>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-muted-foreground">Ready</span>
              <div className="w-8 h-4 rounded-full bg-muted relative">
                <div className="absolute left-0.5 top-0.5 w-3 h-3 bg-background shadow-sm rounded-full" />
              </div>
            </div>
          </Card>
        </Link>

        {/* Wall Designer */}
        <Link href="/wall-designer" className="block col-span-2">
          <Card className="border-none shadow-xl bg-card hover:bg-muted/30 transition-colors flex items-center p-6 rounded-3xl">
            <div className="bg-[#3B82F6]/10 p-4 rounded-2xl mr-6">
              <LayoutPanelLeft className="w-8 h-8 text-[#3B82F6]" />
            </div>
            <div className="flex-grow">
              <h3 className="font-bold text-lg mb-0.5">Wall Designer</h3>
              <p className="text-xs text-muted-foreground font-medium">Feature walls & LED planning</p>
            </div>
            <div className="p-2 rounded-full bg-muted/50">
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Card>
        </Link>

        {/* CrypticClear */}
        <Link href="/cryptic-clear" className="block col-span-2">
          <Card className="border-none shadow-xl bg-card hover:bg-muted/30 transition-colors flex items-center p-6 rounded-3xl border-l-4 border-l-accent">
            <div className="bg-accent/10 p-4 rounded-2xl mr-6">
              <ShieldCheck className="w-8 h-8 text-accent" />
            </div>
            <div className="flex-grow">
              <h3 className="font-bold text-lg mb-0.5">CrypticClear</h3>
              <p className="text-xs text-muted-foreground font-medium">Retail & Cheque Utilities</p>
            </div>
            <div className="p-2 rounded-full bg-muted/50">
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Card>
        </Link>
      </div>

      <footer className="mt-auto pt-8 text-center">
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground opacity-50">
          DesignPro Premium Interior Toolkit v2.0
        </p>
      </footer>
    </div>
  );
}
