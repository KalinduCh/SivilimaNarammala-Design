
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
      <header className="bg-white border-b px-6 py-8">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black font-headline tracking-tight text-slate-900">
              DesignPro
            </h1>
            <p className="text-slate-500 text-sm font-medium mt-1 uppercase tracking-wider">
              Interior Design Toolkit
            </p>
          </div>
          <UserCircle className="w-10 h-10 text-slate-200" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 mt-8 space-y-6">
        {/* Welcome Card / Logo */}
        <Card className="border-none shadow-xl bg-gradient-to-br from-primary to-blue-700 text-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-110 transition-transform duration-500" />
          <CardContent className="p-8 flex flex-col sm:flex-row items-center gap-6 relative z-10">
            <div className="bg-white p-4 rounded-2xl shadow-lg shrink-0">
               <Image 
                src="https://i.postimg.cc/50DtdqRx/Sivilima-Narammala-blue.png" 
                alt="Sivilima Logo" 
                width={120} 
                height={60} 
                className="object-contain"
                priority
                unoptimized
               />
            </div>
            <div className="text-center sm:text-left space-y-2">
              <h2 className="text-2xl font-bold leading-tight">Welcome,<br/>Sivilima Narammala</h2>
              <p className="text-white/80 text-sm font-medium">Your Modern interior project partner.</p>
              <div className="pt-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-widest backdrop-blur-md">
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
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-blue-50 p-4 rounded-2xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <PanelsTopLeft className="w-7 h-7 text-primary group-hover:text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900 text-lg">2x2 Ceiling</h3>
                  <p className="text-xs text-slate-500 font-medium">Suspended Grid</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-300 group-hover:translate-x-1 transition-transform" />
              </CardContent>
            </Card>
          </Link>

          <Link href="/panel-ceiling">
            <Card className="border-none shadow-md hover:shadow-lg transition-all active:scale-[0.98] h-full group">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-green-50 p-4 rounded-2xl group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                  <Grid3x3 className="w-7 h-7 text-green-600 group-hover:text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900 text-lg">Panel Ceiling</h3>
                  <p className="text-xs text-slate-500 font-medium">PVC Flat Design</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-300 group-hover:translate-x-1 transition-transform" />
              </CardContent>
            </Card>
          </Link>

          <Link href="/wall-designer">
            <Card className="border-none shadow-md hover:shadow-lg transition-all active:scale-[0.98] h-full group">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-orange-50 p-4 rounded-2xl group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <LayoutPanelLeft className="w-7 h-7 text-accent group-hover:text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900 text-lg">Wall Designer</h3>
                  <p className="text-xs text-slate-500 font-medium">Feature Walls</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-300 group-hover:translate-x-1 transition-transform" />
              </CardContent>
            </Card>
          </Link>

          <Link href="/cryptic-clear">
            <Card className="border-none shadow-md hover:shadow-lg transition-all active:scale-[0.98] h-full group border-l-4 border-l-blue-600">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-indigo-50 p-4 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <ShieldCheck className="w-7 h-7 text-blue-600 group-hover:text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900 text-lg">Price Codes</h3>
                  <p className="text-xs text-slate-500 font-medium">Secure Encryptor</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-300 group-hover:translate-x-1 transition-transform" />
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Footer Info */}
        <footer className="text-center pt-12 pb-4">
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
            Sivilima Narammala DesignPro v2.5
          </p>
        </footer>
      </main>
    </div>
  );
}
