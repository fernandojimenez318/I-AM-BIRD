"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Zap, CheckCircle2, Play, CreditCard, Copy, Wallet, Landmark, Coins, DollarSign, Timer, Flame } from "lucide-react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const productsData = [
  {
    id: 1,
    name: "Archivos VIP (Bloodstrike)",
    tag: "EL MÁS VENDIDO",
    video: "rlVpYpUC1BI",
    features: ["Aimassist", "Aimbot", "Recoil Control", "Hitbox", "Fps Boost"],
    prices: [
      { label: "30 Días", price: "$100 MXN" },
      { label: "6 Meses", price: "$200 MXN" },
      { 
        label: "Permanente", 
        price: "$240 MXN", 
        originalPrice: "$300 MXN", 
        highlight: true, 
        hasOffer: true 
      }
    ],
    whatsappMsg: "Hola Iambird Shoop, acabo de ver el video de Archivos VIP en la web y quiero mi acceso permanente. Aquí tengo mi comprobante."
  },
  {
    id: 2,
    name: "Inyector Premium",
    tag: "NUEVA VERSIÓN",
    video: "4TJlRJyte8Q",
    features: ["Aimassist", "Aimbot", "Recoil Control", "Hitbox", "Fps Boost"],
    prices: [
      { label: "30 Días", price: "$100 MXN" },
      { label: "60 Días", price: "$200 MXN" },
      { label: "90 Días", price: "$250 MXN" },
      { label: "120 Días", price: "$300 MXN" },
      { 
        label: "Permanente", 
        price: "$400 MXN", 
        originalPrice: "$500 MXN", 
        highlight: true, 
        hasOffer: true 
      }
    ],
    whatsappMsg: "Hola Iambird Shoop, acabo de ver el video de Inyector Premium en la web y quiero mi acceso permanente. Aquí tengo mi comprobante."
  },
  {
    id: 3,
    name: "Termux Aimbot Paquete",
    tag: "FULL SET-UP",
    slogan: "Acceso total: Termux + Inyector + Archivos",
    video: "vxUwwkaQ0AA",
    features: ["Aimbot Termux", "Inyector Premium", "Archivos VIP", "Recoil Zero", "Hitbox Master", "Fps Ultra"],
    prices: [
      { 
        label: "Permanente", 
        price: "$800 MXN", 
        originalPrice: "$1000 MXN", 
        highlight: true, 
        hasOffer: true 
      }
    ],
    whatsappMsg: "Hola Iambird Shoop, acabo de ver el video de Termux Aimbot Paquete en la web y quiero mi acceso permanente. Aquí tengo mi comprobante."
  }
];

const WHATSAPP_NUMBER = "+526651497461";

