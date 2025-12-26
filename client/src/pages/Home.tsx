import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { Wrench, Zap, BookOpen, MessageSquare, CheckCircle2, ArrowRight, Gauge, Shield, Users2 } from "lucide-react";

export default function Home() {
  const { isAuthenticated } = useAuth();
  
  return (
    <div className="min-h-screen bg-background">
      {/* Modern Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-3 group">
              <div className="relative">
                <Wrench className="h-8 w-8 text-primary transition-transform group-hover:rotate-12" />
                <div className="absolute inset-0 blur-xl bg-primary/30 group-hover:bg-primary/50 transition-all"></div>
              </div>
              <span className="text-2xl font-bold tracking-tight">LS SWAP <span className="text-primary">PRO</span></span>
            </a>
          </Link>
          <nav className="flex items-center gap-8">
            <Link href="/pricing"><a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</a></Link>
            {isAuthenticated ? (
              <Button size="lg" asChild className="glow-effect"><Link href="/dashboard">Dashboard</Link></Button>
            ) : (
              <Button size="lg" asChild className="glow-effect"><a href={getLoginUrl()}>Get Started</a></Button>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5"></div>
        <div className="absolute inset-0 opacity-30" style={{backgroundImage: 'url(/images/hero-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.3)'}}></div>
        <div className="container relative z-10">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-2 mb-6 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-sm font-semibold text-primary">Professional LS Swap Platform</span>
            </div>
            <h1 className="text-7xl font-black mb-6 leading-tight">
              Master Your<br/>
              <span className="text-gradient">LS Engine Swap</span>
            </h1>
            <p className="text-2xl text-muted-foreground mb-10 leading-relaxed max-w-2xl">
              AI-powered guides with NHTSA precision. Generate custom swap instructions in minutes, not hours.
            </p>
            <div className="flex gap-4">
              {isAuthenticated ? (
                <Button size="lg" className="text-lg px-8 h-14 glow-effect group" asChild>
                  <Link href="/dashboard">
                    Open Dashboard <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              ) : (
                <>
                  <Button size="lg" className="text-lg px-8 h-14 glow-effect group" asChild>
                    <a href={getLoginUrl()}>
                      Start Free Trial <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="text-lg px-8 h-14 border-2" asChild>
                    <Link href="/pricing">View Pricing</Link>
                  </Button>
                </>
              )}
            </div>
            <div className="flex gap-8 mt-12 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary" /> No credit card required</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary" /> Cancel anytime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 border-y border-border/40 bg-card/50">
        <div className="container">
          <div className="grid grid-cols-3 gap-8">
            {[
              { label: 'Active Users', value: '2,500+' },
              { label: 'Guides Generated', value: '15,000+' },
              { label: 'Success Rate', value: '98%' }
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-black text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4">Everything You Need</h2>
            <p className="text-xl text-muted-foreground">Professional tools for professional results</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: 'VIN Decoder', desc: 'NHTSA database integration for instant vehicle specs and compatibility analysis' },
              { icon: BookOpen, title: 'AI Guide Generation', desc: 'Custom step-by-step instructions with wiring diagrams and torque specifications' },
              { icon: MessageSquare, title: 'Expert Chat', desc: '24/7 AI assistant trained on thousands of successful LS swaps' },
              { icon: Gauge, title: 'Performance Tracking', desc: 'Monitor your swap progress and track parts installation' },
              { icon: Shield, title: 'Verified Parts', desc: 'Curated parts database with affiliate links and compatibility charts' },
              { icon: Users2, title: 'Affiliate Program', desc: 'Earn 20% commission on every subscription you refer' }
            ].map(feature => (
              <Card key={feature.title} className="p-8 bg-card/50 border-border/40 hover:border-primary/40 transition-all group">
                <feature.icon className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5"></div>
        <div className="container relative z-10 text-center">
          <h2 className="text-5xl font-black mb-6">Ready to Start Your Swap?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join thousands of mechanics who trust LS Swap Pro for their engine conversions
          </p>
          <Button size="lg" className="text-lg px-12 h-16 glow-effect group" asChild>
            <Link href="/pricing">
              Get Started Now <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 bg-card/30">
        <div className="container">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Wrench className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">LS SWAP <span className="text-primary">PRO</span></span>
            </div>
            <p className="text-sm text-muted-foreground">&copy; 2025 LS Swap Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
