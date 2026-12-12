'use client';

import { useState, useCallback } from 'react';
import { Grid3x3, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { PanelCeilingCalculationResults } from '@/types';
import PanelCeilingForm from '@/components/panel-ceiling-form';
import PanelCeilingResults from '@/components/panel-ceiling-results';

export default function PanelCeilingPage() {
  const [results, setResults] = useState<PanelCeilingCalculationResults | null>(null);

  const handleCalculate = useCallback((newResults: PanelCeilingCalculationResults | null) => {
    setResults(newResults);
  }, []);
  
  const handleReset = useCallback(() => {
    setResults(null);
  }, []);

  const handleUpdateQuantity = useCallback((key: keyof PanelCeilingCalculationResults, delta: number) => {
    setResults((prev) => {
      if (!prev) return null;
      
      const newQty = Math.max(0, (prev[key] as number) + delta);
      const newResults = { ...prev, [key]: newQty };

      // Re-calculate costs
      if (key === 'panels') newResults.panelsCost = newQty * prev.prices.panel;
      if (key === 'topCorners') newResults.topCornersCost = newQty * prev.prices.topCorner;
      if (key === 'hCorners') newResults.hCornersCost = newQty * prev.prices.hCorner;
      if (key === 'giL') newResults.giLCost = newQty * prev.prices.giL;
      if (key === 'giC') newResults.giCCost = newQty * prev.prices.giC;
      if (key === 'rivets') newResults.rivetsCost = newQty * prev.prices.rivet;
      if (key === 'nails') newResults.nailsCost = newQty * prev.prices.nail;
      if (key === 'gum') newResults.gumCost = newQty * prev.prices.gum;
      if (key === 'ledLights') newResults.ledLightsCost = newQty * prev.prices.ledLight;
      if (key === 'superNails') newResults.superNailsCost = newQty * prev.prices.superNail;
      if (key === 'rivetGuns') newResults.rivetGunsCost = newQty * prev.prices.rivetGun;
      if (key === 'paperCutters') newResults.paperCuttersCost = newQty * prev.prices.paperCutter;
      if (key === 'customItem1Qty') newResults.customItem1Cost = newQty * prev.prices.customItem1;

      // Update total
      newResults.totalCost = 
        newResults.panelsCost + 
        newResults.topCornersCost + 
        newResults.hCornersCost + 
        newResults.giLCost + 
        newResults.giCCost + 
        newResults.rivetsCost + 
        newResults.nailsCost + 
        newResults.gumCost +
        newResults.ledLightsCost +
        newResults.superNailsCost +
        newResults.rivetGunsCost +
        newResults.paperCuttersCost +
        newResults.customItem1Cost;

      return newResults;
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="bg-white border-b px-6 py-4 flex items-center gap-4 sticky top-0 z-20">
        <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </Link>
        <div className="flex items-center gap-2">
          <Grid3x3 className="w-5 h-5 text-green-600" />
          <h1 className="text-lg font-bold text-slate-900">PVC Ceiling</h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-3xl font-black font-headline text-slate-900 tracking-tight">Standard Panel Calc</h2>
          <p className="text-slate-500 text-sm mt-1">Professional material estimation for flat ceilings.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <PanelCeilingForm onCalculate={handleCalculate} onReset={handleReset} />
          </div>
          <div className="lg:col-span-7">
            <PanelCeilingResults results={results} onUpdateQuantity={handleUpdateQuantity} />
          </div>
        </div>
      </main>
    </div>
  );
}