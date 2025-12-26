import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { Wrench, Zap, BookOpen, MessageSquare } from "lucide-react";

export default function Home() {
  const { isAuthenticated } = useAuth();
  return (
    <div className="min-h-screen">
      <header className="border-b bg-card"><div className="container flex h-16 items-center justify-between"><div className="flex items-center gap-2"><Wrench className="h-6 w-6 text-primary" /><span className="text-xl font-bold">LS Swap Pro</span></div><nav className="flex gap-4"><Link href="/guides"><a className="text-sm hover:text-primary">Guides</a></Link><Link href="/pricing"><a className="text-sm hover:text-primary">Pricing</a></Link>{isAuthenticated ? <Link href="/dashboard"><Button>Dashboard</Button></Link> : <Button asChild><a href={getLoginUrl()}>Sign In</a></Button>}</nav></div></header>
      <section className="py-20 bg-gradient-to-b from-background to-secondary/20"><div className="container text-center"><h1 className="text-5xl font-bold mb-6">Master Your LS Engine Swap</h1><p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">Get precise, AI-powered swap guides tailored to your vehicle. Save time with expert instructions.</p><div className="flex gap-4 justify-center">{isAuthenticated ? <Button size="lg" asChild><Link href="/dashboard">Dashboard</Link></Button> : <><Button size="lg" asChild><a href={getLoginUrl()}>Get Started</a></Button><Button size="lg" variant="outline" asChild><Link href="/pricing">Pricing</Link></Button></>}</div></div></section>
      <section className="py-16"><div className="container"><h2 className="text-3xl font-bold text-center mb-12">Features</h2><div className="grid md:grid-cols-3 gap-8"><Card><CardHeader><Zap className="h-10 w-10 text-primary mb-2" /><CardTitle>VIN Decoder</CardTitle></CardHeader><CardContent>Decode VINs for precise vehicle specs and compatibility</CardContent></Card><Card><CardHeader><BookOpen className="h-10 w-10 text-primary mb-2" /><CardTitle>AI Guides</CardTitle></CardHeader><CardContent>Custom step-by-step swap guides with parts lists</CardContent></Card><Card><CardHeader><MessageSquare className="h-10 w-10 text-primary mb-2" /><CardTitle>Expert Chat</CardTitle></CardHeader><CardContent>24/7 AI assistant for your swap questions</CardContent></Card></div></div></section>
    </div>
  );
}
