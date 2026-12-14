
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { 
  PanelsTopLeft, 
  Grid3x3, 
  LayoutPanelLeft, 
  ShieldCheck, 
  ArrowRight,
  UserCircle
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-10">
      {/* Top Header / Greeting */}
      <header className="bg-white border-b px-6 py-6">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black font-headline tracking-tight text-slate-900">
              DesignPro
            </h1>
            <p className="text-slate-400 text-[10px] font-bold mt-0.5 uppercase tracking-widest">
              Interior Design Toolkit
            </p>
          </div>
          <UserCircle className="w-8 h-8 text-slate-200" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 mt-6 space-y-6">
        {/* Welcome Card - Optimized Aspect Ratio */}
        <Card className="border-none shadow-xl bg-gradient-to-br from-primary to-blue-700 text-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-110 transition-transform duration-500" />
          <CardContent className="p-5 flex items-center gap-5 relative z-10">
            <div className="bg-white p-3 rounded-xl shadow-lg shrink-0 flex items-center justify-center">
               <Image 
                src="https://i.postimg.cc/50DtdqRx/Sivilima-Narammala-blue.png" 
                alt="Sivilima Logo" 
                width={100} 
                height={50} 
                className="object-contain w-auto h-auto max-h-[40px]"
                priority
                unoptimized
               />
            </div>
            <div className="flex-grow space-y-1">
              <h2 className="text-xl font-bold leading-tight">Welcome,<br/>Sivilima Narammala</h2>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-white/20 text-[9px] font-bold uppercase tracking-widest backdrop-blur-md">
                  Premium Access
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link href="/ceiling">
            <Card className="border-none shadow-md hover:shadow-lg transition-all active:scale-[0.98] h-full group">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="bg-blue-50 p-3.5 rounded-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <PanelsTopLeft className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900 text-base">2x2 Ceiling</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Suspended Grid</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
              </CardContent>
            </Card>
          </Link>

          <Link href="/panel-ceiling">
            <Card className="border-none shadow-md hover:shadow-lg transition-all active:scale-[0.98] h-full group">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="bg-green-50 p-3.5 rounded-xl group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                  <Grid3x3 className="w-6 h-6 text-green-600 group-hover:text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900 text-base">Panel Ceiling</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">PVC Flat Design</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
              </CardContent>
            </Card>
          </Link>

          <Link href="/wall-designer">
            <Card className="border-none shadow-md hover:shadow-lg transition-all active:scale-[0.98] h-full group">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="bg-orange-50 p-3.5 rounded-xl group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <LayoutPanelLeft className="w-6 h-6 text-accent group-hover:text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900 text-base">Wall Designer</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Feature Walls</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
              </CardContent>
            </Card>
          </Link>

          <Link href="/cryptic-clear">
            <Card className="border-none shadow-md hover:shadow-lg transition-all active:scale-[0.98] h-full group border-l-4 border-l-blue-600">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="bg-indigo-50 p-3.5 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <ShieldCheck className="w-6 h-6 text-blue-600 group-hover:text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900 text-base">Price Codes</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Secure Utility</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Footer Info */}
        <footer className="text-center pt-8 pb-4">
          <p className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.2em]">
            Sivilima Narammala DesignPro v2.5
          </p>
        </footer>
      </main>
    </div>
  );
}
