import { Link } from "wouter";
import { Play, BookOpen, Wrench, CheckCircle2 } from "lucide-react";

export default function Tutorials() {
  const tutorials = [
    {
      id: 1,
      title: "How to Use the VIN Decoder",
      description: "Learn how to decode your vehicle's VIN to get complete drivetrain specifications including engine, transmission, rear end, and more.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder - replace with actual tutorial video
      duration: "5:30",
      topics: ["VIN Decoding", "Vehicle Specs", "Compatibility Check"]
    },
    {
      id: 2,
      title: "Generating Your First Swap Guide",
      description: "Step-by-step walkthrough of generating a complete LS swap guide with wiring diagrams, parts lists, and custom drivetrain options.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder - replace with actual tutorial video
      duration: "8:45",
      topics: ["Guide Generation", "Custom Options", "Wiring Diagrams"]
    },
    {
      id: 3,
      title: "Understanding Wiring Diagrams",
      description: "Detailed explanation of ECU pinouts, wire colors, and harness repinning instructions included in every swap guide.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder - replace with actual tutorial video
      duration: "12:20",
      topics: ["Wiring", "ECU Pinouts", "Harness Repinning"]
    },
    {
      id: 4,
      title: "Choosing the Right LS Engine",
      description: "Compare different LS engine variants, understand horsepower ratings, and learn which engine is best for your build.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder - replace with actual tutorial video
      duration: "10:15",
      topics: ["Engine Selection", "LS Variants", "Build Planning"]
    }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#fff' }}>
      {/* Header */}
      <header style={{ 
        backgroundColor: 'rgba(20, 20, 20, 0.95)', 
        backdropFilter: 'blur(10px)',
        borderBottom: '3px solid #ef4444',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{ 
          maxWidth: '1400px', 
          margin: '0 auto', 
          padding: '1rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                backgroundColor: '#ef4444',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Wrench size={24} color="#fff" />
              </div>
              <span style={{ 
                fontSize: '1.5rem', 
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                LS SWAP PRO
              </span>
            </div>
          </Link>
          <nav style={{ display: 'flex', gap: '2rem' }}>
            <Link href="/" style={{ color: '#ccc', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }}>HOME</Link>
            <Link href="/pricing" style={{ color: '#ccc', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }}>PRICING</Link>
            <Link href="/dashboard" style={{ color: '#ccc', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }}>DASHBOARD</Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ padding: '4rem 2rem', textAlign: 'center', background: 'linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            padding: '0.5rem 1.5rem',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid #ef4444',
            borderRadius: '50px',
            marginBottom: '2rem'
          }}>
            <Play size={16} color="#ef4444" />
            <span style={{ color: '#ef4444', fontSize: '0.875rem', fontWeight: 600 }}>VIDEO TUTORIALS</span>
          </div>
          <h1 style={{ 
            fontSize: '3.5rem', 
            fontWeight: 'bold', 
            marginBottom: '1.5rem',
            lineHeight: 1.2
          }}>
            Learn How to Use<br />
            <span style={{ 
              background: 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              LS Swap Pro
            </span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#999', maxWidth: '700px', margin: '0 auto' }}>
            Watch step-by-step video guides to master VIN decoding, guide generation, and understanding wiring diagrams for your LS swap project.
          </p>
        </div>
      </section>

      {/* Tutorials Grid */}
      <section style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
          gap: '2rem'
        }}>
          {tutorials.map((tutorial) => (
            <div key={tutorial.id} style={{ 
              backgroundColor: '#1a1a1a',
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid #333'
            }}>
              {/* Video Embed */}
              <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
                <iframe
                  src={tutorial.videoUrl}
                  title={tutorial.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ 
                    position: 'absolute', 
                    top: 0, 
                    left: 0, 
                    width: '100%', 
                    height: '100%' 
                  }}
                />
              </div>
              
              {/* Content */}
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <BookOpen size={20} color="#ef4444" />
                  <span style={{ color: '#999', fontSize: '0.875rem' }}>{tutorial.duration}</span>
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.75rem', color: '#fff' }}>
                  {tutorial.title}
                </h3>
                <p style={{ color: '#999', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                  {tutorial.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {tutorial.topics.map((topic, idx) => (
                    <span key={idx} style={{ 
                      padding: '0.25rem 0.75rem',
                      backgroundColor: 'rgba(239, 68, 68, 0.1)',
                      border: '1px solid #ef4444',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      color: '#ef4444'
                    }}>
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ 
        padding: '4rem 2rem', 
        textAlign: 'center',
        background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
        borderTop: '1px solid #333'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <CheckCircle2 size={48} color="#ef4444" style={{ margin: '0 auto 1.5rem' }} />
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            Ready to Generate Your First Guide?
          </h2>
          <p style={{ fontSize: '1.125rem', color: '#999', marginBottom: '2rem' }}>
            Start your subscription today and get instant access to unlimited VIN decoding and guide generation.
          </p>
          <Link href="/pricing">
            <button style={{ 
              padding: '1rem 2.5rem',
              backgroundColor: '#ef4444',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1.125rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}>
              View Pricing Plans
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        backgroundColor: '#0a0a0a', 
        borderTop: '1px solid #333',
        padding: '2rem'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#666', fontSize: '0.875rem' }}>
            &copy; {new Date().getFullYear()} LS Swap Pro. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
