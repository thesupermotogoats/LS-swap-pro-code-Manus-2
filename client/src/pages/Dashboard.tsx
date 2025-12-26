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
      <header className="border-b border-border/40 glass-card">
        <div className="container flex h-16 md:h-20 items-center justify-between">
          <Link href="/"><a className="flex items-center gap-2 md:gap-3"><Wrench className="h-6 w-6 md:h-7 md:w-7 text-primary" /><span className="text-lg md:text-xl font-bold">LS SWAP <span className="text-primary">PRO</span></span></a></Link>
          <div className="flex items-center gap-3 md:gap-6"><span className="text-xs md:text-sm font-medium hidden sm:inline">{user?.name}</span><Button variant="outline" size="sm" onClick={() => logout().then(() => setLocation("/"))}>Logout</Button></div>
        </div>
      </header>
      
      <main className="container py-8 md:py-12">
        <div className="mb-8 md:mb-12"><h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-2">Dashboard</h1><p className="text-base md:text-lg lg:text-xl text-muted-foreground">Manage your vehicles and swap projects</p></div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
          <Card className="p-6 md:p-8 bg-gradient-to-br from-card to-card/50 border-border/40 hover:border-primary/40 transition-all group">
            <Car className="h-8 w-8 md:h-10 md:w-10 text-primary mb-3 md:mb-4 group-hover:scale-110 transition-transform" />
            <div className="text-3xl md:text-4xl font-black mb-2">{vehicles.data?.length || 0}</div>
            <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">Vehicles</div>
          </Card>
          <Card className="p-6 md:p-8 bg-gradient-to-br from-card to-card/50 border-border/40 hover:border-primary/40 transition-all group">
            <FileText className="h-8 w-8 md:h-10 md:w-10 text-primary mb-3 md:mb-4 group-hover:scale-110 transition-transform" />
            <div className="text-3xl md:text-4xl font-black mb-2">{projects.data?.length || 0}</div>
            <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">Projects</div>
          </Card>
          <Card className="p-6 md:p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/40 hover:border-primary transition-all group cursor-pointer sm:col-span-2 lg:col-span-1" onClick={() => setLocation("/generate")}>
            <Zap className="h-8 w-8 md:h-10 md:w-10 text-primary mb-3 md:mb-4 group-hover:scale-110 transition-transform" />
            <div className="text-lg md:text-xl font-bold mb-2">Generate Guide</div>
            <div className="text-xs md:text-sm text-muted-foreground flex items-center gap-2">Create new swap guide <ArrowRight className="h-4 w-4" /></div>
          </Card>
        </div>

        <Card className="p-6 md:p-8 mb-8 md:mb-12 glass-card">
          <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Decode VIN</h2>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4"><Input placeholder="Enter 17-character VIN" value={vin} onChange={(e) => setVin(e.target.value.toUpperCase())} maxLength={17} className="text-base md:text-lg h-12 md:h-14 bg-background border-border/60" /><Button onClick={handleDecodeVIN} disabled={vin.length !== 17} size="lg" className="px-6 md:px-8 glow-effect h-12 md:h-14 w-full sm:w-auto">Decode</Button></div>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <Card className="p-6 md:p-8 glass-card">
            <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">My Vehicles</h2>
            <div className="space-y-3">{vehicles.data?.length ? vehicles.data.map(v => <div key={v.id} className="p-4 rounded-lg bg-background border border-border/40 hover:border-primary/40 transition-all"><div className="font-semibold text-sm md:text-base">{v.year} {v.make} {v.model}</div><div className="text-xs md:text-sm text-muted-foreground">{v.vehicleType}</div></div>) : <p className="text-sm md:text-base text-muted-foreground">No vehicles yet. Decode a VIN to get started.</p>}</div>
          </Card>
          <Card className="p-6 md:p-8 glass-card">
            <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">My Projects</h2>
            <div className="space-y-3">{projects.data?.length ? projects.data.map(p => <div key={p.id} className="p-4 rounded-lg bg-background border border-border/40 hover:border-primary/40 transition-all"><div className="font-semibold text-sm md:text-base">{p.name}</div><div className="text-xs md:text-sm text-muted-foreground">{p.status}</div></div>) : <p className="text-sm md:text-base text-muted-foreground">No projects yet. Generate a guide to start.</p>}</div>
          </Card>
        </div>
      </main>
    </div>
  );
}
