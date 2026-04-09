"use client";

import { useEffect, useState } from "react";
import { UserCheck } from "lucide-react";

const names = ["Killer_88", "Ghost_99", "Legend_BS", "User_01", "Nexus_Vip", "Zero_God", "Pro_Payer", "War_Master", "Titan_Kill", "Sniper_Elite", "Alpha_One", "Viper_X"];
const products = ["Paquete Termux Full", "Archivos VIP Permanente", "Inyector Premium", "Combo Supremo"];
const times = ["Justo ahora", "45 seg", "1 min", "2 min", "5 min"];

export function SalesLog() {
  const [sales, setSales] = useState<any[]>([]);

  useEffect(() => {
    // Generar log inicial con mayor variedad
    const generateSale = () => ({
      user: names[Math.floor(Math.random() * names.length)],
      product: products[Math.floor(Math.random() * products.length)],
      time: times[Math.floor(Math.random() * times.length)]
    });

    const initial = Array.from({ length: 20 }).map(generateSale);
    setSales([...initial, ...initial]);

    // Rotar cada 45 segundos simulado mediante el scroll dinámico ya existente
  }, []);

  return (
    <div className="w-full bg-black/95 border-b border-white/10 py-3 overflow-hidden sticky top-0 z-[60] backdrop-blur-xl">
      <div className="flex animate-marquee whitespace-nowrap gap-12 items-center">
        {sales.map((sale, idx) => (
          <div key={idx} className="flex items-center gap-3 px-6 py-1 border-r border-white/5 last:border-0">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_12px_#ff0000]" />
            <span className="text-[10px] font-black uppercase tracking-tight text-zinc-500">
              <span className="text-zinc-200">[{sale.user}]</span> compró <span className="text-primary italic">{sale.product}</span> <span className="text-zinc-700 font-bold ml-1">hace {sale.time}</span>
            </span>
            <UserCheck className="w-3 h-3 text-primary/40" />
          </div>
        ))}
      </div>
    </div>
  );
}
