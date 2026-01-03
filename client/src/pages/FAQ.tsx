import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Wrench, ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  // Getting Started
  {
    category: 'Getting Started',
    question: 'What is an LS engine swap?',
    answer: 'An LS engine swap involves replacing your vehicle\'s original engine with a General Motors LS-series V8 engine. These engines (LS1, LS2, LS3, LS6, LS7, LSA, LT1, LT4, etc.) are popular for their reliability, power output, aftermarket support, and compact dimensions. LS swaps are common in classic cars, trucks, hot rods, and even import vehicles due to the engine\'s versatility and performance potential.'
  },
  {
    category: 'Getting Started',
    question: 'What is the best LS engine for swapping?',
    answer: 'The LS3 is widely considered the best LS engine for swapping due to its 430hp output, aluminum block weight savings, and widespread parts availability. For budget builds, the LQ4/LQ9 truck engines offer excellent value with iron block durability and 6.0L displacement. The LS1 is perfect for first-time swappers due to lower cost and abundant donor vehicles. For maximum performance, the LS7 (505hp) or supercharged LSA (556hp) are top choices.'
  },
  {
    category: 'Getting Started',
    question: 'How much does an LS swap cost?',
    answer: 'A typical LS swap costs between $5,000-$15,000 depending on the donor engine, required modifications, and whether you do the work yourself. Budget builds using junkyard LQ4 engines can be done for $3,000-$5,000, while premium builds with LS3 or LSA engines can exceed $20,000. Major cost factors include: engine ($1,500-$8,000), transmission ($500-$3,000), motor mounts ($300-$800), wiring harness ($400-$1,200), ECU/tuning ($500-$2,000), exhaust ($500-$2,000), cooling system ($400-$1,000), and miscellaneous parts/labor.'
  },
  {
    category: 'Getting Started',
    question: 'How long does an LS swap take?',
    answer: 'A complete LS swap typically takes 40-80 hours of work for an experienced mechanic, or 80-200 hours for a first-time swapper. This translates to 2-4 weeks working weekends, or 1-2 months working evenings. Factors affecting timeline include: vehicle preparation, custom fabrication needs, wiring complexity, and unexpected issues. Professional shops can complete swaps in 1-2 weeks.'
  },
  // Transmission & Drivetrain
  {
    category: 'Transmission',
    question: 'What transmission works best with LS engines?',
    answer: 'The most popular transmissions for LS swaps are the T56/TR6060 6-speed manual and 4L60E/4L80E automatics. The T56 offers the best manual experience with close gear ratios and overdrive. The 4L80E is preferred for high-power applications (500+ hp) due to its heavy-duty construction. The 4L60E works well for street builds under 500hp and is more affordable. The newer 8L90E 8-speed automatic offers excellent performance and fuel economy but requires more complex electronics.'
  },
  {
    category: 'Transmission',
    question: 'Do I need to change my rear end for an LS swap?',
    answer: 'Not necessarily, but it depends on your current rear end and power goals. If your vehicle already has a V8 rear end (8.5", 9", 12-bolt, Ford 9", Dana 60), it can typically handle LS power with upgraded axles and a limited-slip differential. Smaller rear ends (7.5", 7.625") should be upgraded for reliability. For high-power builds (500+ hp), consider upgrading to a Ford 9", Dana 60, or modern IRS unit. Gear ratio should be chosen based on transmission, tire size, and intended use (3.73 or 4.10 are popular).'
  },
  // Wiring & Electronics
  {
    category: 'Wiring',
    question: 'What wiring harness do I need for an LS swap?',
    answer: 'You have three options: 1) Factory harness (modified) - cheapest but requires significant modification and pinout knowledge. 2) Standalone harness from Painless, Howell, or PSI - pre-wired and simplified, costs $400-$1,200. 3) Plug-and-play harness from Holley or FiTech - includes standalone ECU, easiest installation, costs $1,500-$2,500. Most swappers choose option 2 (standalone harness) for the best balance of cost, simplicity, and reliability. Our guides include detailed wiring diagrams with pin-by-pin color codes for any option.'
  },
  {
    category: 'Wiring',
    question: 'Can I use a carbureted intake on an LS engine?',
    answer: 'Yes, but it\'s not recommended for most applications. LS engines are designed for fuel injection and perform best with EFI. Carbureted LS swaps sacrifice power, fuel economy, and drivability. However, carb conversions are popular for vintage hot rods and race cars where simplicity is valued. You\'ll need: carbureted intake manifold, distributor or ignition controller, fuel pump/regulator, and throttle cable. Expect to lose 50-80hp compared to fuel injection.'
  },
  // Parts & Components
  {
    category: 'Parts',
    question: 'What motor mounts do I need for an LS swap?',
    answer: 'Motor mounts depend on your chassis and engine placement. Options include: 1) Bolt-in mounts from Holley, Trans-Dapt, or vehicle-specific manufacturers ($300-$800) - easiest installation. 2) Weld-in universal mounts ($150-$400) - require fabrication but offer custom placement. 3) Adapter plates ($100-$300) - use factory LS mounts with chassis-specific adapters. Popular brands: Holley, Trans-Dapt, Sikky, ICT Billet, Dirty Dingo. Our guides specify exact part numbers for your combination.'
  },
  {
    category: 'Parts',
    question: 'What oil pan do I need for an LS swap?',
    answer: 'LS engines come with rear-sump (truck) or front-sump (car) oil pans. Most swaps require a different pan for chassis clearance. Options: 1) Front-sump pan for vehicles with front crossmember clearance. 2) Rear-sump pan for trucks and vehicles with rear clearance. 3) Side-sump pan for tight chassis like Fox-body Mustangs. 4) Dry-sump system for race cars. Popular brands: Holley, Moroso, Canton, Improved Racing.'
  },
  {
    category: 'Parts',
    question: 'Do I need new headers for an LS swap?',
    answer: 'Yes, you\'ll need LS-specific headers designed for your chassis. Factory LS manifolds rarely fit swapped vehicles due to chassis interference. Options: 1) Long-tube headers ($500-$1,500) - best performance, more difficult installation. 2) Shorty headers ($300-$800) - easier installation, slightly less power. 3) Turbo manifolds ($400-$1,200) - for forced induction builds. Popular brands: Hooker, Hedman, Stainless Works, American Racing Headers.'
  },
  // Cooling & Accessories
  {
    category: 'Cooling',
    question: 'What radiator do I need for an LS swap?',
    answer: 'LS engines produce more heat than older engines, so upgrading your cooling system is essential. Options: 1) LS-specific aluminum radiator ($300-$800) - best cooling, direct fit for many chassis. 2) Custom radiator with LS inlet/outlet positions. 3) Modified factory radiator with adapters. Popular brands: Mishimoto, Griffin, Champion, CSF. Ensure proper sizing: minimum 2-row aluminum for street, 3-row for high-performance. Electric fans are recommended for clearance and cooling efficiency.'
  },
  {
    category: 'Cooling',
    question: 'Can I use my factory accessories with an LS swap?',
    answer: 'Generally no, you\'ll need LS-specific accessories or aftermarket solutions. LS engines use different mounting positions and drive systems. You\'ll need: 1) LS alternator or aftermarket high-output unit. 2) LS power steering pump or electric power steering. 3) LS A/C compressor or aftermarket Sanden unit. 4) LS water pump (truck vs car style). 5) LS harmonic balancer and serpentine belt system. Aftermarket bracket kits from Holley, ICT Billet, and others simplify accessory installation. Budget $500-$1,500 for complete accessory systems.'
  },
  // Tuning & Performance
  {
    category: 'Tuning',
    question: 'Do I need to tune my LS engine after swapping?',
    answer: 'Yes, tuning is essential for proper operation, performance, and reliability. Even if using a factory ECU, you\'ll need to disable VATS/security, adjust for transmission type, and optimize fuel/timing tables. Options: 1) HP Tuners or EFI Live for factory ECU tuning ($400-$800 software + $300-$500 professional tune). 2) Standalone ECU with built-in tuning software. 3) Professional dyno tuning ($500-$1,500). Minimum tune requirements: VATS delete, transmission type, cooling fan control, speedometer calibration.'
  },
  {
    category: 'Tuning',
    question: 'How much horsepower will my LS swap make?',
    answer: 'Stock LS engines range from 270hp (LR4) to 638hp (LT4 supercharged). Common outputs: LS1 (350hp), LS2 (400hp), LS3 (430hp), LS6 (405hp), LS7 (505hp), LSA (556hp), LQ4/LQ9 (300-345hp). With basic bolt-ons (headers, intake, tune), expect 30-50hp gains. Camshaft upgrades add 50-100hp. Forced induction (turbo/supercharger) can double or triple power. Budget builds (LQ4 + cam + tune) can achieve 450-500hp. High-end builds (LS3 + boost) can exceed 1,000hp.'
  },
  // Subscription FAQs
  {
    category: 'Subscription',
    question: 'How many guides can I generate per month?',
    answer: 'Monthly subscribers can generate 1 complete swap guide per month. Each guide includes full wiring diagrams, step-by-step instructions, parts lists, and technical specifications. Yearly subscribers get 12 guides per year (1 per month). Admin/owner accounts have unlimited generation.'
  },
  {
    category: 'Subscription',
    question: 'Can I download or print my guides?',
    answer: 'Guides are viewable only within the LS Swap Pro platform to protect our proprietary content. You can access your guides anytime from your dashboard on any device. We recommend bookmarking important sections or taking screenshots for garage reference.'
  },
  {
    category: 'Subscription',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover), Cash App Pay, Klarna, Amazon Pay, and Link for fast checkout. All payments are processed securely through Stripe.'
  },
  {
    category: 'Subscription',
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes, you can cancel your subscription at any time from your dashboard. Your access will continue until the end of your current billing period. No refunds are provided for partial months.'
  },
  // Guide Content FAQs
  {
    category: 'Guide Content',
    question: 'What information is included in each swap guide?',
    answer: 'Each guide includes: complete step-by-step installation instructions, detailed wiring diagrams with pin-by-pin colors, ECU pinout charts, harness repinning instructions, parts compatibility lists with affiliate links, torque specifications, safety warnings, estimated time and cost, and troubleshooting tips.'
  },
  {
    category: 'Guide Content',
    question: 'How accurate are the wiring diagrams?',
    answer: 'Our wiring diagrams are generated using AI trained on factory service manuals, technical databases, and real-world swap documentation. We include exact wire colors, connector types, and pin locations. However, always verify critical connections with a multimeter before powering up.'
  },
  {
    category: 'Guide Content',
    question: 'What LS engines are supported?',
    answer: 'We support all Gen III, Gen IV, and Gen V LS/LT engines including: LS1, LS2, LS3, LS6, LS7, LS9, LSA, LQ4, LQ9, LM7, L33, L92, L99, L76, L77, LT1, LT4, LT5, and all Vortec truck engines. Our database includes 16+ engine variants with complete specifications.'
  },
  // VIN Decoder FAQs
  {
    category: 'VIN Decoder',
    question: 'How does the VIN decoder work?',
    answer: 'Our VIN decoder uses the official NHTSA vPIC API to decode complete vehicle specifications. Enter your 17-digit VIN and we\'ll automatically retrieve: year, make, model, trim, engine type, displacement, horsepower, transmission, rear end ratio, wheel size, and tire specifications.'
  },
  {
    category: 'VIN Decoder',
    question: 'What if my VIN doesn\'t decode correctly?',
    answer: 'Some older vehicles (pre-1981) or specialty vehicles may have limited VIN data available. In these cases, you can manually select your vehicle specifications from our dropdown menus, or use the custom drivetrain options to specify your exact setup.'
  },
  {
    category: 'VIN Decoder',
    question: 'Can I use custom parts instead of factory decoded specs?',
    answer: 'Yes! After decoding your VINs, you can toggle between "Factory" and "Custom" for engine, transmission, and rear end. Custom mode lets you select from our database of LS engines, popular transmissions (T56, 4L60E, 4L80E, TR6060, etc.), and rear end options.'
  },
  // Technical FAQs
  {
    category: 'Technical',
    question: 'What\'s the difference between Gen III and Gen IV LS engines?',
    answer: 'Gen III engines (1997-2007) include LS1, LS6, LQ4, LQ9, and early truck engines with 24x reluctor wheels. Gen IV engines (2005-2017) include LS2, LS3, LS7, L92, L99 with 58x reluctor wheels and variable valve timing on some models. The main swap consideration is the crank sensor and ECU compatibility.'
  },
  {
    category: 'Technical',
    question: 'Do I need a standalone ECU or can I use the factory computer?',
    answer: 'It depends on your setup. Factory ECUs can work with proper tuning and VATS/security delete. Many swappers prefer standalone ECUs (Holley Terminator X, FiTech, MS3) for easier tuning and fewer compatibility issues. Our guides cover both approaches with specific wiring for each.'
  },
  {
    category: 'Technical',
    question: 'What transmission options work with LS engines?',
    answer: 'Popular options include: 4L60E/4L65E (light duty auto), 4L80E (heavy duty auto), T56 (6-speed manual), TR6060 (heavy duty 6-speed), and various adapter kits for non-GM transmissions. Our guides include bellhousing requirements, crossmember modifications, and driveshaft length calculations.'
  }
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(faqData.map(item => item.category)))];
  
  const filteredFAQs = activeCategory === 'All' 
    ? faqData 
    : faqData.filter(item => item.category === activeCategory);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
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
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1rem' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '9999px', backgroundColor: 'rgba(196,30,58,0.15)', border: '1px solid rgba(196,30,58,0.3)', marginBottom: '24px' }}>
              <HelpCircle style={{ width: '16px', height: '16px', color: '#c41e3a' }} />
              <span style={{ fontSize: '0.875rem', color: '#c41e3a', fontWeight: 600 }}>HELP CENTER</span>
            </div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '16px', lineHeight: 1.1 }}>
              Frequently Asked <span style={{ background: 'linear-gradient(135deg, #c41e3a 0%, #ff6b35 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Questions</span>
            </h1>
            <p style={{ fontSize: '1.125rem', color: '#888', maxWidth: '600px', margin: '0 auto' }}>
              Everything you need to know about LS Swap Pro, subscriptions, and our swap guides.
            </p>
          </div>

          {/* Category Filter */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                style={{
                  padding: '8px 20px',
                  borderRadius: '9999px',
                  border: activeCategory === category ? '2px solid #c41e3a' : '1px solid rgba(255,255,255,0.2)',
                  background: activeCategory === category ? 'rgba(196,30,58,0.2)' : 'transparent',
                  color: activeCategory === category ? '#c41e3a' : '#999',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredFAQs.map((faq, index) => {
              const isOpen = openItems.includes(index);
              return (
                <Card
                  key={index}
                  style={{
                    background: 'rgba(26,26,26,0.8)',
                    border: isOpen ? '1px solid rgba(196,30,58,0.5)' : '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    transition: 'all 0.2s'
                  }}
                >
                  <button
                    onClick={() => toggleItem(index)}
                    style={{
                      width: '100%',
                      padding: '20px 24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <div>
                      <span style={{ 
                        fontSize: '0.75rem', 
                        color: '#c41e3a', 
                        fontWeight: 600, 
                        letterSpacing: '0.1em',
                        display: 'block',
                        marginBottom: '4px'
                      }}>{faq.category.toUpperCase()}</span>
                      <span style={{ 
                        fontSize: '1.125rem', 
                        fontWeight: 600, 
                        color: '#f2f2f2'
                      }}>{faq.question}</span>
                    </div>
                    {isOpen ? (
                      <ChevronUp style={{ width: '24px', height: '24px', color: '#c41e3a', flexShrink: 0 }} />
                    ) : (
                      <ChevronDown style={{ width: '24px', height: '24px', color: '#777', flexShrink: 0 }} />
                    )}
                  </button>
                  
                  {isOpen && (
                    <div style={{ 
                      padding: '0 24px 20px',
                      color: '#999',
                      lineHeight: 1.7,
                      borderTop: '1px solid rgba(255,255,255,0.1)',
                      paddingTop: '16px',
                      marginTop: '-4px'
                    }}>
                      {faq.answer}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>

          {/* Contact CTA */}
          <div style={{ 
            marginTop: '48px', 
            padding: '32px',
            background: 'linear-gradient(135deg, rgba(196,30,58,0.1) 0%, rgba(255,107,53,0.05) 100%)',
            border: '1px solid rgba(196,30,58,0.3)',
            borderRadius: '16px',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>Still have questions?</h3>
            <p style={{ color: '#888', marginBottom: '24px' }}>Can't find what you're looking for? Our support team is here to help.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/pricing">
                <Button style={{ background: 'linear-gradient(135deg, #c41e3a 0%, #a01830 100%)' }}>
                  VIEW PRICING
                </Button>
              </Link>
              <Link href="/generate">
                <Button variant="outline" style={{ border: '1px solid rgba(255,255,255,0.3)' }}>
                  TRY GUIDE GENERATOR
                </Button>
              </Link>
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
