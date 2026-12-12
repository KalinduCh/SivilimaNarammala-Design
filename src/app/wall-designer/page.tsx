'use client';

import { useState, useCallback } from 'react';
import { LayoutPanelLeft, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import WallDesignerForm from '@/components/wall-designer-form';
import WallDesignerResults from '@/components/wall-designer-results';
import { WallDesignerCalculationResults } from '@/types';
import WallVisualizer from '@/components/wall-visualizer';

export default function WallDesignerPage() {
  const [results, setResults] = useState<WallDesignerCalculationResults | null>(null);

  const handleCalculate = useCallback((newResults: WallDesignerCalculationResults | null) => {
    setResults(newResults);
  }, []);
  
  const handleReset = useCallback(() => {
    setResults(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="bg-white border-b px-6 py-4 flex items-center gap-4 sticky top-0 z-20">
        <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </Link>
        <div className="flex items-center gap-2">
          <LayoutPanelLeft className="w-5 h-5 text-primary" />
          <h1 className="text-lg font-bold text-slate-900">Wall Designer</h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-3xl font-black font-headline text-slate-900 tracking-tight">Modern Feature Wall</h2>
          <p className="text-slate-500 text-sm mt-1">Design with fluted panels, marble sheets, and LED strips.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-2 lg:sticky lg:top-24">
            <WallDesignerForm onCalculate={handleCalculate} onReset={handleReset} />
          </div>
          <div className="lg:col-span-3">
            <WallVisualizer results={results} />
            <WallDesignerResults results={results} />
          </div>
        </div>
      </main>
    </div>
  );
}