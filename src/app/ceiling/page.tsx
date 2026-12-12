'use client';

import { useState, useCallback } from 'react';
import CalculatorForm from '@/components/calculator-form';
import ResultsDisplay from '@/components/results-display';
import type { CeilingCalculationResults } from '@/types';
import { PanelsTopLeft, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CeilingCalculatorPage() {
  const [results, setResults] = useState<CeilingCalculationResults | null>(null);

  const handleCalculate = useCallback((newResults: CeilingCalculationResults | null) => {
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
          <PanelsTopLeft className="w-5 h-5 text-primary" />
          <h1 className="text-lg font-bold text-slate-900">Suspended Ceiling</h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-3xl font-black font-headline text-slate-900 tracking-tight">2x2 Grid Calculator</h2>
          <p className="text-slate-500 text-sm mt-1">Estimate panels, tees, and costs instantly.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <CalculatorForm onCalculate={handleCalculate} onReset={handleReset} />
          </div>
          <div className="lg:col-span-7">
            <ResultsDisplay results={results} />
          </div>
        </div>
      </main>
    </div>
  );
}