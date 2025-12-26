import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";
import { Wrench, Loader2, Zap } from "lucide-react";
import { Streamdown } from "streamdown";

export default function GenerateGuide() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [recipientVehicleId, setRecipientVehicleId] = useState("");
  const [engineId, setEngineId] = useState("");
  const [generatedGuide, setGeneratedGuide] = useState<any>(null);
  
  const vehicles = trpc.vehicles.list.useQuery();
  const engines = trpc.engines.list.useQuery();
  const generateGuide = trpc.guides.generate.useMutation();

  const handleGenerate = async () => {
    if (!recipientVehicleId || !engineId) {
      return toast.error("Please select vehicle and engine");
    }
    if (user?.subscriptionStatus !== 'active') {
      toast.error("Active subscription required");
      setLocation("/pricing");
      return;
    }
    try {
      const result = await generateGuide.mutateAsync({
        recipientVehicleId: parseInt(recipientVehicleId),
        engineId: parseInt(engineId)
      });
      setGeneratedGuide(result.guide);
      toast.success("Guide generated successfully!");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/40 glass-card">
        <div className="container flex h-16 md:h-20 items-center justify-between">
          <Link href="/"><a className="flex items-center gap-2 md:gap-3"><Wrench className="h-6 w-6 md:h-7 md:w-7 text-primary" /><span className="text-lg md:text-xl font-bold">LS SWAP <span className="text-primary">PRO</span></span></a></Link>
          <Link href="/dashboard"><Button variant="outline" size="sm">Back to Dashboard</Button></Link>
        </div>
      </header>
      
      <main className="container py-8 md:py-12 max-w-5xl">
        <div className="mb-8 md:mb-12"><h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-2">Generate Swap Guide</h1><p className="text-base md:text-lg lg:text-xl text-muted-foreground">Create a custom LS swap guide for your vehicle</p></div>
        
        <Card className="p-6 md:p-10 mb-8 md:mb-12 glass-card">
          <div className="flex items-center gap-3 mb-6 md:mb-8"><Zap className="h-6 w-6 md:h-8 md:w-8 text-primary" /><h2 className="text-xl md:text-2xl font-bold">Configuration</h2></div>
          <div className="space-y-4 md:space-y-6">
            <div><label className="block text-xs md:text-sm font-semibold mb-2 md:mb-3 uppercase tracking-wider text-muted-foreground">Recipient Vehicle</label><Select value={recipientVehicleId} onValueChange={setRecipientVehicleId}><SelectTrigger className="h-12 md:h-14 text-base md:text-lg bg-background border-border/60"><SelectValue placeholder="Select your vehicle" /></SelectTrigger><SelectContent>{vehicles.data?.filter(v => v.vehicleType === 'recipient').map(v => <SelectItem key={v.id} value={v.id.toString()}>{v.year} {v.make} {v.model}</SelectItem>)}</SelectContent></Select></div>
            <div><label className="block text-xs md:text-sm font-semibold mb-2 md:mb-3 uppercase tracking-wider text-muted-foreground">Target Engine</label><Select value={engineId} onValueChange={setEngineId}><SelectTrigger className="h-12 md:h-14 text-base md:text-lg bg-background border-border/60"><SelectValue placeholder="Select LS engine" /></SelectTrigger><SelectContent>{engines.data?.map(e => <SelectItem key={e.id} value={e.id.toString()}>{e.name} - {e.displacement} ({e.horsepower}HP)</SelectItem>)}</SelectContent></Select></div>
            <Button onClick={handleGenerate} disabled={generateGuide.isPending} className="w-full h-12 md:h-16 text-base md:text-lg glow-effect">{generateGuide.isPending ? <><Loader2 className="animate-spin mr-2 h-5 w-5" />Generating Your Guide...</> : "Generate Guide"}</Button>
          </div>
        </Card>
        
        {generatedGuide && <Card className="p-6 md:p-10 glass-card"><h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">{generatedGuide.title}</h2><div className="prose prose-invert max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-li:text-muted-foreground text-sm md:text-base"><Streamdown>{generatedGuide.content}</Streamdown></div></Card>}
      </main>
    </div>
  );
}
