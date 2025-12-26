import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Check } from "lucide-react";
import { toast } from "sonner";

export default function Pricing() {
  const createCheckout = trpc.payments.createSubscriptionCheckout.useMutation();

  const handleSubscribe = async (plan: 'MONTHLY' | 'YEARLY') => {
    try {
      const { url } = await createCheckout.mutateAsync({ plan });
      if (url) {
        toast.success("Redirecting to checkout...");
        window.open(url, '_blank');
      }
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen"><header className="border-b"><div className="container flex h-16 items-center justify-between"><Link href="/"><a className="text-xl font-bold">LS Swap Pro</a></Link><Link href="/dashboard"><Button>Dashboard</Button></Link></div></header>
      <main className="container py-16"><h1 className="text-4xl font-bold text-center mb-4">Simple Pricing</h1><p className="text-center text-muted-foreground mb-12">Choose the plan that works for you</p>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"><Card><CardHeader><CardTitle>Monthly</CardTitle><CardDescription>$29.99/month</CardDescription></CardHeader><CardContent><ul className="space-y-2 mb-6">{['Unlimited guide generations', 'VIN decoder access', 'AI chat assistant', 'Parts database', 'Project tracking'].map(f => <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />{f}</li>)}</ul><Button className="w-full" onClick={() => handleSubscribe('MONTHLY')}>Subscribe Monthly</Button></CardContent></Card>
          <Card className="border-primary"><CardHeader><CardTitle>Yearly</CardTitle><CardDescription>$299.99/year <span className="text-sm text-primary">(Save 17%)</span></CardDescription></CardHeader><CardContent><ul className="space-y-2 mb-6">{['Unlimited guide generations', 'VIN decoder access', 'AI chat assistant', 'Parts database', 'Project tracking', 'Priority support'].map(f => <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />{f}</li>)}</ul><Button className="w-full" onClick={() => handleSubscribe('YEARLY')}>Subscribe Yearly</Button></CardContent></Card>
        </div>
      </main>
    </div>
  );
}
