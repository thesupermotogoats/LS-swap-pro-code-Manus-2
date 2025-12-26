import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";
import { Wrench, Car, FileText, Zap, ArrowRight } from "lucide-react";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [vin, setVin] = useState("");
  const vehicles = trpc.vehicles.list.useQuery();
  const projects = trpc.projects.list.useQuery();
  const decodeVIN = trpc.vehicles.decodeVIN.useMutation();
  const createVehicle = trpc.vehicles.create.useMutation();

  const handleDecodeVIN = async () => {
    if (vin.length !== 17) return toast.error("VIN must be 17 characters");
    try {
      const result = await decodeVIN.mutateAsync({ vin });
      toast.success("VIN decoded successfully");
      await createVehicle.mutateAsync({ vin, year: result.spec.year, make: result.spec.make, model: result.spec.model, vehicleType: 'recipient', specifications: JSON.stringify(result.spec) });
      vehicles.refetch();
      setVin("");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-xl">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/"><a className="flex items-center gap-3"><Wrench className="h-7 w-7 text-primary" /><span className="text-xl font-bold">LS SWAP <span className="text-primary">PRO</span></span></a></Link>
          <div className="flex items-center gap-6"><span className="text-sm font-medium">{user?.name}</span><Button variant="outline" onClick={() => logout().then(() => setLocation("/"))}>Logout</Button></div>
        </div>
      </header>
      
      <main className="container py-12">
        <div className="mb-12"><h1 className="text-5xl font-black mb-2">Dashboard</h1><p className="text-xl text-muted-foreground">Manage your vehicles and swap projects</p></div>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-8 bg-gradient-to-br from-card to-card/50 border-border/40 hover:border-primary/40 transition-all group">
            <Car className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <div className="text-4xl font-black mb-2">{vehicles.data?.length || 0}</div>
            <div className="text-sm text-muted-foreground uppercase tracking-wider">Vehicles</div>
          </Card>
          <Card className="p-8 bg-gradient-to-br from-card to-card/50 border-border/40 hover:border-primary/40 transition-all group">
            <FileText className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <div className="text-4xl font-black mb-2">{projects.data?.length || 0}</div>
            <div className="text-sm text-muted-foreground uppercase tracking-wider">Projects</div>
          </Card>
          <Card className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/40 hover:border-primary transition-all group cursor-pointer" onClick={() => setLocation("/generate")}>
            <Zap className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <div className="text-xl font-bold mb-2">Generate Guide</div>
            <div className="text-sm text-muted-foreground flex items-center gap-2">Create new swap guide <ArrowRight className="h-4 w-4" /></div>
          </Card>
        </div>

        <Card className="p-8 mb-12 bg-card/50 border-border/40">
          <h2 className="text-2xl font-bold mb-6">Decode VIN</h2>
          <div className="flex gap-4"><Input placeholder="Enter 17-character VIN" value={vin} onChange={(e) => setVin(e.target.value.toUpperCase())} maxLength={17} className="text-lg h-14 bg-background border-border/60" /><Button onClick={handleDecodeVIN} disabled={vin.length !== 17} size="lg" className="px-8 glow-effect">Decode</Button></div>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 bg-card/50 border-border/40">
            <h2 className="text-2xl font-bold mb-6">My Vehicles</h2>
            <div className="space-y-3">{vehicles.data?.length ? vehicles.data.map(v => <div key={v.id} className="p-4 rounded-lg bg-background border border-border/40 hover:border-primary/40 transition-all"><div className="font-semibold">{v.year} {v.make} {v.model}</div><div className="text-sm text-muted-foreground">{v.vehicleType}</div></div>) : <p className="text-muted-foreground">No vehicles yet. Decode a VIN to get started.</p>}</div>
          </Card>
          <Card className="p-8 bg-card/50 border-border/40">
            <h2 className="text-2xl font-bold mb-6">My Projects</h2>
            <div className="space-y-3">{projects.data?.length ? projects.data.map(p => <div key={p.id} className="p-4 rounded-lg bg-background border border-border/40 hover:border-primary/40 transition-all"><div className="font-semibold">{p.name}</div><div className="text-sm text-muted-foreground">{p.status}</div></div>) : <p className="text-muted-foreground">No projects yet. Generate a guide to start.</p>}</div>
          </Card>
        </div>
      </main>
    </div>
  );
}
