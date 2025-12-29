import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { getLoginUrl } from "@/const";
import { 
  Wrench, Zap, Shield, ChevronRight, Gauge, 
  Cable, ArrowRight, CheckCircle2,
  Cpu, Settings, Database, Menu, X
} from "lucide-react";
import { useState } from "react";
import LiveChatWidget from "@/components/LiveChatWidget";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0d0d0d', color: '#f2f2f2' }}>
      {/* Navigation */}
      <header style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        zIndex: 50, 
        backgroundColor: 'rgba(13,13,13,0.95)', 
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        {/* GM Racing Stripe */}
        <div style={{ 
          height: '4px', 
          background: 'linear-gradient(90deg, #c41e3a 0%, #ff6b35 50%, #c41e3a 100%)' 
        }} />
        
        <div style={{ 
          maxWidth: '1280px', 
          margin: '0 auto', 
          padding: '0 1rem',
          display: 'flex',
          height: '72px',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <Link href="/">
            <a style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'inherit' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '10px', 
                background: 'linear-gradient(135deg, #c41e3a 0%, #a01830 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 20px rgba(196,30,58,0.4)'
              }}>
                <Wrench style={{ width: '24px', height: '24px', color: 'white' }} />
              </div>
              <span style={{ 
                fontSize: '1.5rem', 
                fontFamily: "'Bebas Neue', sans-serif",
                letterSpacing: '0.05em'
              }}>
                LS SWAP <span style={{ color: '#c41e3a' }}>PRO</span>
              </span>
            </a>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex md:items-center">
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <Link href="/pricing">
              <a style={{ 
                fontSize: '0.875rem', 
                fontWeight: 600, 
                letterSpacing: '0.1em',
                color: '#999',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}>PRICING</a>
            </Link>
            <Link href="/dashboard">
              <a style={{ 
                fontSize: '0.875rem', 
                fontWeight: 600, 
                letterSpacing: '0.1em',
                color: '#999',
                textDecoration: 'none'
              }}>DASHBOARD</a>
            </Link>
            {isAuthenticated ? (
              <Link href="/generate">
                <Button className="glow-effect" style={{ letterSpacing: '0.05em' }}>GENERATE GUIDE</Button>
              </Link>
            ) : (
              <a href={getLoginUrl()}>
                <Button className="glow-effect" style={{ letterSpacing: '0.05em' }}>GET STARTED</Button>
              </a>
            )}
            </div>
          </nav>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden"
            style={{ padding: '8px', background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}
          >
            {mobileMenuOpen ? <X style={{ width: '24px', height: '24px' }} /> : <Menu style={{ width: '24px', height: '24px' }} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{ 
            borderTop: '1px solid rgba(255,255,255,0.1)', 
            backgroundColor: '#1a1a1a',
            padding: '1rem'
          }} className="md:hidden">
            <Link href="/pricing">
              <a style={{ display: 'block', padding: '12px 0', fontWeight: 600, letterSpacing: '0.1em', textDecoration: 'none', color: 'white' }} onClick={() => setMobileMenuOpen(false)}>PRICING</a>
            </Link>
            <Link href="/dashboard">
              <a style={{ display: 'block', padding: '12px 0', fontWeight: 600, letterSpacing: '0.1em', textDecoration: 'none', color: 'white' }} onClick={() => setMobileMenuOpen(false)}>DASHBOARD</a>
            </Link>
            {isAuthenticated ? (
              <Link href="/generate">
                <Button className="glow-effect" style={{ width: '100%', marginTop: '8px' }} onClick={() => setMobileMenuOpen(false)}>GENERATE GUIDE</Button>
              </Link>
            ) : (
              <a href={getLoginUrl()}>
                <Button className="glow-effect" style={{ width: '100%', marginTop: '8px' }}>GET STARTED</Button>
              </a>
            )}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section style={{ 
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '80px',
        position: 'relative',
        background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 50%, #0d0d0d 100%)'
      }}>
        {/* Background Glow */}
        <div style={{ 
          position: 'absolute', 
          top: '20%', 
          left: '10%', 
          width: '400px', 
          height: '400px', 
          background: 'radial-gradient(circle, rgba(196,30,58,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }} />
        <div style={{ 
          position: 'absolute', 
          bottom: '20%', 
          right: '10%', 
          width: '400px', 
          height: '400px', 
          background: 'radial-gradient(circle, rgba(255,107,53,0.1) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }} />
        
        <div style={{ 
          maxWidth: '1280px', 
          margin: '0 auto', 
          padding: '3rem 1rem',
          position: 'relative',
          zIndex: 10,
          width: '100%'
        }}>
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            {/* Badge */}
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px',
              padding: '8px 16px',
              background: 'rgba(196,30,58,0.1)',
              border: '1px solid rgba(196,30,58,0.3)',
              borderRadius: '50px',
              marginBottom: '2rem'
            }}>
              <Gauge style={{ width: '16px', height: '16px', color: '#c41e3a' }} />
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#c41e3a', letterSpacing: '0.15em' }}>
                PROFESSIONAL LS SWAP PLATFORM
              </span>
            </div>
            
            {/* Main Headline */}
            <h1 style={{ 
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3rem, 10vw, 6rem)',
              lineHeight: 1,
              marginBottom: '1.5rem',
              letterSpacing: '0.02em'
            }}>
              <span style={{ display: 'block' }}>MASTER YOUR</span>
              <span style={{ 
                display: 'block',
                background: 'linear-gradient(135deg, #c41e3a 0%, #ff6b35 50%, #c41e3a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>LS ENGINE SWAP</span>
            </h1>
            
            <p style={{ 
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: '#999',
              marginBottom: '2.5rem',
              maxWidth: '700px',
              margin: '0 auto 2.5rem',
              lineHeight: 1.7
            }}>
              Generate custom swap guides with <span style={{ color: '#c41e3a', fontWeight: 600 }}>NHTSA VIN precision</span>. 
              Professional-grade instructions, wiring diagrams with pin colors, and complete parts lists powered by AI.
            </p>
            
            {/* CTA Buttons */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column',
              gap: '1rem',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: '3rem'
            }} className="sm:flex-row">
              {isAuthenticated ? (
                <Link href="/generate">
                  <Button size="lg" className="glow-effect" style={{ 
                    padding: '1.25rem 2.5rem', 
                    fontSize: '1rem',
                    letterSpacing: '0.05em',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    GENERATE SWAP GUIDE
                    <ArrowRight style={{ width: '20px', height: '20px' }} />
                  </Button>
                </Link>
              ) : (
                <a href={getLoginUrl()}>
                  <Button size="lg" className="glow-effect" style={{ 
                    padding: '1.25rem 2.5rem', 
                    fontSize: '1rem',
                    letterSpacing: '0.05em',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    START FREE
                    <ArrowRight style={{ width: '20px', height: '20px' }} />
                  </Button>
                </a>
              )}
              <Link href="/pricing">
                <Button variant="outline" size="lg" style={{ 
                  padding: '1.25rem 2.5rem', 
                  fontSize: '1rem',
                  letterSpacing: '0.05em',
                  border: '2px solid rgba(255,255,255,0.2)',
                  background: 'transparent',
                  color: 'white'
                }}>
                  VIEW PLANS
                </Button>
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '2rem',
              fontSize: '0.875rem',
              color: '#777'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 style={{ width: '18px', height: '18px', color: '#c41e3a' }} />
                <span>No Credit Card Required</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 style={{ width: '18px', height: '18px', color: '#c41e3a' }} />
                <span>Cancel Anytime</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 style={{ width: '18px', height: '18px', color: '#c41e3a' }} />
                <span>24/7 AI Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ 
        padding: '4rem 0',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(26,26,26,0.5)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '2rem'
          }} className="md:grid-cols-4">
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                color: '#c41e3a',
                textShadow: '0 0 30px rgba(196,30,58,0.5)'
              }}>2,500+</div>
              <div style={{ fontSize: '0.875rem', color: '#777', letterSpacing: '0.1em' }}>ACTIVE USERS</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                color: '#c41e3a',
                textShadow: '0 0 30px rgba(196,30,58,0.5)'
              }}>15,000+</div>
              <div style={{ fontSize: '0.875rem', color: '#777', letterSpacing: '0.1em' }}>GUIDES GENERATED</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                color: '#ff6b35',
                textShadow: '0 0 30px rgba(255,107,53,0.5)'
              }}>98%</div>
              <div style={{ fontSize: '0.875rem', color: '#777', letterSpacing: '0.1em' }}>SUCCESS RATE</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                color: '#ff6b35',
                textShadow: '0 0 30px rgba(255,107,53,0.5)'
              }}>50+</div>
              <div style={{ fontSize: '0.875rem', color: '#777', letterSpacing: '0.1em' }}>LS/VORTEC ENGINES</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '5rem 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ 
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              marginBottom: '1rem',
              letterSpacing: '0.05em'
            }}>EVERYTHING YOU NEED</h2>
            <p style={{ fontSize: '1.125rem', color: '#777' }}>Professional tools for professional results</p>
          </div>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: '1.5rem'
          }} className="md:grid-cols-2 lg:grid-cols-3">
            {/* Feature Cards */}
            {[
              { icon: Zap, title: 'VIN DECODER', desc: 'Instant NHTSA vPIC API integration decodes complete vehicle specs including engine, transmission, rear end, wheels, and tires.', color: '#c41e3a' },
              { icon: Cable, title: 'WIRING DIAGRAMS', desc: 'Pin-by-pin wiring diagrams with exact wire colors, connector types, ECU pinouts, and repinning instructions.', color: '#ff6b35' },
              { icon: Cpu, title: 'AI-POWERED', desc: 'Advanced AI generates comprehensive guides with step-by-step instructions tailored to your specific vehicle combination.', color: '#c41e3a' },
              { icon: Settings, title: 'CUSTOM OPTIONS', desc: 'Choose factory decoded parts or select custom engine, transmission, and rear end combinations for your build.', color: '#ff6b35' },
              { icon: Database, title: 'PARTS DATABASE', desc: 'Complete parts lists with compatibility charts, estimated costs, and affiliate links to purchase directly.', color: '#c41e3a' },
              { icon: Shield, title: 'EXPERT ACCURACY', desc: 'Guides built on real-world swap experience with torque specs, safety warnings, and troubleshooting tips.', color: '#ff6b35' }
            ].map((feature, i) => (
              <Card key={i} style={{ 
                padding: '2rem',
                background: 'linear-gradient(180deg, rgba(26,26,26,0.8) 0%, rgba(13,13,13,0.9) 100%)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                transition: 'all 0.3s ease'
              }} className="feature-card">
                <div style={{ 
                  width: '56px', 
                  height: '56px', 
                  borderRadius: '12px',
                  background: `${feature.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem'
                }}>
                  <feature.icon style={{ width: '28px', height: '28px', color: feature.color }} />
                </div>
                <h3 style={{ 
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '1.5rem',
                  marginBottom: '0.75rem',
                  letterSpacing: '0.05em'
                }}>{feature.title}</h3>
                <p style={{ color: '#999', lineHeight: 1.6 }}>{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ 
        padding: '5rem 0',
        background: 'rgba(26,26,26,0.3)',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ 
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              marginBottom: '1rem',
              letterSpacing: '0.05em'
            }}>HOW IT WORKS</h2>
            <p style={{ fontSize: '1.125rem', color: '#777' }}>Three simple steps to your custom swap guide</p>
          </div>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: '3rem',
            maxWidth: '900px',
            margin: '0 auto'
          }} className="md:grid-cols-3">
            {[
              { num: '1', title: 'ENTER VIN NUMBERS', desc: 'Input your recipient and donor vehicle VINs for automatic decoding', color: '#c41e3a' },
              { num: '2', title: 'CUSTOMIZE OPTIONS', desc: 'Choose factory parts or select custom drivetrain components', color: '#ff6b35' },
              { num: '3', title: 'GENERATE GUIDE', desc: 'Get your comprehensive swap guide with wiring diagrams instantly', color: '#c41e3a' }
            ].map((step, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: `${step.color}20`,
                  border: `2px solid ${step.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}>
                  <span style={{ 
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '2rem',
                    color: step.color
                  }}>{step.num}</span>
                </div>
                <h3 style={{ 
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '1.25rem',
                  marginBottom: '0.75rem',
                  letterSpacing: '0.05em'
                }}>{step.title}</h3>
                <p style={{ color: '#999' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Guides Section */}
      <section style={{ padding: '5rem 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ 
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              marginBottom: '1rem',
              letterSpacing: '0.05em'
            }}>SAMPLE SWAP GUIDES</h2>
            <p style={{ fontSize: '1.125rem', color: '#777' }}>Preview what subscribers get access to</p>
          </div>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: '1.5rem'
          }} className="md:grid-cols-3">
            {[
              { title: 'LS3 into C/K 1500', vehicle: '1987-1998 Chevrolet C/K 1500', engine: 'LS3 6.2L 430HP', difficulty: 'Intermediate', time: '40-60 hours', cost: '$8,000-$15,000' },
              { title: 'LM7 into Miata', vehicle: '1990-2005 Mazda Miata', engine: 'LM7 5.3L 295HP', difficulty: 'Advanced', time: '80-120 hours', cost: '$6,000-$12,000' },
              { title: 'LS1 into Fox Body', vehicle: '1979-1993 Ford Mustang', engine: 'LS1 5.7L 350HP', difficulty: 'Advanced', time: '60-100 hours', cost: '$10,000-$18,000' }
            ].map((guide, i) => (
              <Card key={i} style={{ 
                padding: '2rem',
                background: 'linear-gradient(180deg, rgba(26,26,26,0.8) 0%, rgba(13,13,13,0.9) 100%)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px'
              }}>
                <div style={{ marginBottom: '1rem' }}>
                  <span style={{ 
                    background: i === 0 ? '#c41e3a' : '#ff6b35',
                    padding: '4px 12px',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em'
                  }}>{guide.difficulty.toUpperCase()}</span>
                </div>
                <h3 style={{ 
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '1.5rem',
                  marginBottom: '0.5rem',
                  letterSpacing: '0.05em'
                }}>{guide.title}</h3>
                <p style={{ color: '#999', fontSize: '0.875rem', marginBottom: '1rem' }}>{guide.vehicle}</p>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ color: '#777', fontSize: '0.875rem' }}>Engine:</span>
                    <span style={{ color: '#fff', fontSize: '0.875rem', fontWeight: 600 }}>{guide.engine}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ color: '#777', fontSize: '0.875rem' }}>Time:</span>
                    <span style={{ color: '#fff', fontSize: '0.875rem' }}>{guide.time}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#777', fontSize: '0.875rem' }}>Est. Cost:</span>
                    <span style={{ color: '#4ade80', fontSize: '0.875rem', fontWeight: 600 }}>{guide.cost}</span>
                  </div>
                </div>
                <Link href="/pricing">
                  <Button variant="outline" style={{ 
                    width: '100%', 
                    marginTop: '1.5rem',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'transparent'
                  }}>VIEW FULL GUIDE</Button>
                </Link>
              </Card>
            ))}
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <p style={{ color: '#777', marginBottom: '1rem' }}>Subscribe to access full guides with complete wiring diagrams and parts lists</p>
            <Link href="/pricing">
              <Button className="glow-effect" style={{ letterSpacing: '0.05em' }}>VIEW SUBSCRIPTION PLANS</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{ 
        padding: '5rem 0',
        background: 'rgba(26,26,26,0.3)',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ 
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              marginBottom: '1rem',
              letterSpacing: '0.05em'
            }}>WHAT OUR USERS SAY</h2>
            <p style={{ fontSize: '1.125rem', color: '#777' }}>Real success stories from LS swap builders</p>
          </div>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: '1.5rem'
          }} className="md:grid-cols-3">
            {[
              { 
                name: 'Mike R.', 
                location: 'Houston, TX', 
                vehicle: 'LS3 into 1972 C10',
                quote: 'The wiring diagrams alone saved me 20+ hours of troubleshooting. Pin colors were spot-on and the harness repinning guide was exactly what I needed.',
                rating: 5
              },
              { 
                name: 'Jason T.', 
                location: 'Phoenix, AZ', 
                vehicle: 'LM7 into S10',
                quote: 'First time doing an LS swap and this guide made it possible. Step-by-step instructions with torque specs and safety warnings. Truck fired right up!',
                rating: 5
              },
              { 
                name: 'Carlos M.', 
                location: 'Miami, FL', 
                vehicle: 'LS1 into 240SX',
                quote: 'Professional shop quality guides at a fraction of the cost. The VIN decoder pulled exact specs for both vehicles. Highly recommend for any swap project.',
                rating: 5
              }
            ].map((testimonial, i) => (
              <Card key={i} style={{ 
                padding: '2rem',
                background: 'linear-gradient(180deg, rgba(26,26,26,0.8) 0%, rgba(13,13,13,0.9) 100%)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                position: 'relative'
              }}>
                {/* Quote mark */}
                <div style={{ 
                  position: 'absolute',
                  top: '1rem',
                  right: '1.5rem',
                  fontSize: '4rem',
                  color: 'rgba(196,30,58,0.2)',
                  fontFamily: 'Georgia, serif',
                  lineHeight: 1
                }}>"</div>
                
                {/* Stars */}
                <div style={{ display: 'flex', gap: '4px', marginBottom: '1rem' }}>
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} style={{ color: '#ff6b35', fontSize: '1.25rem' }}>★</span>
                  ))}
                </div>
                
                <p style={{ 
                  color: '#ccc', 
                  lineHeight: 1.7, 
                  marginBottom: '1.5rem',
                  fontStyle: 'italic'
                }}>"{testimonial.quote}"</p>
                
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                  <div style={{ fontWeight: 700, color: '#fff', marginBottom: '4px' }}>{testimonial.name}</div>
                  <div style={{ fontSize: '0.875rem', color: '#777' }}>{testimonial.location}</div>
                  <div style={{ 
                    fontSize: '0.75rem', 
                    color: '#c41e3a', 
                    marginTop: '8px',
                    fontWeight: 600,
                    letterSpacing: '0.05em'
                  }}>{testimonial.vehicle}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '5rem 0', position: 'relative' }}>
        <div style={{ 
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(196,30,58,0.1) 0%, transparent 50%, rgba(255,107,53,0.1) 100%)'
        }} />
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1rem', position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <h2 style={{ 
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            marginBottom: '1.5rem',
            letterSpacing: '0.05em'
          }}>READY TO START YOUR SWAP?</h2>
          <p style={{ fontSize: '1.125rem', color: '#999', marginBottom: '2.5rem' }}>
            Join thousands of mechanics who trust LS Swap Pro for accurate, time-saving swap guides.
          </p>
          {isAuthenticated ? (
            <Link href="/generate">
              <Button size="lg" className="glow-effect" style={{ 
                padding: '1.25rem 3rem', 
                fontSize: '1rem',
                letterSpacing: '0.05em'
              }}>
                GENERATE YOUR GUIDE
              </Button>
            </Link>
          ) : (
            <a href={getLoginUrl()}>
              <Button size="lg" className="glow-effect" style={{ 
                padding: '1.25rem 3rem', 
                fontSize: '1rem',
                letterSpacing: '0.05em'
              }}>
                GET STARTED FREE
              </Button>
            </a>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        padding: '4rem 0 2rem',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(26,26,26,0.5)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: '2rem',
            marginBottom: '3rem'
          }} className="md:grid-cols-4">
            <div style={{ gridColumn: 'span 2' }} className="md:col-span-2">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '8px', 
                  background: 'linear-gradient(135deg, #c41e3a 0%, #a01830 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Wrench style={{ width: '20px', height: '20px', color: 'white' }} />
                </div>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.25rem', letterSpacing: '0.05em' }}>
                  LS SWAP <span style={{ color: '#c41e3a' }}>PRO</span>
                </span>
              </div>
              <p style={{ color: '#777', maxWidth: '400px', lineHeight: 1.6 }}>
                Professional LS engine swap guides powered by AI. Generate comprehensive instructions with wiring diagrams for any vehicle combination.
              </p>
            </div>
            
            <div>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, letterSpacing: '0.1em', marginBottom: '1rem' }}>QUICK LINKS</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ marginBottom: '0.5rem' }}><Link href="/pricing"><a style={{ color: '#777', textDecoration: 'none' }}>Pricing</a></Link></li>
                <li style={{ marginBottom: '0.5rem' }}><Link href="/dashboard"><a style={{ color: '#777', textDecoration: 'none' }}>Dashboard</a></Link></li>
                <li style={{ marginBottom: '0.5rem' }}><Link href="/generate"><a style={{ color: '#777', textDecoration: 'none' }}>Generate Guide</a></Link></li>
              </ul>
            </div>
            
            <div>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, letterSpacing: '0.1em', marginBottom: '1rem' }}>SUPPORT</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ marginBottom: '0.5rem' }}><Link href="/faq"><a style={{ color: '#777', textDecoration: 'none' }}>FAQ</a></Link></li>
                <li style={{ marginBottom: '0.5rem' }}><Link href="/contact"><a style={{ color: '#777', textDecoration: 'none' }}>Contact Us</a></Link></li>
                <li style={{ marginBottom: '0.5rem' }}><Link href="/blog"><a style={{ color: '#777', textDecoration: 'none' }}>Blog</a></Link></li>
                <li style={{ marginBottom: '0.5rem' }}><Link href="/affiliate"><a style={{ color: '#777', textDecoration: 'none' }}>Affiliate Program</a></Link></li>
                <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#777', textDecoration: 'none' }}>Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div style={{ 
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #c41e3a 20%, #ff6b35 50%, #c41e3a 80%, transparent)',
            marginBottom: '2rem'
          }} />
          
          <div style={{ textAlign: 'center', fontSize: '0.875rem', color: '#666' }}>
            <p>&copy; {new Date().getFullYear()} LS Swap Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
      <LiveChatWidget />
    </div>
  );
}
