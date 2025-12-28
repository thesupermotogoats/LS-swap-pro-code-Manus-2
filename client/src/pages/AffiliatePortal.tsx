import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { DollarSign, Copy, TrendingUp, Users, Wrench, Share2 } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";

export default function AffiliatePortal() {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);
  const affiliateQuery = trpc.affiliate.dashboard.useQuery(undefined, { enabled: !!user });
  const affiliateSignup = trpc.affiliate.signup.useMutation();

  const data = affiliateQuery.data;
  const isAffiliate = user?.isAffiliate;

  const handleSignup = async () => {
    try {
      await affiliateSignup.mutateAsync();
      toast.success('Welcome to the affiliate program!');
      affiliateQuery.refetch();
    } catch (error) {
      toast.error('Failed to join affiliate program');
    }
  };

  const copyCode = () => {
    if (data?.code) {
      navigator.clipboard.writeText(data.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('Affiliate code copied!');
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
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/pricing"><a style={{ color: '#999', textDecoration: 'none', fontWeight: 600, letterSpacing: '0.1em', fontSize: '0.875rem' }}>PRICING</a></Link>
            <Link href="/dashboard"><a style={{ color: '#999', textDecoration: 'none', fontWeight: 600, letterSpacing: '0.1em', fontSize: '0.875rem' }}>DASHBOARD</a></Link>
            <Link href="/generate"><Button style={{ background: 'linear-gradient(135deg, #c41e3a 0%, #a01830 100%)' }}>GENERATE GUIDE</Button></Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          {/* Header */}
          <div style={{ marginBottom: '48px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '9999px', backgroundColor: 'rgba(196,30,58,0.15)', border: '1px solid rgba(196,30,58,0.3)', marginBottom: '24px' }}>
              <Share2 style={{ width: '16px', height: '16px', color: '#c41e3a' }} />
              <span style={{ fontSize: '0.875rem', color: '#c41e3a', fontWeight: 600 }}>AFFILIATE PROGRAM</span>
            </div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '16px', lineHeight: 1.1 }}>
              Earn <span style={{ background: 'linear-gradient(135deg, #c41e3a 0%, #ff6b35 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Commissions</span>
            </h1>
            <p style={{ fontSize: '1.125rem', color: '#888', maxWidth: '600px' }}>
              Join our affiliate program and earn 20% commission on every subscription you refer.
            </p>
          </div>

          {!isAffiliate ? (
            // Signup Section
            <Card style={{ background: 'linear-gradient(135deg, rgba(196,30,58,0.1) 0%, rgba(255,107,53,0.05) 100%)', border: '1px solid rgba(196,30,58,0.3)', borderRadius: '16px', padding: '40px', textAlign: 'center', marginBottom: '48px' }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '16px' }}>Ready to Start Earning?</h2>
              <p style={{ color: '#888', marginBottom: '24px', maxWidth: '500px', margin: '0 auto 24px' }}>
                Join our affiliate program today and start earning 20% commission on every subscription you refer. No setup fees, no limits.
              </p>
              <Button
                onClick={handleSignup}
                disabled={affiliateSignup.isPending}
                style={{ background: 'linear-gradient(135deg, #c41e3a 0%, #a01830 100%)' }}
              >
                {affiliateSignup.isPending ? 'Joining...' : 'Join Affiliate Program'}
              </Button>
            </Card>
          ) : (
            // Dashboard Section
            <>
              {/* Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                <Card style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span style={{ fontSize: '0.875rem', color: '#888', fontWeight: 600 }}>TOTAL EARNINGS</span>
                    <DollarSign style={{ width: '20px', height: '20px', color: '#c41e3a' }} />
                  </div>
                  <p style={{ fontSize: '2rem', fontWeight: 900, color: '#c41e3a' }}>
                    ${(data?.earnings?.total || 0).toFixed(2)}
                  </p>
                </Card>

                <Card style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span style={{ fontSize: '0.875rem', color: '#888', fontWeight: 600 }}>PENDING</span>
                    <TrendingUp style={{ width: '20px', height: '20px', color: '#ff6b35' }} />
                  </div>
                  <p style={{ fontSize: '2rem', fontWeight: 900, color: '#ff6b35' }}>
                    ${(data?.earnings?.pending || 0).toFixed(2)}
                  </p>
                </Card>

                <Card style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span style={{ fontSize: '0.875rem', color: '#888', fontWeight: 600 }}>PAID</span>
                    <Users style={{ width: '20px', height: '20px', color: '#4ade80' }} />
                  </div>
                  <p style={{ fontSize: '2rem', fontWeight: 900, color: '#4ade80' }}>
                    ${(data?.earnings?.paid || 0).toFixed(2)}
                  </p>
                </Card>
              </div>

              {/* Referral Code */}
              <Card style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '32px', marginBottom: '32px' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>Your Referral Code</h2>
                <p style={{ color: '#888', marginBottom: '16px' }}>Share this code with your audience to earn commissions on their subscriptions.</p>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                  <input
                    type="text"
                    value={data?.code || ''}
                    readOnly
                    style={{
                      flex: 1,
                      padding: '12px 16px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'rgba(255,255,255,0.05)',
                      color: '#c41e3a',
                      fontSize: '1rem',
                      fontWeight: 600,
                      fontFamily: 'monospace'
                    }}
                  />
                  <Button
                    onClick={copyCode}
                    style={{ background: 'rgba(196,30,58,0.2)', color: '#c41e3a' }}
                  >
                    <Copy style={{ width: '18px', height: '18px' }} />
                  </Button>
                </div>
                <p style={{ fontSize: '0.875rem', color: '#666' }}>
                  {copied ? '✓ Copied to clipboard!' : 'Click to copy your unique referral code'}
                </p>
              </Card>

              {/* Commissions Table */}
              <Card style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>Recent Commissions</h2>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                        <th style={{ padding: '12px', textAlign: 'left', color: '#888', fontWeight: 600, fontSize: '0.875rem' }}>REFERRAL</th>
                        <th style={{ padding: '12px', textAlign: 'left', color: '#888', fontWeight: 600, fontSize: '0.875rem' }}>AMOUNT</th>
                        <th style={{ padding: '12px', textAlign: 'left', color: '#888', fontWeight: 600, fontSize: '0.875rem' }}>STATUS</th>
                        <th style={{ padding: '12px', textAlign: 'left', color: '#888', fontWeight: 600, fontSize: '0.875rem' }}>DATE</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data?.commissions && data.commissions.length > 0 ? (
                        data.commissions.map((commission: any, idx: number) => (
                          <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <td style={{ padding: '12px', color: '#ccc' }}>User #{commission.referredUserId}</td>
                            <td style={{ padding: '12px', color: '#c41e3a', fontWeight: 600 }}>${commission.amount.toFixed(2)}</td>
                            <td style={{ padding: '12px' }}>
                              <span style={{
                                padding: '4px 12px',
                                borderRadius: '9999px',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                background: commission.status === 'paid' ? 'rgba(74,222,128,0.2)' : 'rgba(255,193,7,0.2)',
                                color: commission.status === 'paid' ? '#4ade80' : '#ffc107'
                              }}>
                                {commission.status.toUpperCase()}
                              </span>
                            </td>
                            <td style={{ padding: '12px', color: '#888' }}>
                              {new Date(commission.createdAt).toLocaleDateString()}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4} style={{ padding: '24px', textAlign: 'center', color: '#666' }}>
                            No commissions yet. Start sharing your referral code!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            </>
          )}

          {/* How It Works */}
          <div style={{ marginTop: '48px', padding: '32px', background: 'rgba(196,30,58,0.1)', border: '1px solid rgba(196,30,58,0.3)', borderRadius: '12px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '24px' }}>How It Works</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#c41e3a', marginBottom: '8px' }}>1</div>
                <h3 style={{ fontWeight: 700, marginBottom: '8px' }}>Share Your Code</h3>
                <p style={{ color: '#888', fontSize: '0.875rem' }}>Share your unique referral code with your audience via social media, email, or your website.</p>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#ff6b35', marginBottom: '8px' }}>2</div>
                <h3 style={{ fontWeight: 700, marginBottom: '8px' }}>They Subscribe</h3>
                <p style={{ color: '#888', fontSize: '0.875rem' }}>When someone uses your code to subscribe, they get 10% off their first month.</p>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#4ade80', marginBottom: '8px' }}>3</div>
                <h3 style={{ fontWeight: 700, marginBottom: '8px' }}>You Earn</h3>
                <p style={{ color: '#888', fontSize: '0.875rem' }}>You earn 20% commission on every subscription they maintain. Payouts monthly.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ 
        padding: '2rem 0',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(26,26,26,0.5)',
        textAlign: 'center'
      }}>
        <p style={{ color: '#666', fontSize: '0.875rem' }}>
          © 2024 LS Swap Pro. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
