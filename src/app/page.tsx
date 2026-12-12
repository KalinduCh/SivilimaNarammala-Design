
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Construction, LayoutPanelLeft, PanelsTopLeft, Grid3x3, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="container mx-auto flex items-center p-4">
          <Construction className="w-6 h-6 mr-2 text-primary" />
          <h1 className="text-xl font-bold font-headline text-foreground">
            DesignPro - Sivilima Narammala
          </h1>
        </div>
      </header>
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-foreground tracking-tight">
            Your Modern Interior Design Toolkit
          </h2>
          <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
            Calculate materials, visualize feature walls, and generate professional quotes for your next project.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {/* Suspended Ceiling Card */}
          <Link href="/ceiling">
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <PanelsTopLeft className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Suspended Ceiling</CardTitle>
                    <CardDescription className="text-xs">2x2 grid ceiling projects.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="aspect-video relative rounded-md overflow-hidden">
                  <Image src="https://picsum.photos/seed/ceiling/600/400" alt="Suspended Ceiling" fill className="object-cover" data-ai-hint="2x2 ceiling" />
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  Estimate panels, tees, wires, and costs. Perfect for renovations.
                </p>
              </CardContent>
            </Card>
          </Link>
          
          {/* Panel Ceiling Card */}
          <Link href="/panel-ceiling">
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Grid3x3 className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Panel Ceiling</CardTitle>
                    <CardDescription className="text-xs">PVC panel ceilings.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="aspect-video relative rounded-md overflow-hidden">
                  <Image src="https://picsum.photos/seed/pvc/600/400" alt="PVC Panel Ceiling" fill className="object-cover" data-ai-hint="PVC ceiling panel" />
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  Calculate materials for PVC i-Panel ceilings and GI framework.
                </p>
              </CardContent>
            </Card>
          </Link>

          {/* Wall Designer Card */}
          <Link href="/wall-designer">
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full flex flex-col">
              <CardHeader>
                 <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <LayoutPanelLeft className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Wall Designer</CardTitle>
                    <CardDescription className="text-xs">TV and feature walls.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="aspect-video relative rounded-md overflow-hidden">
                   <Image src="https://picsum.photos/seed/wall/600/400" alt="Modern Wall Design" fill className="object-cover" data-ai-hint="wall panel interior" />
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  Design and visualize feature walls with fluted panels and LEDs.
                </p>
              </CardContent>
            </Card>
          </Link>

          {/* CrypticClear Utility Card */}
          <Link href="/cryptic-clear">
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-accent/20 cursor-pointer h-full flex flex-col">
              <CardHeader>
                 <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-accent/10">
                    <ShieldCheck className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">CrypticClear</CardTitle>
                    <CardDescription className="text-xs">Prices & Cheque Writer.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="aspect-video relative rounded-md overflow-hidden bg-accent/5 flex items-center justify-center">
                   <ShieldCheck className="w-16 h-16 text-accent/20" />
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  Secret price codewords, profit margin tools, and LKR cheque writer.
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </main>
      <footer className="py-6 md:px-8 md:py-0 border-t mt-12">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
            &copy; {new Date().getFullYear()} Kalindu Athapaththu
          </p>
        </div>
      </footer>
    </div>
  );
}
