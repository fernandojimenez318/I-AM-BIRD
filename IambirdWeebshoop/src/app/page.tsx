
import { ProductGrid } from "@/components/ProductGrid";
import { SalesLog } from "@/components/SalesLog";
import { Shield, Zap, Target, Cpu, Youtube, MessageSquare, Send, Disc } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <SalesLog />

      <header className="pt-16 pb-12 text-center bg-black">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-9xl font-black italic uppercase tracking-tighter leading-none text-white text-glow-red mb-4">
            IAMBIRD <span className="text-primary">SHOOP</span>
          </h1>
          <p className="text-muted-foreground uppercase text-xs tracking-[0.5em] font-bold animate-pulse">
            Elite Gaming Software & Precision Tools
          </p>
        </div>
      </header>

      <section className="py-12 border-y border-white/5 bg-zinc-950/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-2">
              <Shield className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-black text-glow-red uppercase tracking-tighter">100% Antiban</h3>
              <p className="text-[10px] text-muted-foreground uppercase">Kernel Level Security</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <Zap className="w-8 h-8 text-accent" />
              <h3 className="text-xl font-black uppercase tracking-tighter">Entrega Inmediata</h3>
              <p className="text-[10px] text-muted-foreground uppercase">Auto-Activation</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <Target className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-black uppercase tracking-tighter">Precisión Letal</h3>
              <p className="text-[10px] text-muted-foreground uppercase">Smart Aim Logic</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <Cpu className="w-8 h-8 text-accent" />
              <h3 className="text-xl font-black uppercase tracking-tighter">Bajo Consumo</h3>
              <p className="text-[10px] text-muted-foreground uppercase">PC Low Resources Opt.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="shop" className="py-24 bg-gaming-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
             <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase italic">
                Catálogo <span className="text-primary">Iambird</span>
             </h2>
             <p className="text-muted-foreground max-w-2xl mx-auto uppercase text-sm tracking-widest">
                Elige tu arma. Dominación asegurada.
             </p>
          </div>
          <ProductGrid />
        </div>
      </section>

      <footer className="py-20 border-t border-white/5 bg-black">
        <div className="container mx-auto px-4 text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-black italic tracking-tighter uppercase text-white">
              IAMBIRD <span className="text-primary">SHOOP</span>
            </h2>
            <div className="h-1 w-24 bg-primary mx-auto" />
          </div>
          
          <div className="flex flex-wrap justify-center gap-8">
            <a href="https://youtube.com/@iambirdvip?si=QUQEtow3xhOzyBTG" target="_blank" className="flex flex-col items-center gap-3 p-6 border border-white/5 hover:border-primary hover:bg-primary/5 transition-all w-32 group">
              <Youtube className="w-8 h-8 text-red-600 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-black uppercase tracking-widest">YouTube</span>
            </a>
            <a href="https://www.tiktok.com/@iambirdbs?_r=1&_t=ZS-95Ir8wPAnJq" target="_blank" className="flex flex-col items-center gap-3 p-6 border border-white/5 hover:border-primary hover:bg-primary/5 transition-all w-32 group">
              <MessageSquare className="w-8 h-8 text-zinc-200 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-black uppercase tracking-widest">TikTok</span>
            </a>
            <a href="https://t.me/+ms9tmkM-PqAzMmIx" target="_blank" className="flex flex-col items-center gap-3 p-6 border border-white/5 hover:border-primary hover:bg-primary/5 transition-all w-32 group">
              <Send className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-black uppercase tracking-widest">Telegram</span>
            </a>
            <div className="flex flex-col items-center gap-3 p-6 border border-white/5 w-48 bg-zinc-950">
              <Disc className="w-8 h-8 text-indigo-400" />
              <span className="text-[10px] font-black uppercase tracking-widest">Discord</span>
              <span className="text-[8px] text-zinc-500 font-bold">iambirdofficial_90114</span>
            </div>
          </div>

          <div className="space-y-4 pt-12">
            <p className="text-[9px] text-zinc-600 uppercase tracking-[0.6em] font-black">
              © 2026 IAMBIRD SHOOP. DOMINACIÓN TOTAL ASEGURADA.
            </p>
            <div className="flex justify-center gap-4">
              <div className="w-1 h-1 bg-zinc-800" />
              <div className="w-1 h-1 bg-zinc-800" />
              <div className="w-1 h-1 bg-zinc-800" />
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
