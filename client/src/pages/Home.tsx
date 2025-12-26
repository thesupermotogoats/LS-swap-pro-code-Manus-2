import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { Wrench, Zap, BookOpen, MessageSquare, CheckCircle2, ArrowRight, Gauge, Shield, Users2, Sparkles } from "lucide-react";

export default function Home() {
  const { isAuthenticated } = useAuth();
  
  return (
    <div className="min-h-screen bg-background">
      {/* Animated mesh background */}
      <div className="fixed inset-0 mesh-gradient opacity-50 pointer-events-none"></div>
      
      {/* Modern Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 glass-card">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-3 group">
              <div className="relative">
                <Wrench className="h-9 w-9 text-primary transition-transform group-hover:rotate-12" />
                <div className="absolute inset-0 blur-xl bg-primary/30 group-hover:bg-primary/50 transition-all"></div>
              </div>
              <span className="text-2xl font-bold tracking-tight">LS SWAP <span className="text-gradient">PRO</span></span>
            </a>
          </Link>
          <nav className="flex items-center gap-8">
            <Link href="/pricing"><a className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Pricing</a></Link>
            {isAuthenticated ? (
              <Button size="lg" asChild className="glow-effect"><Link href="/dashboard">Dashboard</Link></Button>
            ) : (
              <Button size="lg" asChild className="glow-effect"><a href={getLoginUrl()}>Get Started</a></Button>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section with Image */}
      <section className="relative pt-40 pb-32 overflow-hidden">
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'url(/images/ls-swap-workshop.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.4) contrast(1.2)'}}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        <div className="container relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 rounded-full glass-card">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-primary">AI-Powered Professional Platform</span>
            </div>
            <h1 className="text-8xl font-black mb-8 leading-tight">
              Master Your<br/>
              <span className="text-gradient">LS Engine Swap</span>
            </h1>
            <p className="text-2xl text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto">
              Generate custom swap guides with NHTSA precision in minutes. Professional-grade instructions, wiring diagrams, and parts lists powered by AI.
            </p>
            <div className="flex gap-6 justify-center">
              {isAuthenticated ? (
                <Button size="lg" className="text-lg px-10 h-16 glow-effect group" asChild>
                  <Link href="/dashboard">
                    Open Dashboard <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              ) : (
                <>
                  <Button size="lg" className="text-lg px-10 h-16 glow-effect group" asChild>
                    <a href={getLoginUrl()}>
                      Start Free Trial <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="text-lg px-10 h-16 border-2 glass-card" asChild>
                    <Link href="/pricing">View Pricing</Link>
                  </Button>
                </>
              )}
            </div>
            <div className="flex gap-10 mt-14 text-sm text-muted-foreground justify-center">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary" /> No credit card required</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary" /> Cancel anytime</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary" /> 24/7 AI support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar with Animation */}
      <section className="relative py-16 border-y border-border/40 glass-card">
        <div className="container">
          <div className="grid grid-cols-3 gap-12">
            {[
              { label: 'Active Users', value: '2,500+' },
              { label: 'Guides Generated', value: '15,000+' },
              { label: 'Success Rate', value: '98%' }
            ].map(stat => (
              <div key={stat.label} className="text-center group">
                <div className="stat-number text-5xl font-black text-primary mb-3 group-hover:scale-110 transition-transform">{stat.value}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid with Enhanced Cards */}
      <section className="relative py-32">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="text-6xl font-black mb-6">Everything You Need</h2>
            <p className="text-2xl text-muted-foreground">Professional tools for professional results</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'VIN Decoder', desc: 'NHTSA database integration for instant vehicle specs and compatibility analysis with real-time validation' },
              { icon: BookOpen, title: 'AI Guide Generation', desc: 'Custom step-by-step instructions with wiring diagrams, torque specifications, and detailed part numbers' },
              { icon: MessageSquare, title: 'Expert Chat', desc: '24/7 AI assistant trained on thousands of successful LS swaps for personalized recommendations' },
              { icon: Gauge, title: 'Performance Tracking', desc: 'Monitor your swap progress, track parts installation, and manage project timelines effectively' },
              { icon: Shield, title: 'Verified Parts', desc: 'Curated parts database with affiliate links, compatibility charts, and trusted supplier recommendations' },
              { icon: Users2, title: 'Affiliate Program', desc: 'Earn 20% commission on every subscription you refer with detailed analytics and monthly payouts' }
            ].map(feature => (
              <Card key={feature.title} className="p-10 glass-card feature-card group cursor-pointer">
                <div className="relative z-10">
                  <feature.icon className="h-14 w-14 text-primary mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Image Showcase Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-black mb-6">Built by Mechanics,<br/>for Mechanics</h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Every guide is generated using real-world data from successful swaps, manufacturer specifications, and community expertise. No guesswork, just precision.
              </p>
              <ul className="space-y-4">
                {['Detailed wiring harness diagrams', 'Engine mount specifications', 'ECU programming guides', 'Transmission compatibility charts'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-lg">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl blur-3xl"></div>
              <img src="/images/engine-work.jpg" alt="LS Engine" className="relative rounded-2xl shadow-2xl parallax-image" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'url(/images/modern-garage.jpg)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
        <div className="container relative z-10 text-center">
          <h2 className="text-6xl font-black mb-8">Ready to Start Your Swap?</h2>
          <p className="text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Join thousands of mechanics who trust LS Swap Pro for their engine conversions
          </p>
          <Button size="lg" className="text-xl px-14 h-20 glow-effect group" asChild>
            <Link href="/pricing">
              Get Started Now <ArrowRight className="ml-3 h-7 w-7 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-border/40 py-16 glass-card">
        <div className="container">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Wrench className="h-7 w-7 text-primary" />
              <span className="text-xl font-bold">LS SWAP <span className="text-primary">PRO</span></span>
            </div>
            <p className="text-sm text-muted-foreground">&copy; 2025 LS Swap Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
