import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";
import { Wrench, Car, FileText, Zap, ArrowRight, Crown, Calendar, BookOpen, ShoppingCart, Users, ExternalLink } from "lucide-react";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [vin, setVin] = useState("");
  const vehicles = trpc.vehicles.list.useQuery();
  const projects = trpc.projects.list.useQuery();
  const subscriptionInfo = trpc.subscription.info.useQuery();
  const myGuides = trpc.guides.myGuides.useQuery();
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

  const formatDate = (date: Date | string | null | undefined) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const subInfo = subscriptionInfo.data;
  const isActive = subInfo?.status === 'active' || subInfo?.isAdmin;

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)' }}>
      {/* Header */}
      <header style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px', display: 'flex', height: '70px', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/"><a style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <Wrench style={{ height: '28px', width: '28px', color: '#ff4444' }} />
            <span style={{ fontSize: '20px', fontWeight: 800, color: '#fff' }}>LS SWAP <span style={{ color: '#ff4444' }}>PRO</span></span>
          </a></Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {subInfo?.isAdmin && <span style={{ background: 'linear-gradient(135deg, #ff4444, #ff6b00)', padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: 700, color: '#fff' }}>ADMIN</span>}
            <span style={{ fontSize: '14px', color: '#999' }}>{user?.name}</span>
            <Button variant="outline" size="sm" onClick={() => logout().then(() => setLocation("/"))} style={{ borderColor: 'rgba(255,255,255,0.2)', color: '#fff' }}>Logout</Button>
          </div>
        </div>
      </header>
      
      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '48px 24px' }}>
        {/* Page Title */}
        <div style={{ marginBottom: '48px' }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 900, color: '#fff', marginBottom: '8px' }}>Dashboard</h1>
          <p style={{ fontSize: '18px', color: '#888' }}>Manage your vehicles, guides, and subscription</p>
        </div>

        {/* Subscription Info Card */}
        <Card style={{ padding: '32px', marginBottom: '32px', background: isActive ? 'linear-gradient(135deg, rgba(255,68,68,0.15), rgba(255,107,0,0.1))' : 'rgba(255,255,255,0.03)', border: isActive ? '1px solid rgba(255,68,68,0.3)' : '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '12px', background: isActive ? 'linear-gradient(135deg, #ff4444, #ff6b00)' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Crown style={{ width: '28px', height: '28px', color: '#fff' }} />
              </div>
              <div>
                <div style={{ fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '4px' }}>
                  {subInfo?.isAdmin ? 'ADMIN ACCESS' : isActive ? 'PRO SUBSCRIBER' : 'FREE ACCOUNT'}
                </div>
                <div style={{ fontSize: '14px', color: '#888' }}>
                  {subInfo?.isAdmin ? 'Unlimited access to all features' : isActive ? 'Full access to guide generation' : 'Subscribe to generate custom guides'}
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              {isActive && !subInfo?.isAdmin && (
                <>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '12px', marginBottom: '4px' }}>
                      <Calendar style={{ width: '14px', height: '14px' }} /> STARTED
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: 600, color: '#fff' }}>{formatDate(subInfo?.startedAt)}</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '12px', marginBottom: '4px' }}>
                      <Calendar style={{ width: '14px', height: '14px' }} /> RENEWS
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: 600, color: '#fff' }}>{formatDate(subInfo?.endsAt)}</div>
                  </div>
                </>
              )}
              <div style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '12px', marginBottom: '4px' }}>
                  <Zap style={{ width: '14px', height: '14px' }} /> GUIDES LEFT
                </div>
                <div style={{ fontSize: '24px', fontWeight: 800, color: subInfo?.guidesRemaining ? '#4ade80' : '#ff4444' }}>
                  {subInfo?.isAdmin ? '∞' : subInfo?.guidesRemaining || 0}
                </div>
              </div>
            </div>
            
            {!isActive && (
              <Link href="/pricing">
                <Button style={{ background: 'linear-gradient(135deg, #ff4444, #ff6b00)', border: 'none', padding: '12px 24px', fontWeight: 700 }}>
                  Subscribe Now <ArrowRight style={{ width: '16px', height: '16px', marginLeft: '8px' }} />
                </Button>
              </Link>
            )}
          </div>
        </Card>
        
        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '48px' }}>
          <Card style={{ padding: '24px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.3s' }}>
            <Car style={{ width: '32px', height: '32px', color: '#ff4444', marginBottom: '12px' }} />
            <div style={{ fontSize: '36px', fontWeight: 900, color: '#fff', marginBottom: '4px' }}>{vehicles.data?.length || 0}</div>
            <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>Saved Vehicles</div>
          </Card>
          <Card style={{ padding: '24px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}>
            <FileText style={{ width: '32px', height: '32px', color: '#ff6b00', marginBottom: '12px' }} />
            <div style={{ fontSize: '36px', fontWeight: 900, color: '#fff', marginBottom: '4px' }}>{projects.data?.length || 0}</div>
            <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>Projects</div>
          </Card>
          <Card style={{ padding: '24px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}>
            <BookOpen style={{ width: '32px', height: '32px', color: '#4ade80', marginBottom: '12px' }} />
            <div style={{ fontSize: '36px', fontWeight: 900, color: '#fff', marginBottom: '4px' }}>{myGuides.data?.length || 0}</div>
            <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>My Guides</div>
          </Card>
          <Card onClick={() => setLocation("/generate")} style={{ padding: '24px', background: 'linear-gradient(135deg, rgba(255,68,68,0.15), rgba(255,107,0,0.1))', border: '1px solid rgba(255,68,68,0.3)', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.3s' }}>
            <Zap style={{ width: '32px', height: '32px', color: '#ff4444', marginBottom: '12px' }} />
            <div style={{ fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>Generate Guide</div>
            <div style={{ fontSize: '12px', color: '#888', display: 'flex', alignItems: 'center', gap: '8px' }}>Create new swap guide <ArrowRight style={{ width: '14px', height: '14px' }} /></div>
          </Card>
        </div>

        {/* VIN Decoder */}
        <Card style={{ padding: '32px', marginBottom: '32px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '24px' }}>Quick VIN Decoder</h2>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Input 
              placeholder="Enter 17-character VIN" 
              value={vin} 
              onChange={(e) => setVin(e.target.value.toUpperCase())} 
              maxLength={17} 
              style={{ flex: '1', minWidth: '280px', height: '52px', fontSize: '16px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff' }} 
            />
            <Button onClick={handleDecodeVIN} disabled={vin.length !== 17} style={{ height: '52px', padding: '0 32px', background: 'linear-gradient(135deg, #ff4444, #ff6b00)', border: 'none', fontWeight: 700 }}>
              Decode VIN
            </Button>
          </div>
        </Card>

        {/* Two Column Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px', marginBottom: '48px' }}>
          {/* My Vehicles */}
          <Card style={{ padding: '32px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Car style={{ width: '24px', height: '24px', color: '#ff4444' }} /> My Vehicles
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {vehicles.data?.length ? vehicles.data.map(v => (
                <div key={v.id} style={{ padding: '16px', borderRadius: '12px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ fontWeight: 700, color: '#fff', marginBottom: '4px' }}>{v.year} {v.make} {v.model}</div>
                  <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase' }}>{v.vehicleType} • VIN: {v.vin?.slice(-6)}</div>
                </div>
              )) : <p style={{ color: '#666', fontSize: '14px' }}>No vehicles yet. Decode a VIN to get started.</p>}
            </div>
          </Card>

          {/* My Guides */}
          <Card style={{ padding: '32px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <BookOpen style={{ width: '24px', height: '24px', color: '#4ade80' }} /> My Generated Guides
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {myGuides.data?.length ? myGuides.data.map(g => (
                <div key={g.id} style={{ padding: '16px', borderRadius: '12px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ fontWeight: 700, color: '#fff', marginBottom: '4px' }}>{g.title}</div>
                  <div style={{ fontSize: '12px', color: '#888' }}>{g.difficulty} • {g.estimatedTime}</div>
                </div>
              )) : <p style={{ color: '#666', fontSize: '14px' }}>No guides generated yet. Create your first swap guide!</p>}
            </div>
          </Card>
        </div>

        {/* Recommended Parts with Affiliate Links */}
        <Card style={{ padding: '32px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ShoppingCart style={{ width: '24px', height: '24px', color: '#ff6b00' }} /> Recommended Parts
          </h2>
          <p style={{ color: '#888', marginBottom: '24px', fontSize: '14px' }}>Quality parts from our trusted partners</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {[
              { name: "Hooker LS Swap Motor Mounts", price: "$299.95", link: "https://www.summitracing.com/parts/hkr-71223006hkr?utm_source=lsswappro&utm_medium=affiliate", store: "Summit Racing" },
              { name: "Holley Terminator X Max", price: "$1,499.95", link: "https://www.holley.com/products/fuel_systems/fuel_injection/terminator_x/terminator_x_max?utm_source=lsswappro&utm_medium=affiliate", store: "Holley" },
              { name: "PSI Standalone Wiring Harness", price: "$895.00", link: "https://www.psiconversion.com/collections/ls1-ls6-harnesses?utm_source=lsswappro&utm_medium=affiliate", store: "PSI Conversion" },
              { name: "Mishimoto Aluminum Radiator", price: "$399.95", link: "https://www.mishimoto.com/universal-aluminum-radiator.html?utm_source=lsswappro&utm_medium=affiliate", store: "Mishimoto" },
            ].map((part, i) => (
              <a key={i} href={part.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <div style={{ padding: '20px', borderRadius: '12px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', transition: 'all 0.3s', cursor: 'pointer' }}>
                  <div style={{ fontWeight: 700, color: '#fff', marginBottom: '8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {part.name}
                    <ExternalLink style={{ width: '14px', height: '14px', color: '#888' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#4ade80', fontWeight: 700 }}>{part.price}</span>
                    <span style={{ fontSize: '12px', color: '#888' }}>{part.store}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </Card>

        {/* Affiliate Program CTA */}
        <Card style={{ padding: '32px', background: 'linear-gradient(135deg, rgba(255,68,68,0.1), rgba(255,107,0,0.05))', border: '1px solid rgba(255,68,68,0.2)', borderRadius: '16px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Users style={{ width: '48px', height: '48px', color: '#ff4444' }} />
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#fff', marginBottom: '4px' }}>Join Our Affiliate Program</h3>
                <p style={{ color: '#888', fontSize: '14px' }}>Earn 20% commission on every subscription referral</p>
              </div>
            </div>
            <Button style={{ background: 'linear-gradient(135deg, #ff4444, #ff6b00)', border: 'none', padding: '12px 24px', fontWeight: 700 }}>
              Become an Affiliate <ArrowRight style={{ width: '16px', height: '16px', marginLeft: '8px' }} />
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
