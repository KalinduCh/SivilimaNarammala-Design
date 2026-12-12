'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  User, 
  Mic,
  Calculator,
  LayoutGrid
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-6 pt-2 pointer-events-none sm:hidden">
      <div className="bg-slate-900/90 backdrop-blur-xl rounded-full shadow-2xl flex items-center justify-between p-2 pointer-events-auto max-w-md mx-auto relative overflow-hidden ring-1 ring-white/10">
        
        {/* Navigation Items */}
        <Link 
          href="/" 
          className={cn(
            "flex-1 flex flex-col items-center justify-center p-2 rounded-full transition-all",
            pathname === '/' ? "text-white bg-white/10" : "text-white/40"
          )}
        >
          <Home className="w-6 h-6" />
        </Link>

        <Link 
          href="/ceiling" 
          className={cn(
            "flex-1 flex flex-col items-center justify-center p-2 rounded-full transition-all",
            pathname.includes('/ceiling') ? "text-white bg-white/10" : "text-white/40"
          )}
        >
          <Calculator className="w-6 h-6" />
        </Link>

        {/* Center AI/Voice Action */}
        <div className="flex-1 flex justify-center -mt-6">
           <button className="w-14 h-14 rounded-full bg-gradient-to-br from-[#EC4899] to-[#F97316] shadow-lg flex items-center justify-center text-white ring-4 ring-slate-900 group active:scale-95 transition-transform">
             <Mic className="w-6 h-6 group-hover:scale-110 transition-transform" />
           </button>
        </div>

        <Link 
          href="/wall-designer" 
          className={cn(
            "flex-1 flex flex-col items-center justify-center p-2 rounded-full transition-all",
            pathname.includes('/wall-designer') ? "text-white bg-white/10" : "text-white/40"
          )}
        >
          <LayoutGrid className="w-6 h-6" />
        </Link>

        <Link 
          href="/cryptic-clear" 
          className={cn(
            "flex-1 flex flex-col items-center justify-center p-2 rounded-full transition-all",
            pathname.includes('/cryptic-clear') ? "text-white bg-white/10" : "text-white/40"
          )}
        >
          <User className="w-6 h-6" />
        </Link>

      </div>
    </nav>
  );
}
