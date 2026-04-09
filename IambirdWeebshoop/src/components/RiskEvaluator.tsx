
"use client";

import { useState } from "react";
import { evaluateAntiCheatRisk, type EvaluateAntiCheatRiskOutput } from "@/ai/flows/evaluate-anti-cheat-risk-flow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, ShieldAlert, ShieldCheck, Loader2, Sparkles } from "lucide-react";

export function RiskEvaluator() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EvaluateAntiCheatRiskOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await evaluateAntiCheatRisk({
        productName: formData.get("productName") as string,
        productFeatures: formData.get("productFeatures") as string,
        gameUsageScenario: formData.get("gameUsageScenario") as string,
      });
      setResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const riskColors = {
    Low: "text-green-500",
    Medium: "text-yellow-500",
    High: "text-orange-500",
    "Very High": "text-red-500",
  };

  const riskIcons = {
    Low: <ShieldCheck className="w-8 h-8 text-green-500" />,
    Medium: <ShieldCheck className="w-8 h-8 text-yellow-500" />,
    High: <ShieldAlert className="w-8 h-8 text-orange-500" />,
    "Very High": <AlertCircle className="w-8 h-8 text-red-500" />,
  };

  return (
    <Card className="bg-zinc-950 border-white/10 rounded-none overflow-hidden">
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Producto de AiamBird</Label>
              <Input 
                name="productName" 
                placeholder="Ej: Inyector VIP BloodStrike" 
                className="bg-black border-white/10 rounded-none h-12 text-sm focus:ring-primary uppercase tracking-tighter font-bold"
                required
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Funcionalidades Activas</Label>
              <Input 
                name="productFeatures" 
                placeholder="Ej: Aimbot 30, No Recoil, ESP" 
                className="bg-black border-white/10 rounded-none h-12 text-sm focus:ring-primary uppercase tracking-tighter font-bold"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Tu Escenario de Juego (Detallado)</Label>
            <Textarea 
              name="gameUsageScenario" 
              placeholder="Describe cómo planeas jugar. Ej: 'Uso aimbot solo cuando hay pelea intensa, juego rankeds 3 horas al día, intento disimular el wallhack...'" 
              className="bg-black border-white/10 rounded-none min-h-[120px] text-sm focus:ring-primary uppercase tracking-tighter font-bold"
              required
            />
          </div>
          
          <Button 
            type="submit" 
            disabled={loading}
            className="w-full h-14 bg-primary hover:bg-primary/90 rounded-none font-black uppercase italic tracking-tighter text-lg glow-red"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Sparkles className="mr-2 w-5 h-5" /> Iniciar Análisis AI</>}
          </Button>
        </form>

        {result && (
          <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row items-center gap-6 p-6 border border-white/10 bg-black">
              <div className="shrink-0 p-4 border border-white/5 bg-zinc-900">
                {riskIcons[result.riskLevel as keyof typeof riskIcons]}
              </div>
              <div className="text-center md:text-left space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Nivel de Riesgo Estimado</p>
                <h3 className={`text-4xl font-black uppercase tracking-tighter italic ${riskColors[result.riskLevel as keyof typeof riskColors]}`}>
                  {result.riskLevel}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-sm font-black uppercase tracking-widest border-l-2 border-primary pl-3">Detalles del Análisis</h4>
                <div className="p-4 bg-zinc-900 border border-white/5">
                  <p className="text-xs text-zinc-400 leading-relaxed uppercase tracking-tight font-medium">
                    {result.assessmentDetails}
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-black uppercase tracking-widest border-l-2 border-accent pl-3">Recomendaciones VIP</h4>
                <div className="p-4 bg-zinc-900 border border-white/5">
                  <p className="text-xs text-zinc-400 leading-relaxed uppercase tracking-tight font-medium">
                    {result.recommendations}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-primary/5 border border-primary/20 text-center">
              <p className="text-[10px] text-primary font-bold uppercase tracking-[0.2em]">
                ⚠️ Recuerda: Ningún software es 100% infalible. Juega con inteligencia.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
