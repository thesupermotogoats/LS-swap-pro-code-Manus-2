import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Mail, Phone, MapPin, Send, Wrench } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitContact = trpc.contact.submit.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitContact.mutateAsync(formData);
      toast.success('Message sent! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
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
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '9999px', backgroundColor: 'rgba(196,30,58,0.15)', border: '1px solid rgba(196,30,58,0.3)', marginBottom: '24px' }}>
              <Mail style={{ width: '16px', height: '16px', color: '#c41e3a' }} />
              <span style={{ fontSize: '0.875rem', color: '#c41e3a', fontWeight: 600 }}>GET IN TOUCH</span>
            </div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '16px', lineHeight: 1.1 }}>
              Contact <span style={{ background: 'linear-gradient(135deg, #c41e3a 0%, #ff6b35 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>LS Swap Pro</span>
            </h1>
            <p style={{ fontSize: '1.125rem', color: '#888', maxWidth: '600px', margin: '0 auto' }}>
              Have questions about our guides or subscription? We're here to help. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '48px' }}>
            {/* Contact Info Cards */}
            <Card style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'rgba(196,30,58,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail style={{ width: '24px', height: '24px', color: '#c41e3a' }} />
                </div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Email</h3>
              </div>
              <p style={{ color: '#999', marginBottom: '8px' }}>Send us an email anytime</p>
              <a href="mailto:support@lsswappro.com" style={{ color: '#c41e3a', textDecoration: 'none', fontWeight: 600 }}>support@lsswappro.com</a>
            </Card>

            <Card style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'rgba(196,30,58,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone style={{ width: '24px', height: '24px', color: '#c41e3a' }} />
                </div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Phone</h3>
              </div>
              <p style={{ color: '#999', marginBottom: '8px' }}>Call us Monday to Friday</p>
              <a href="tel:+1-555-0123" style={{ color: '#c41e3a', textDecoration: 'none', fontWeight: 600 }}>+1 (555) 0123</a>
            </Card>

            <Card style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'rgba(196,30,58,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MapPin style={{ width: '24px', height: '24px', color: '#c41e3a' }} />
                </div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Response Time</h3>
              </div>
              <p style={{ color: '#999', marginBottom: '8px' }}>We typically respond within</p>
              <p style={{ color: '#c41e3a', fontWeight: 600 }}>24 hours</p>
            </Card>
          </div>

          {/* Contact Form */}
          <Card style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '32px', maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '24px' }}>Send us a Message</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px', color: '#ccc' }}>Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.05)',
                    color: '#f2f2f2',
                    fontSize: '1rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px', color: '#ccc' }}>Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.05)',
                    color: '#f2f2f2',
                    fontSize: '1rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px', color: '#ccc' }}>Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="How can we help?"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.05)',
                    color: '#f2f2f2',
                    fontSize: '1rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px', color: '#ccc' }}>Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us what's on your mind..."
                  rows={5}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.05)',
                    color: '#f2f2f2',
                    fontSize: '1rem',
                    boxSizing: 'border-box',
                    fontFamily: 'inherit',
                    resize: 'vertical'
                  }}
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                style={{
                  background: 'linear-gradient(135deg, #c41e3a 0%, #a01830 100%)',
                  padding: '12px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  opacity: isSubmitting ? 0.7 : 1
                }}
              >
                <Send style={{ width: '18px', height: '18px' }} />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </Card>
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
