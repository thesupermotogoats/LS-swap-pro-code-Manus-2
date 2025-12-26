import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";
import { Wrench, Loader2 } from "lucide-react";
import { Streamdown } from "streamdown";

export default function GenerateGuide() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [recipientVehicleId, setRecipientVehicleId] = useState("");
  const [engineId, setEngineId] = useState("");
  const [userGoals, setUserGoals] = useState("");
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
      <header className="border-b bg-card"><div className="container flex h-16 items-center justify-between"><Link href="/"><a className="flex items-center gap-2"><Wrench className="h-6 w-6 text-primary" /><span className="text-xl font-bold">LS Swap Pro</span></a></Link><Link href="/dashboard"><Button variant="outline">Back to Dashboard</Button></Link></div></header>
      <main className="container py-8 max-w-4xl"><h1 className="text-3xl font-bold mb-8">Generate Swap Guide</h1>
        <Card className="mb-8"><CardHeader><CardTitle>Select Your Configuration</CardTitle></CardHeader><CardContent className="space-y-4"><div><label className="block text-sm font-medium mb-2">Recipient Vehicle (Your Car)</label><Select value={recipientVehicleId} onValueChange={setRecipientVehicleId}><SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger><SelectContent>{vehicles.data?.filter(v => v.vehicleType === 'recipient').map(v => <SelectItem key={v.id} value={v.id.toString()}>{v.year} {v.make} {v.model}</SelectItem>)}</SelectContent></Select></div><div><label className="block text-sm font-medium mb-2">Target Engine</label><Select value={engineId} onValueChange={setEngineId}><SelectTrigger><SelectValue placeholder="Select engine" /></SelectTrigger><SelectContent>{engines.data?.map(e => <SelectItem key={e.id} value={e.id.toString()}>{e.name} - {e.displacement} ({e.horsepower}HP)</SelectItem>)}</SelectContent></Select></div><div><label className="block text-sm font-medium mb-2">Your Goals (Optional)</label><Textarea placeholder="e.g., Daily driver, budget build, max performance..." value={userGoals} onChange={(e) => setUserGoals(e.target.value)} rows={3} /></div><Button onClick={handleGenerate} disabled={generateGuide.isPending} className="w-full">{generateGuide.isPending ? <><Loader2 className="animate-spin mr-2" />Generating...</> : "Generate Guide"}</Button></CardContent></Card>
        {generatedGuide && <Card><CardHeader><CardTitle>{generatedGuide.title}</CardTitle></CardHeader><CardContent><div className="prose max-w-none"><Streamdown>{generatedGuide.content}</Streamdown></div></CardContent></Card>}
      </main>
    </div>
  );
}
