import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";
import { Wrench, Loader2, Car, Cog, Cable, CheckCircle2, ArrowRight } from "lucide-react";
import { Streamdown } from "streamdown";

export default function GenerateGuide() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  
  // Dual VIN inputs
  const [recipientVIN, setRecipientVIN] = useState("");
  const [donorVIN, setDonorVIN] = useState("");
  
  // Decoded vehicle data
  const [recipientData, setRecipientData] = useState<any>(null);
  const [donorData, setDonorData] = useState<any>(null);
  
  // Custom drivetrain options
  const [customEngine, setCustomEngine] = useState("");
  const [customTransmission, setCustomTransmission] = useState("");
  const [customRearEnd, setCustomRearEnd] = useState("");
  
  const [generatedGuide, setGeneratedGuide] = useState<any>(null);
  const [isDecoding, setIsDecoding] = useState(false);
  
  const decodeVINMutation = trpc.vehicles.decodeVIN.useMutation();
  const generateGuide = trpc.guides.generate.useMutation();
  const engines = trpc.engines.list.useQuery();

  const handleDecodeRecipient = async () => {
    if (recipientVIN.length !== 17) return toast.error("VIN must be 17 characters");
    setIsDecoding(true);
    try {
      const result = await decodeVINMutation.mutateAsync({ vin: recipientVIN });
      setRecipientData(result.spec);
      toast.success("Recipient vehicle decoded!");
    } catch (error: any) {
      toast.error(error.message);
    }
    setIsDecoding(false);
  };

  const handleDecodeDonor = async () => {
    if (donorVIN.length !== 17) return toast.error("VIN must be 17 characters");
    setIsDecoding(true);
    try {
      const result = await decodeVINMutation.mutateAsync({ vin: donorVIN });
      setDonorData(result.spec);
      toast.success("Donor vehicle decoded!");
    } catch (error: any) {
      toast.error(error.message);
    }
    setIsDecoding(false);
  };

  const handleGenerateGuide = async () => {
    if (!recipientData) {
      return toast.error("Please decode recipient vehicle first");
    }
    if (user?.subscriptionStatus !== 'active') {
      toast.error("Active subscription required");
      setLocation("/pricing");
      return;
    }
    
    try {
      const result = await generateGuide.mutateAsync({
        recipientVIN,
        donorVIN: donorVIN || undefined,
        customEngine: customEngine || undefined,
        customTransmission: customTransmission || undefined,
        customRearEnd: customRearEnd || undefined,
        recipientSpecs: recipientData,
        donorSpecs: donorData,
      });
      setGeneratedGuide(result.guide);
      toast.success("Comprehensive swap guide generated!");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/40 glass-card sticky top-0 z-50">
        <div className="container flex h-16 md:h-20 items-center justify-between">
          <Link href="/"><a className="flex items-center gap-2 md:gap-3"><Wrench className="h-6 w-6 md:h-7 md:w-7 text-primary" /><span className="text-lg md:text-xl font-bold">LS SWAP <span className="text-primary">PRO</span></span></a></Link>
          <Link href="/dashboard"><Button variant="outline" size="sm">Back to Dashboard</Button></Link>
        </div>
      </header>
      
      <main className="container py-8 md:py-12 max-w-7xl">
        <div className="mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-2">VIN-to-VIN Swap Guide Generator</h1>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground">Decode both vehicles and generate a comprehensive swap guide with wiring diagrams</p>
        </div>
        
        {/* Dual VIN Input Section */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
          {/* Recipient Vehicle */}
          <Card className="p-6 md:p-8 glass-card border-primary/40">
            <div className="flex items-center gap-3 mb-6">
              <Car className="h-7 w-7 text-primary" />
              <h2 className="text-xl md:text-2xl font-bold">Recipient Vehicle</h2>
            </div>
            <div className="space-y-4">
              <div>
                <Label className="text-xs md:text-sm font-semibold mb-2 block uppercase tracking-wider text-muted-foreground">VIN Number</Label>
                <Input 
                  placeholder="Enter 17-character VIN" 
                  value={recipientVIN} 
                  onChange={(e) => setRecipientVIN(e.target.value.toUpperCase())} 
                  maxLength={17}
                  className="h-12 md:h-14 text-base md:text-lg bg-background border-border/60 font-mono"
                />
              </div>
              <Button 
                onClick={handleDecodeRecipient} 
                disabled={recipientVIN.length !== 17 || isDecoding}
                className="w-full h-12 md:h-14 text-base md:text-lg glow-effect"
              >
                {isDecoding ? <><Loader2 className="animate-spin mr-2 h-5 w-5" />Decoding...</> : "Decode Recipient"}
              </Button>
              
              {recipientData && (
                <div className="mt-6 p-4 rounded-lg bg-background/50 border border-border/40 space-y-2">
                  <div className="flex items-center gap-2 text-primary font-semibold mb-3">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Vehicle Decoded</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-muted-foreground">Year:</div><div className="font-semibold">{recipientData.year}</div>
                    <div className="text-muted-foreground">Make:</div><div className="font-semibold">{recipientData.make}</div>
                    <div className="text-muted-foreground">Model:</div><div className="font-semibold">{recipientData.model}</div>
                    <div className="text-muted-foreground">Engine:</div><div className="font-semibold">{recipientData.engine || 'N/A'}</div>
                    <div className="text-muted-foreground">Displacement:</div><div className="font-semibold">{recipientData.engineDisplacement || 'N/A'}</div>
                    <div className="text-muted-foreground">Cylinders:</div><div className="font-semibold">{recipientData.engineCylinders || 'N/A'}</div>
                    <div className="text-muted-foreground">Transmission:</div><div className="font-semibold">{recipientData.transmission || 'N/A'}</div>
                    <div className="text-muted-foreground">Drive Type:</div><div className="font-semibold">{recipientData.driveType || 'N/A'}</div>
                    <div className="text-muted-foreground">Rear Axle:</div><div className="font-semibold">{recipientData.rearAxle || 'N/A'}</div>
                    <div className="text-muted-foreground">Wheelbase:</div><div className="font-semibold">{recipientData.wheelbase || 'N/A'}</div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Donor Vehicle */}
          <Card className="p-6 md:p-8 glass-card border-primary/20">
            <div className="flex items-center gap-3 mb-6">
              <Cog className="h-7 w-7 text-primary" />
              <h2 className="text-xl md:text-2xl font-bold">Donor Vehicle (Optional)</h2>
            </div>
            <div className="space-y-4">
              <div>
                <Label className="text-xs md:text-sm font-semibold mb-2 block uppercase tracking-wider text-muted-foreground">VIN Number</Label>
                <Input 
                  placeholder="Enter donor VIN (optional)" 
                  value={donorVIN} 
                  onChange={(e) => setDonorVIN(e.target.value.toUpperCase())} 
                  maxLength={17}
                  className="h-12 md:h-14 text-base md:text-lg bg-background border-border/60 font-mono"
                />
              </div>
              <Button 
                onClick={handleDecodeDonor} 
                disabled={donorVIN.length !== 17 || isDecoding}
                variant="outline"
                className="w-full h-12 md:h-14 text-base md:text-lg"
              >
                {isDecoding ? <><Loader2 className="animate-spin mr-2 h-5 w-5" />Decoding...</> : "Decode Donor"}
              </Button>
              
              {donorData && (
                <div className="mt-6 p-4 rounded-lg bg-background/50 border border-border/40 space-y-2">
                  <div className="flex items-center gap-2 text-primary font-semibold mb-3">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Donor Decoded</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-muted-foreground">Year:</div><div className="font-semibold">{donorData.year}</div>
                    <div className="text-muted-foreground">Make:</div><div className="font-semibold">{donorData.make}</div>
                    <div className="text-muted-foreground">Model:</div><div className="font-semibold">{donorData.model}</div>
                    <div className="text-muted-foreground">Engine:</div><div className="font-semibold">{donorData.engine || 'N/A'}</div>
                    <div className="text-muted-foreground">Displacement:</div><div className="font-semibold">{donorData.engineDisplacement || 'N/A'}</div>
                    <div className="text-muted-foreground">Transmission:</div><div className="font-semibold">{donorData.transmission || 'N/A'}</div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Custom Drivetrain Options */}
        {recipientData && (
          <Card className="p-6 md:p-10 mb-8 md:mb-12 glass-card">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <Cable className="h-7 w-7 text-primary" />
              <h2 className="text-xl md:text-2xl font-bold">Custom Drivetrain Options</h2>
            </div>
            <p className="text-sm md:text-base text-muted-foreground mb-6">Override with custom components if using different parts than decoded</p>
            <div className="grid md:grid-cols-3 gap-4 md:gap-6">
              <div>
                <Label className="text-xs md:text-sm font-semibold mb-2 block uppercase tracking-wider text-muted-foreground">Target Engine</Label>
                <Select value={customEngine} onValueChange={setCustomEngine}>
                  <SelectTrigger className="h-12 md:h-14 text-base md:text-lg bg-background border-border/60">
                    <SelectValue placeholder="Use decoded or select custom" />
                  </SelectTrigger>
                  <SelectContent>
                    {engines.data?.map(e => (
                      <SelectItem key={e.id} value={e.name}>{e.name} - {e.displacement} ({e.horsepower}HP)</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs md:text-sm font-semibold mb-2 block uppercase tracking-wider text-muted-foreground">Transmission</Label>
                <Select value={customTransmission} onValueChange={setCustomTransmission}>
                  <SelectTrigger className="h-12 md:h-14 text-base md:text-lg bg-background border-border/60">
                    <SelectValue placeholder="Use decoded or select custom" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4L60E">4L60E (4-Speed Auto)</SelectItem>
                    <SelectItem value="4L80E">4L80E (4-Speed Auto HD)</SelectItem>
                    <SelectItem value="6L80E">6L80E (6-Speed Auto)</SelectItem>
                    <SelectItem value="T56">T56 (6-Speed Manual)</SelectItem>
                    <SelectItem value="TR6060">TR6060 (6-Speed Manual)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs md:text-sm font-semibold mb-2 block uppercase tracking-wider text-muted-foreground">Rear End</Label>
                <Input 
                  placeholder="e.g., 8.8 Ford, 9-inch, 12-bolt" 
                  value={customRearEnd} 
                  onChange={(e) => setCustomRearEnd(e.target.value)}
                  className="h-12 md:h-14 text-base md:text-lg bg-background border-border/60"
                />
              </div>
            </div>
          </Card>
        )}

        {/* Generate Button */}
        {recipientData && (
          <div className="text-center mb-12">
            <Button 
              onClick={handleGenerateGuide} 
              disabled={generateGuide.isPending}
              size="lg"
              className="px-12 md:px-16 h-14 md:h-20 text-lg md:text-2xl glow-effect group"
            >
              {generateGuide.isPending ? (
                <><Loader2 className="animate-spin mr-3 h-7 w-7" />Generating Comprehensive Guide...</>
              ) : (
                <>Generate Complete Swap Guide <ArrowRight className="ml-3 h-7 w-7 group-hover:translate-x-1 transition-transform" /></>
              )}
            </Button>
          </div>
        )}
        
        {/* Generated Guide Display */}
        {generatedGuide && (
          <Card className="p-6 md:p-10 glass-card">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black mb-6 md:mb-8 text-gradient">{generatedGuide.title}</h2>
            <div className="prose prose-invert max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-li:text-muted-foreground prose-code:text-primary text-sm md:text-base">
              <Streamdown>{generatedGuide.content}</Streamdown>
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}
