import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";
import { Wrench, Car, FileText, MessageSquare, DollarSign } from "lucide-react";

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
      <header className="border-b bg-card"><div className="container flex h-16 items-center justify-between"><Link href="/"><a className="flex items-center gap-2"><Wrench className="h-6 w-6 text-primary" /><span className="text-xl font-bold">LS Swap Pro</span></a></Link><div className="flex items-center gap-4"><span className="text-sm">{user?.name}</span><Button variant="outline" size="sm" onClick={() => logout().then(() => setLocation("/"))}>Logout</Button></div></div></header>
      <main className="container py-8"><h1 className="text-3xl font-bold mb-8">Dashboard</h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8"><Card><CardHeader><Car className="h-8 w-8 text-primary mb-2" /><CardTitle>Vehicles</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{vehicles.data?.length || 0}</p></CardContent></Card><Card><CardHeader><FileText className="h-8 w-8 text-primary mb-2" /><CardTitle>Projects</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{projects.data?.length || 0}</p></CardContent></Card><Card><CardHeader><FileText className="h-8 w-8 text-primary mb-2" /><CardTitle>Generate Guide</CardTitle></CardHeader><CardContent><Button asChild><Link href="/generate">Create Guide</Link></Button></CardContent></Card></div>
        <Card className="mb-8"><CardHeader><CardTitle>Decode VIN</CardTitle></CardHeader><CardContent><div className="flex gap-2"><Input placeholder="Enter 17-character VIN" value={vin} onChange={(e) => setVin(e.target.value.toUpperCase())} maxLength={17} /><Button onClick={handleDecodeVIN} disabled={vin.length !== 17}>Decode</Button></div></CardContent></Card>
        <div className="grid md:grid-cols-2 gap-6"><Card><CardHeader><CardTitle>My Vehicles</CardTitle></CardHeader><CardContent>{vehicles.data?.map(v => <div key={v.id} className="p-2 border-b">{v.year} {v.make} {v.model}</div>)}</CardContent></Card><Card><CardHeader><CardTitle>My Projects</CardTitle></CardHeader><CardContent>{projects.data?.map(p => <div key={p.id} className="p-2 border-b">{p.name}</div>)}</CardContent></Card></div>
      </main>
    </div>
  );
}