export function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState<typeof productsData[0] | null>(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [revealMethod, setRevealMethod] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes
  const { toast } = useToast();

  const isOfferActive = timeLeft > 0;

  useEffect(() => {
    if (timeLeft <= 0) return;
    const intervalId = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const animationSpeed = isOfferActive ? Math.max(0.5, (timeLeft / 3600) * 4) : 4;

  const handleBuy = (product: typeof productsData[0]) => {
    setSelectedProduct(product);
    setRevealMethod(null);
    setIsPaymentOpen(true);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copiado",
      description: `${label} copiado al portapapeles.`,
    });
  };

  const openWhatsApp = (msg: string) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {productsData.map((product) => (
        <Card 
          key={product.id} 
          onMouseEnter={() => setHoveredId(product.id)}
          onMouseLeave={() => setHoveredId(null)}
          className="group bg-black border-white/10 hover:border-primary transition-all duration-500 rounded-none flex flex-col glow-red/10 overflow-hidden"
        >
          {isOfferActive && product.prices.some(p => p.hasOffer) && (
            <div className="bg-primary py-1 px-4 text-center animate-pulse">
              <p className="text-[10px] font-black italic uppercase tracking-widest text-white flex items-center justify-center gap-2">
                <Flame className="w-3 h-3 fill-white" />
                🔥 OFERTA LIMITADA: 20% DE DESCUENTO ADICIONAL
              </p>
            </div>
          )}

          <CardHeader className="p-0 relative h-[380px] overflow-hidden bg-black">
            <Badge className="absolute top-4 left-4 z-20 rounded-none font-black italic bg-primary text-white px-3 py-1 text-xs uppercase">
              {product.tag}
            </Badge>
            
            <div className="absolute inset-0 z-0">
              {hoveredId === product.id ? (
                <iframe
                  className="w-full h-full object-cover"
                  src={`https://www.youtube.com/embed/${product.video}?autoplay=1&mute=1&loop=1&playlist=${product.video}&controls=0&modestbranding=1`}
                  title={product.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
              ) : (
                <>
                  <Image
                    src={`https://img.youtube.com/vi/${product.video}/hqdefault.jpg`}
                    alt={product.name}
                    fill
                    className="object-cover opacity-70 grayscale group-hover:grayscale-0 transition-all duration-700"
                    unoptimized
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <Play className="w-12 h-12 text-white/80 fill-current" />
                  </div>
                </>
              )}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/90 to-transparent z-10" />
            <div className="absolute bottom-6 left-6 z-20 space-y-1">
              <h3 className="text-3xl font-black uppercase tracking-tighter italic text-white text-glow-red">
                {product.name}
              </h3>
              {product.slogan && (
                <p className="text-[10px] font-black uppercase tracking-widest text-primary animate-pulse">{product.slogan}</p>
              )}
            </div>
          </CardHeader>

          <CardContent className="p-6 flex-grow space-y-6 bg-black">
            <div className="flex justify-between items-center mb-2">
               <h4 className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Especificaciones</h4>
               {isOfferActive && (
                 <div className="flex items-center gap-2 bg-red-950/40 border border-red-500/30 px-3 py-1.5 animate-pulse">
                   <Timer className="w-4 h-4 text-primary" />
                   <span className="digital-timer text-lg font-black text-primary tracking-widest leading-none">
                     {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                   </span>
                 </div>
               )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {product.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-[10px] font-bold uppercase text-zinc-400">
                  <CheckCircle2 className="w-3 h-3 text-primary" />
                  {feature}
                </div>
              ))}
            </div>

            <div className="space-y-1.5 pt-4 border-t border-white/5">
              {product.prices.map((p, i) => (
                <div key={i} className={`flex justify-between items-center p-2 border ${p.highlight ? 'border-primary/50 bg-primary/5' : 'border-white/5 bg-zinc-950'}`}>
                  <span className="text-[9px] font-bold uppercase text-zinc-500">{p.label}</span>
                  <div className="text-right">
                    {isOfferActive && p.hasOffer ? (
                      <>
                        <span className="text-[10px] text-zinc-500 line-through block leading-none mb-1">
                          {p.originalPrice}
                        </span>
                        <div className="flex items-center gap-2 justify-end">
                          <span className="text-sm font-black tracking-tighter block text-primary scale-110 drop-shadow-[0_0_8px_rgba(255,0,0,0.5)]">
                            {p.price}
                          </span>
                          <Badge variant="default" className="bg-yellow-400 text-black border-none rounded-none text-[8px] font-black uppercase px-2 py-0 animate-pulse-neon-yellow">
                            💥 ¡AHORRA 20%!
                          </Badge>
                        </div>
                      </>
                    ) : (
                      <span className={`text-sm font-black tracking-tighter block ${p.highlight ? 'text-primary' : 'text-zinc-200'}`}>
                        {p.originalPrice || p.price}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>

          <CardFooter className="p-6 pt-0 bg-black">
            <div 
              className="w-full p-[2px] bg-zinc-900 animate-neon-snake-green transition-all duration-300"
              style={{ '--neon-speed': `${animationSpeed}s` } as React.CSSProperties}
            >
              <Button 
                onClick={() => handleBuy(product)}
                className="relative w-full h-14 rounded-none font-black uppercase italic tracking-tighter text-lg bg-[#000500] hover:bg-zinc-950 text-white border-2 border-green-500/20 hover:border-green-500 transition-all glow-green z-10"
              >
                COMPRAR AHORA <Zap className="ml-2 w-5 h-5 fill-current text-green-500" />
              </Button>
            </div>
          </CardFooter>
        </Card>
      ))}

      <Dialog open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
        <DialogContent className="bg-black border-primary max-w-lg p-0 rounded-none overflow-hidden">
          <div className="p-8 space-y-6">
            <DialogHeader className="text-center">
              <DialogTitle className="text-3xl font-black italic uppercase tracking-tighter text-white">
                PASARELA DE PAGO
              </DialogTitle>
              <DialogDescription className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">
                Selecciona una plataforma para ver los datos de pago
              </DialogDescription>
            </DialogHeader>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <Button 
                variant="outline" 
                onClick={() => setRevealMethod('clabe')}
                className={`h-20 rounded-none border-white/10 flex flex-col gap-2 hover:border-primary hover:bg-primary/10 transition-all ${revealMethod === 'clabe' ? 'border-primary bg-primary/20' : ''}`}
              >
                <div className="w-8 h-8 relative">
                  <Landmark className="w-full h-full text-[#009EE3]" />
                </div>
                <span className="text-[8px] font-black uppercase">Mercado Pago</span>
              </Button>

              <Button 
                variant="outline" 
                onClick={() => setRevealMethod('oxxo')}
                className={`h-20 rounded-none border-white/10 flex flex-col gap-2 hover:border-primary hover:bg-primary/10 transition-all ${revealMethod === 'oxxo' ? 'border-primary bg-primary/20' : ''}`}
              >
                <CreditCard className="w-8 h-8 text-[#E11D48]" />
                <span className="text-[8px] font-black uppercase">OXXO Spin</span>
              </Button>

              <Button 
                variant="outline" 
                asChild
                className="h-20 rounded-none border-white/10 flex flex-col gap-2 hover:border-primary hover:bg-primary/10 transition-all"
              >
                <a href="https://www.paypal.me/MORALESARREDONDO161" target="_blank">
                  <Wallet className="w-8 h-8 text-[#003087]" />
                  <span className="text-[8px] font-black uppercase">PayPal</span>
                </a>
              </Button>

              <Button 
                variant="outline" 
                onClick={() => setRevealMethod('binance')}
                className={`h-20 rounded-none border-white/10 flex flex-col gap-2 hover:border-primary hover:bg-primary/10 transition-all ${revealMethod === 'binance' ? 'border-primary bg-primary/20' : ''}`}
              >
                <Coins className="w-8 h-8 text-[#F3BA2F]" />
                <span className="text-[8px] font-black uppercase">Binance (Crypto)</span>
              </Button>

              <Button 
                variant="outline" 
                onClick={() => setRevealMethod('lemon')}
                className={`h-20 rounded-none border-white/10 flex flex-col gap-2 hover:border-primary hover:bg-primary/10 transition-all ${revealMethod === 'lemon' ? 'border-primary bg-primary/20' : ''}`}
              >
                <DollarSign className="w-8 h-8 text-[#BCF01B]" />
                <span className="text-[8px] font-black uppercase">Lemoncash</span>
              </Button>

              <Button 
                variant="outline" 
                onClick={() => openWhatsApp("Quiero pagar con Oro por ID")}
                className="h-20 rounded-none border-primary/30 flex flex-col gap-2 hover:border-primary hover:bg-primary/20 bg-primary/5 transition-all"
              >
                <Zap className="w-8 h-8 text-[#FFD700] fill-current" />
                <span className="text-[8px] font-black uppercase">Oro por ID</span>
              </Button>
            </div>

            {revealMethod && (
              <div className="p-4 bg-zinc-950 border border-primary/20 animate-in fade-in zoom-in duration-300">
                {revealMethod === 'clabe' && (
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[9px] font-black text-primary uppercase">CLABE INTERBANCARIA</p>
                      <p className="text-sm font-mono text-white">722969010524343131</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => copyToClipboard("722969010524343131", "CLABE")}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                {revealMethod === 'oxxo' && (
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[9px] font-black text-primary uppercase">TARJETA SPIN OXXO</p>
                      <p className="text-sm font-mono text-white">2242170020835298</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => copyToClipboard("2242170020835298", "Tarjeta")}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                {revealMethod === 'binance' && (
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[9px] font-black text-primary uppercase">BINANCE UID (USDC)</p>
                      <p className="text-sm font-mono text-white">71761628</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => copyToClipboard("71761628", "Binance UID")}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                {revealMethod === 'lemon' && (
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[9px] font-black text-primary uppercase">LEMON TAG</p>
                      <p className="text-sm font-mono text-white">$brandonyahoo2812</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => copyToClipboard("$brandonyahoo2812", "Lemon Tag")}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            )}

            <div className="space-y-4">
              <Button
                onClick={() => openWhatsApp("¡Ya pagué! Aquí está mi comprobante, dame mi producto de Iambird Shoop ahora mismo")}
                className="w-full h-20 rounded-none font-black uppercase italic tracking-tighter text-2xl bg-primary hover:bg-primary/90 text-white border-none glow-red-intense animate-pulse-slow"
              >
                YA PAGUÉ (DESBLOQUEAR PRODUCTO)
              </Button>
              <p className="text-[9px] text-center text-zinc-600 uppercase tracking-widest font-bold leading-relaxed">
                * ENVÍA TU COMPROBANTE PARA ACCESO INMEDIATO.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}