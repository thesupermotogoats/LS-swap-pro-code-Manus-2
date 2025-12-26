import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { Wrench, Zap, BookOpen, MessageSquare, CheckCircle2, ArrowRight, Gauge, Shield, Users2, Sparkles, Menu } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-background">
      {/* Animated mesh background */}
      <div className="fixed inset-0 mesh-gradient opacity-50 pointer-events-none"></div>
      
      {/* Modern Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 glass-card">
        <div className="container flex h-16 md:h-20 items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 md:gap-3 group">
              <div className="relative">
                <Wrench className="h-7 w-7 md:h-9 md:w-9 text-primary transition-transform group-hover:rotate-12" />
                <div className="absolute inset-0 blur-xl bg-primary/30 group-hover:bg-primary/50 transition-all"></div>
              </div>
              <span className="text-lg md:text-2xl font-bold tracking-tight">LS SWAP <span className="text-gradient">PRO</span></span>
            </a>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/pricing"><a className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Pricing</a></Link>
            {isAuthenticated ? (
              <Button size="lg" asChild className="glow-effect"><Link href="/dashboard">Dashboard</Link></Button>
            ) : (
              <Button size="lg" asChild className="glow-effect"><a href={getLoginUrl()}>Get Started</a></Button>
            )}
          </nav>
          
          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2">
            <Menu className="h-6 w-6 text-foreground" />
          </button>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border/40 glass-card">
            <div className="container py-4 space-y-3">
              <Link href="/pricing"><a className="block py-2 text-sm font-medium text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>Pricing</a></Link>
              {isAuthenticated ? (
                <Button asChild className="w-full glow-effect" onClick={() => setMobileMenuOpen(false)}><Link href="/dashboard">Dashboard</Link></Button>
              ) : (
                <Button asChild className="w-full glow-effect" onClick={() => setMobileMenuOpen(false)}><a href={getLoginUrl()}>Get Started</a></Button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section with Image */}
      <section className="relative pt-24 md:pt-40 pb-16 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'url(/images/ls-swap-workshop.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.4) contrast(1.2)'}}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        <div className="container relative z-10">
          <div className="max-w-5xl mx-auto text-center px-4">
            <div className="inline-flex items-center gap-2 px-4 md:px-5 py-1.5 md:py-2 mb-6 md:mb-8 rounded-full glass-card text-xs md:text-sm">
              <Sparkles className="h-3 w-3 md:h-4 md:w-4 text-primary" />
              <span className="font-semibold text-primary">AI-Powered Professional Platform</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black mb-6 md:mb-8 leading-tight">
              Master Your<br/>
              <span className="text-gradient">LS Engine Swap</span>
            </h1>
            <p className="text-base md:text-xl lg:text-2xl text-muted-foreground mb-8 md:mb-12 leading-relaxed max-w-3xl mx-auto">
              Generate custom swap guides with NHTSA precision in minutes. Professional-grade instructions, wiring diagrams, and parts lists powered by AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center">
              {isAuthenticated ? (
                <Button size="lg" className="text-base md:text-lg px-8 md:px-10 h-12 md:h-16 glow-effect group w-full sm:w-auto" asChild>
                  <Link href="/dashboard">
                    Open Dashboard <ArrowRight className="ml-2 h-5 w-5 md:h-6 md:w-6 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              ) : (
                <>
                  <Button size="lg" className="text-base md:text-lg px-8 md:px-10 h-12 md:h-16 glow-effect group w-full sm:w-auto" asChild>
                    <a href={getLoginUrl()}>
                      Start Free Trial <ArrowRight className="ml-2 h-5 w-5 md:h-6 md:w-6 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="text-base md:text-lg px-8 md:px-10 h-12 md:h-16 border-2 glass-card w-full sm:w-auto" asChild>
                    <Link href="/pricing">View Pricing</Link>
                  </Button>
                </>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 mt-8 md:mt-14 text-xs md:text-sm text-muted-foreground justify-center">
              <div className="flex items-center gap-2 justify-center"><CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-primary" /> No credit card required</div>
              <div className="flex items-center gap-2 justify-center"><CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-primary" /> Cancel anytime</div>
              <div className="flex items-center gap-2 justify-center"><CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-primary" /> 24/7 AI support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar with Animation */}
      <section className="relative py-8 md:py-16 border-y border-border/40 glass-card">
        <div className="container">
          <div className="grid grid-cols-3 gap-4 md:gap-12">
            {[
              { label: 'Active Users', value: '2,500+' },
              { label: 'Guides Generated', value: '15,000+' },
              { label: 'Success Rate', value: '98%' }
            ].map(stat => (
              <div key={stat.label} className="text-center group">
                <div className="stat-number text-2xl md:text-4xl lg:text-5xl font-black text-primary mb-1 md:mb-3 group-hover:scale-110 transition-transform">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid with Enhanced Cards */}
      <section className="relative py-16 md:py-32">
        <div className="container">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6">Everything You Need</h2>
            <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground">Professional tools for professional results</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: Zap, title: 'VIN Decoder', desc: 'NHTSA database integration for instant vehicle specs and compatibility analysis with real-time validation' },
              { icon: BookOpen, title: 'AI Guide Generation', desc: 'Custom step-by-step instructions with wiring diagrams, torque specifications, and detailed part numbers' },
              { icon: MessageSquare, title: 'Expert Chat', desc: '24/7 AI assistant trained on thousands of successful LS swaps for personalized recommendations' },
              { icon: Gauge, title: 'Performance Tracking', desc: 'Monitor your swap progress, track parts installation, and manage project timelines effectively' },
              { icon: Shield, title: 'Verified Parts', desc: 'Curated parts database with affiliate links, compatibility charts, and trusted supplier recommendations' },
              { icon: Users2, title: 'Affiliate Program', desc: 'Earn 20% commission on every subscription you refer with detailed analytics and monthly payouts' }
            ].map(feature => (
              <Card key={feature.title} className="p-6 md:p-10 glass-card feature-card group cursor-pointer">
                <div className="relative z-10">
                  <feature.icon className="h-10 w-10 md:h-14 md:w-14 text-primary mb-4 md:mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">{feature.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Image Showcase Section */}
      <section className="relative py-16 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 md:mb-6">Built by Mechanics,<br/>for Mechanics</h2>
              <p className="text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 leading-relaxed">
                Every guide is generated using real-world data from successful swaps, manufacturer specifications, and community expertise. No guesswork, just precision.
              </p>
              <ul className="space-y-3 md:space-y-4">
                {['Detailed wiring harness diagrams', 'Engine mount specifications', 'ECU programming guides', 'Transmission compatibility charts'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm md:text-base lg:text-lg">
                    <CheckCircle2 className="h-5 w-5 md:h-6 md:w-6 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative order-1 md:order-2">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl blur-3xl"></div>
              <img src="/images/engine-work.jpg" alt="LS Engine" className="relative rounded-2xl shadow-2xl parallax-image w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 md:py-32 overflow-hidden">
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'url(/images/modern-garage.jpg)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
        <div className="container relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 md:mb-8">Ready to Start Your Swap?</h2>
          <p className="text-base md:text-xl lg:text-2xl text-muted-foreground mb-8 md:mb-12 max-w-3xl mx-auto px-4">
            Join thousands of mechanics who trust LS Swap Pro for their engine conversions
          </p>
          <Button size="lg" className="text-base md:text-lg lg:text-xl px-10 md:px-14 h-14 md:h-20 glow-effect group w-full sm:w-auto" asChild>
            <Link href="/pricing">
              Get Started Now <ArrowRight className="ml-2 md:ml-3 h-5 w-5 md:h-7 md:w-7 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-border/40 py-8 md:py-16 glass-card">
        <div className="container">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 md:gap-3">
              <Wrench className="h-5 w-5 md:h-7 md:w-7 text-primary" />
              <span className="text-base md:text-xl font-bold">LS SWAP <span className="text-primary">PRO</span></span>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground text-center">&copy; 2025 LS Swap Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
