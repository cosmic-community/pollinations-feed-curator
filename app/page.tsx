import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Filter, Zap } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-4 text-center bg-grid-slate-900/[0.04] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-slate-900 -z-10" />
      
      <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent pb-2">
            AI Image Stream Curator
          </h1>
          <p className="text-xl text-slate-400">
            Watch, filter, and save real-time generations from the Pollinations.ai feed.
            Built with Next.js 16 and Cosmic CMS.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left py-8">
          <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl backdrop-blur-sm">
            <Zap className="w-8 h-8 text-yellow-400 mb-3" />
            <h3 className="font-semibold text-white mb-1">Real-time Stream</h3>
            <p className="text-sm text-slate-400">Connect directly to the SSE feed to see images the moment they are generated.</p>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl backdrop-blur-sm">
            <Filter className="w-8 h-8 text-blue-400 mb-3" />
            <h3 className="font-semibold text-white mb-1">Smart Filtering</h3>
            <p className="text-sm text-slate-400">Filter by model, safety rating, size, or prompt keywords instantly.</p>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl backdrop-blur-sm">
            <img src="https://cdn.cosmicjs.com/b67de7d0-c810-11ed-b01d-23d7b265c299-logo508x500.svg" className="w-8 h-8 mb-3 opacity-80" alt="Cosmic" />
            <h3 className="font-semibold text-white mb-1">Save to CMS</h3>
            <p className="text-sm text-slate-400">One-click save curated images directly to your Cosmic bucket.</p>
          </div>
        </div>

        <Link href="/feed">
          <Button size="lg" className="h-14 px-8 text-lg gap-2 bg-blue-600 hover:bg-blue-700">
            Start Curating <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
      </div>
    </main>
  );
}