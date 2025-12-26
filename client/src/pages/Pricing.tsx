import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Check, Wrench } from "lucide-react";
import { toast } from "sonner";

export default function Pricing() {
  const createCheckout = trpc.payments.createSubscriptionCheckout.useMutation();

  const handleSubscribe = async (plan: 'MONTHLY' | 'YEARLY') => {
    try {
      const { url } = await createCheckout.mutateAsync({ plan });
      if (url) window.location.href = url;
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/40 glass-card">
        <div className="container flex h-16 md:h-20 items-center justify-between">
          <Link href="/"><a className="flex items-center gap-2 md:gap-3"><Wrench className="h-6 w-6 md:h-7 md:w-7 text-primary" /><span className="text-lg md:text-xl font-bold">LS SWAP <span className="text-primary">PRO</span></span></a></Link>
          <Link href="/dashboard"><Button variant="outline" size="sm">Dashboard</Button></Link>
        </div>
      </header>
      
      <main className="container py-12 md:py-20">
        <div className="text-center mb-12 md:mb-16"><h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">Simple, Transparent Pricing</h1><p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto px-4">Choose the plan that works for you. Cancel anytime.</p></div>
        
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          <Card className="p-8 md:p-10 glass-card hover:border-primary/40 transition-all">
            <div className="mb-6 md:mb-8"><div className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider mb-2">Monthly</div><div className="flex items-baseline gap-2"><span className="text-4xl md:text-5xl font-black">$29.99</span><span className="text-muted-foreground">/month</span></div></div>
            <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">{['Unlimited guide generations', 'VIN decoder access', 'AI chat assistant', 'Parts database', 'Project tracking', 'Email support'].map(f => <li key={f} className="flex items-start gap-3 text-sm md:text-base"><Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" /><span>{f}</span></li>)}</ul>
            <Button className="w-full h-12 md:h-14 text-base md:text-lg glow-effect" onClick={() => handleSubscribe('MONTHLY')}>Subscribe Monthly</Button>
          </Card>
          
          <Card className="p-8 md:p-10 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/60 hover:border-primary transition-all relative">
            <div className="absolute -top-3 md:-top-4 left-1/2 -translate-x-1/2 px-3 md:px-4 py-1 bg-primary text-primary-foreground text-xs md:text-sm font-bold rounded-full">BEST VALUE</div>
            <div className="mb-6 md:mb-8"><div className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider mb-2">Yearly</div><div className="flex items-baseline gap-2"><span className="text-4xl md:text-5xl font-black">$299.99</span><span className="text-muted-foreground">/year</span></div><div className="text-xs md:text-sm text-primary font-semibold mt-2">Save $60 (17% off)</div></div>
            <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">{['Unlimited guide generations', 'VIN decoder access', 'AI chat assistant', 'Parts database', 'Project tracking', 'Priority support', 'Early access to new features'].map(f => <li key={f} className="flex items-start gap-3 text-sm md:text-base"><Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" /><span>{f}</span></li>)}</ul>
            <Button className="w-full h-12 md:h-14 text-base md:text-lg glow-effect" onClick={() => handleSubscribe('YEARLY')}>Subscribe Yearly</Button>
          </Card>
        </div>
      </main>
    </div>
  );
}
