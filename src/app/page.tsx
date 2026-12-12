'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { 
  PanelsTopLeft, 
  Grid3x3, 
  LayoutPanelLeft, 
  ShieldCheck, 
  ArrowRight,
  Settings
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-10">
      {/* Top Header */}
      <header className="bg-white border-b px-6 py-8">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <p className="text-primary font-bold text-xs uppercase tracking-widest mb-1">DesignPro Premium</p>
            <h1 className="text-3xl font-black font-headline tracking-tight text-slate-900">Interior Toolkit</h1>
          </div>
          <button className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 mt-8 space-y-6">
        {/* Featured Hero Tool */}
        <Link href="/wall-designer">
          <Card className="border-none shadow-lg bg-primary text-white overflow-hidden active:scale-[0.98] transition-transform">
            <CardContent className="p-8 flex items-center justify-between">
              <div className="space-y-2">
                <div className="bg-white/20 p-3 rounded-xl w-fit">
                  <LayoutPanelLeft className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold pt-2">Wall Designer</h2>
                <p className="text-white/80 text-sm">Feature walls & LED planning</p>
              </div>
              <div className="bg-white/10 p-3 rounded-full">
                <ArrowRight className="w-6 h-6" />
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Secondary Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link href="/ceiling">
            <Card className="border-none shadow-md hover:shadow-lg transition-shadow active:scale-[0.98]">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-blue-50 p-3 rounded-xl">
                  <PanelsTopLeft className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900">Suspended Ceiling</h3>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">2x2 Grid</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300" />
              </CardContent>
            </Card>
          </Link>

          <Link href="/panel-ceiling">
            <Card className="border-none shadow-md hover:shadow-lg transition-shadow active:scale-[0.98]">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-green-50 p-3 rounded-xl">
                  <Grid3x3 className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900">PVC Panel Ceiling</h3>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Flat Design</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300" />
              </CardContent>
            </Card>
          </Link>

          <Link href="/cryptic-clear" className="sm:col-span-2">
            <Card className="border-none shadow-md hover:shadow-lg transition-shadow active:scale-[0.98] border-l-4 border-l-accent">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-orange-50 p-3 rounded-xl">
                  <ShieldCheck className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900">CrypticClear</h3>
                  <p className="text-xs text-slate-500 font-medium">Retail, Margin & Cheque Utilities</p>
                </div>
                <div className="bg-slate-50 text-slate-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Secure
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Footer Info */}
        <footer className="text-center pt-8">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            DesignPro Interior Solutions v2.5
          </p>
        </footer>
      </main>
    </div>
  );
}
