"use client";

import { Button } from "@/components/ui/button";
import { ShieldCheck, ChevronRight, Zap } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

export function HeroSection() {
  return (
    <section className="relative w-full h-[80vh] flex items-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <Image
          src={PlaceHolderImages[0].imageUrl}
          alt="Iambird Hero"
          fill
          className="object-cover opacity-30 grayscale"
          data-ai-hint="gaming action"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>
      
      <div className="container relative z-10 mx-auto px-4 md:px-8">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-primary/20 border border-primary/30 backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-black tracking-widest uppercase text-primary">Status: Indetectable</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-black italic uppercase tracking-tighter leading-none text-white">
            IAMBIRD <span className="text-primary">SHOOP</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground uppercase tracking-wide font-bold max-w-2xl leading-tight">
            ACCESO EXCLUSIVO A LAS MEJORES HERRAMIENTAS DE PRECISIÓN PARA BLOODSTRIKE Y WARZONE.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-tighter italic h-16 px-10 rounded-none glow-red text-xl">
              <a href="#shop">VER PRODUCTOS <ChevronRight className="ml-2 w-6 h-6" /></a>
            </Button>
            <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 text-white font-black uppercase tracking-tighter italic h-16 px-10 rounded-none text-xl">
              <Zap className="mr-2 w-6 h-6 fill-primary text-primary" /> SETUP SUPREMO
            </Button>
          </div>
        </div>
      </div>

      {/* Lineas de escaneo decorativas */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] z-20 opacity-20" />
    </section>
  );
}
