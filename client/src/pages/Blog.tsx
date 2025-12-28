import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link, useRoute } from "wouter";
import { Calendar, Clock, User, ArrowLeft, Wrench, Search } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";

export default function Blog() {
  const [match, params] = useRoute("/blog/:slug");
  const [searchTerm, setSearchTerm] = useState("");
  const articlesQuery = trpc.blog.list.useQuery();
  const articleQuery = trpc.blog.getBySlug.useQuery({ slug: params?.slug || "" }, { enabled: !!params?.slug });

  if (match && params?.slug) {
    const article = articleQuery.data;
    if (!article) return <div style={{ minHeight: '100vh', backgroundColor: '#0d0d0d', color: '#f2f2f2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Article not found</div>;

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

        {/* Article */}
        <main style={{ paddingTop: '120px', paddingBottom: '80px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1rem' }}>
            <Link href="/blog">
              <a style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#c41e3a', textDecoration: 'none', marginBottom: '32px', fontWeight: 600 }}>
                <ArrowLeft style={{ width: '18px', height: '18px' }} />
                Back to Blog
              </a>
            </Link>

            <article>
              <div style={{ marginBottom: '32px' }}>
                <span style={{ display: 'inline-block', padding: '6px 12px', borderRadius: '9999px', background: 'rgba(196,30,58,0.2)', color: '#c41e3a', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', marginBottom: '16px' }}>
                  {article.category}
                </span>
                <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, marginBottom: '16px', lineHeight: 1.1 }}>
                  {article.title}
                </h1>
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', color: '#888', fontSize: '0.875rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <User style={{ width: '16px', height: '16px' }} />
                    {article.author}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar style={{ width: '16px', height: '16px' }} />
                    {new Date(article.publishedAt).toLocaleDateString()}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock style={{ width: '16px', height: '16px' }} />
                    {article.readTime} min read
                  </div>
                </div>
              </div>

              <div style={{ 
                fontSize: '1.125rem',
                lineHeight: 1.8,
                color: '#ccc',
                marginBottom: '32px'
              }}>
                {article.content}
              </div>

              <div style={{ padding: '24px', borderRadius: '12px', background: 'rgba(196,30,58,0.1)', border: '1px solid rgba(196,30,58,0.3)', marginTop: '48px' }}>
                <p style={{ marginBottom: '16px' }}>Ready to start your LS swap project?</p>
                <Link href="/generate">
                  <Button style={{ background: 'linear-gradient(135deg, #c41e3a 0%, #a01830 100%)' }}>
                    Generate Your Custom Guide
                  </Button>
                </Link>
              </div>
            </article>
          </div>
        </main>
      </div>
    );
  }

  const articles = articlesQuery.data || [];
  const filtered = articles.filter(a => 
    a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '16px', lineHeight: 1.1 }}>
              LS Swap <span style={{ background: 'linear-gradient(135deg, #c41e3a 0%, #ff6b35 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Blog</span>
            </h1>
            <p style={{ fontSize: '1.125rem', color: '#888', maxWidth: '600px', margin: '0 auto' }}>
              Learn from experts, discover new techniques, and stay updated with the latest LS swap trends.
            </p>
          </div>

          {/* Search */}
          <div style={{ maxWidth: '500px', margin: '0 auto 32px', position: 'relative' }}>
            <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', width: '20px', height: '20px', color: '#777' }} />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                paddingLeft: '48px',
                paddingRight: '16px',
                paddingTop: '12px',
                paddingBottom: '12px',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.05)',
                color: '#f2f2f2',
                fontSize: '1rem',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Articles Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {filtered.map(article => (
              <Link key={article.id} href={`/blog/${article.slug}`}>
                <a style={{ textDecoration: 'none', color: 'inherit' }}>
                  <Card style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', transition: 'all 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(196,30,58,0.5)'} onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}>
                    <span style={{ display: 'inline-block', padding: '6px 12px', borderRadius: '9999px', background: 'rgba(196,30,58,0.2)', color: '#c41e3a', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', marginBottom: '12px', width: 'fit-content' }}>
                      {article.category}
                    </span>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', lineHeight: 1.3 }}>
                      {article.title}
                    </h3>
                    <p style={{ color: '#888', marginBottom: '16px', flexGrow: 1 }}>
                      {article.excerpt}
                    </p>
                    <div style={{ display: 'flex', gap: '16px', color: '#666', fontSize: '0.875rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar style={{ width: '14px', height: '14px' }} />
                        {new Date(article.publishedAt).toLocaleDateString()}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock style={{ width: '14px', height: '14px' }} />
                        {article.readTime} min
                      </div>
                    </div>
                  </Card>
                </a>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px 0', color: '#666' }}>
              <p>No articles found matching your search.</p>
            </div>
          )}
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
