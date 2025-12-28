import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Check, Wrench, Zap, Shield, Star } from "lucide-react";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

export default function Pricing() {
  const { isAuthenticated } = useAuth();
  const createCheckout = trpc.payments.createSubscriptionCheckout.useMutation();

  const handleSubscribe = async (plan: 'MONTHLY' | 'YEARLY') => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }
    try {
      const { url } = await createCheckout.mutateAsync({ plan });
      if (url) window.location.href = url;
    } catch (error: any) {
      toast.error(error.message || 'Failed to create checkout session');
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0d0d0d', color: '#f2f2f2' }}>
      {/* Header */}
      <header style={{ 
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        backgroundColor: 'rgba(13,13,13,0.95)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{ height: '4px', background: 'linear-gradient(90deg, #c41e3a 0%, #ff6b35 50%, #c41e3a 100%)' }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem', display: 'flex', height: '72px', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/">
            <a style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'inherit' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'linear-gradient(135deg, #c41e3a 0%, #a01830 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Wrench style={{ width: '24px', height: '24px', color: 'white' }} />
              </div>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>LS SWAP <span style={{ color: '#c41e3a' }}>PRO</span></span>
            </a>
          </Link>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Link href="/dashboard"><a style={{ color: '#999', textDecoration: 'none', fontWeight: 600 }}>DASHBOARD</a></Link>
            <Link href="/generate"><Button style={{ background: 'linear-gradient(135deg, #c41e3a 0%, #a01830 100%)' }}>GENERATE GUIDE</Button></Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '9999px', backgroundColor: 'rgba(196,30,58,0.15)', border: '1px solid rgba(196,30,58,0.3)', marginBottom: '24px' }}>
              <Zap style={{ width: '16px', height: '16px', color: '#c41e3a' }} />
              <span style={{ fontSize: '0.875rem', color: '#c41e3a', fontWeight: 600 }}>SIMPLE PRICING</span>
            </div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, marginBottom: '16px', lineHeight: 1.1 }}>
              Choose Your <span style={{ background: 'linear-gradient(135deg, #c41e3a 0%, #ff6b35 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Plan</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#888', maxWidth: '600px', margin: '0 auto' }}>
              Get access to professional LS swap guides, VIN decoder, and AI assistance. Cancel anytime.
            </p>
          </div>

          {/* Pricing Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', maxWidth: '900px', margin: '0 auto' }}>
            {/* Monthly Plan */}
            <Card style={{ 
              padding: '40px', 
              backgroundColor: 'rgba(26,26,26,0.8)', 
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ marginBottom: '32px' }}>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#c41e3a', letterSpacing: '0.1em', marginBottom: '8px' }}>MONTHLY</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span style={{ fontSize: '3.5rem', fontWeight: 900 }}>$29</span>
                  <span style={{ fontSize: '1.5rem', color: '#666' }}>.99/mo</span>
                </div>
                <p style={{ color: '#888', marginTop: '8px' }}>1 guide generation per month</p>
              </div>
              
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginBottom: '32px' }}>
                {['1 Guide Generation/Month', 'VIN Decoder Access', 'AI Chat Assistant', 'Parts Database', 'Project Tracking', 'Email Support'].map(feature => (
                  <li key={feature} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Check style={{ width: '20px', height: '20px', color: '#22c55e', flexShrink: 0 }} />
                    <span style={{ color: '#ccc' }}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                onClick={() => handleSubscribe('MONTHLY')}
                disabled={createCheckout.isPending}
                style={{ 
                  width: '100%', 
                  height: '56px', 
                  fontSize: '1.125rem', 
                  fontWeight: 700,
                  background: 'transparent',
                  border: '2px solid #c41e3a',
                  color: '#c41e3a',
                  borderRadius: '12px',
                  cursor: 'pointer'
                }}
              >
                {createCheckout.isPending ? 'Processing...' : 'Subscribe Monthly'}
              </Button>
            </Card>

            {/* Yearly Plan - Best Value */}
            <Card style={{ 
              padding: '40px', 
              background: 'linear-gradient(135deg, rgba(196,30,58,0.15) 0%, rgba(255,107,53,0.1) 100%)',
              border: '2px solid #c41e3a',
              borderRadius: '16px',
              position: 'relative',
              boxShadow: '0 0 40px rgba(196,30,58,0.3)'
            }}>
              {/* Best Value Badge */}
              <div style={{ 
                position: 'absolute', 
                top: '-16px', 
                left: '50%', 
                transform: 'translateX(-50%)',
                background: 'linear-gradient(135deg, #c41e3a 0%, #ff6b35 100%)',
                padding: '8px 24px',
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Star style={{ width: '16px', height: '16px', color: 'white', fill: 'white' }} />
                <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'white' }}>BEST VALUE</span>
              </div>
              
              <div style={{ marginBottom: '32px', marginTop: '16px' }}>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#ff6b35', letterSpacing: '0.1em', marginBottom: '8px' }}>YEARLY</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span style={{ fontSize: '3.5rem', fontWeight: 900 }}>$299</span>
                  <span style={{ fontSize: '1.5rem', color: '#666' }}>.99/yr</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                  <span style={{ color: '#22c55e', fontWeight: 700 }}>Save $60</span>
                  <span style={{ color: '#888' }}>• 17% off</span>
                </div>
              </div>
              
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginBottom: '32px' }}>
                {['12 Guide Generations/Year', 'VIN Decoder Access', 'AI Chat Assistant', 'Parts Database', 'Project Tracking', 'Priority Support', 'Early Access Features'].map(feature => (
                  <li key={feature} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <Check style={{ width: '20px', height: '20px', color: '#22c55e', flexShrink: 0 }} />
                    <span style={{ color: '#f2f2f2' }}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                onClick={() => handleSubscribe('YEARLY')}
                disabled={createCheckout.isPending}
                style={{ 
                  width: '100%', 
                  height: '56px', 
                  fontSize: '1.125rem', 
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #c41e3a 0%, #a01830 100%)',
                  border: 'none',
                  color: 'white',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 20px rgba(196,30,58,0.4)'
                }}
              >
                {createCheckout.isPending ? 'Processing...' : 'Subscribe Yearly'}
              </Button>
            </Card>
          </div>

          {/* Trust Badges */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '48px', marginTop: '60px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#666' }}>
              <Shield style={{ width: '24px', height: '24px', color: '#22c55e' }} />
              <span>Secure Checkout</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#666' }}>
              <Zap style={{ width: '24px', height: '24px', color: '#c41e3a' }} />
              <span>Instant Access</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#666' }}>
              <Check style={{ width: '24px', height: '24px', color: '#22c55e' }} />
              <span>Cancel Anytime</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
