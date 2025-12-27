import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";
import { Wrench, Loader2, Car, Cog, Cable, CheckCircle2, ArrowRight, Settings, Gauge } from "lucide-react";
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
  
  // Parts selection mode: factory or custom
  const [engineMode, setEngineMode] = useState<"factory" | "custom">("factory");
  const [transmissionMode, setTransmissionMode] = useState<"factory" | "custom">("factory");
  const [rearEndMode, setRearEndMode] = useState<"factory" | "custom">("factory");
  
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
    // Admin bypass check
    const isAdmin = user?.role === 'admin';
    if (!isAdmin && user?.subscriptionStatus !== 'active') {
      toast.error("Active subscription required");
      setLocation("/pricing");
      return;
    }
    
    try {
      const result = await generateGuide.mutateAsync({
        recipientVIN,
        donorVIN: donorVIN || undefined,
        customEngine: engineMode === 'custom' ? customEngine : undefined,
        customTransmission: transmissionMode === 'custom' ? customTransmission : undefined,
        customRearEnd: rearEndMode === 'custom' ? customRearEnd : undefined,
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
      {/* Header with GM Racing Stripe */}
      <header className="border-b border-border/40 bg-card/95 backdrop-blur-xl sticky top-0 z-50 gm-stripe">
        <div className="container flex h-16 md:h-20 items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 md:gap-3 group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary flex items-center justify-center">
                <Wrench className="h-5 w-5 md:h-6 md:w-6 text-primary-foreground" />
              </div>
              <span className="text-xl md:text-2xl tracking-wider">LS SWAP <span className="text-primary">PRO</span></span>
            </a>
          </Link>
          <div className="flex items-center gap-3">
            {user?.role === 'admin' && (
              <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full border border-primary/40">
                ADMIN ACCESS
              </span>
            )}
            <Link href="/dashboard">
              <Button variant="outline" size="sm" className="border-border/60 hover:border-primary">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>
      
      <main className="container py-8 md:py-12 max-w-7xl">
        {/* Page Title */}
        <div className="mb-8 md:mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-4">
            <Gauge className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-primary tracking-wider">VIN-TO-VIN TECHNOLOGY</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl mb-4">SWAP GUIDE GENERATOR</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Decode both vehicles and generate a comprehensive swap guide with detailed wiring diagrams and pin-by-pin instructions
          </p>
        </div>
        
        {/* Dual VIN Input Section */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
          {/* Recipient Vehicle */}
          <Card className="p-6 md:p-8 glass-card border-2 border-primary/40 red-accent-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Car className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl">RECIPIENT VEHICLE</h2>
                <p className="text-sm text-muted-foreground">Vehicle receiving the engine</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label className="text-xs font-bold mb-2 block tracking-wider text-muted-foreground">VIN NUMBER</Label>
                <Input 
                  placeholder="Enter 17-character VIN" 
                  value={recipientVIN} 
                  onChange={(e) => setRecipientVIN(e.target.value.toUpperCase())} 
                  maxLength={17}
                  className="h-14 text-lg font-mono tracking-widest"
                />
              </div>
              <Button 
                onClick={handleDecodeRecipient} 
                disabled={recipientVIN.length !== 17 || isDecoding}
                className="w-full h-14 text-lg glow-effect tracking-wider"
              >
                {isDecoding ? <><Loader2 className="animate-spin mr-2 h-5 w-5" />DECODING...</> : "DECODE RECIPIENT"}
              </Button>
              
              {recipientData && (
                <div className="mt-6 p-5 rounded-lg bg-background/80 border-2 border-primary/30">
                  <div className="flex items-center gap-2 text-primary font-bold mb-4">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="tracking-wider">VEHICLE DECODED</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="text-muted-foreground">Year:</div><div className="font-bold text-foreground">{recipientData.year}</div>
                    <div className="text-muted-foreground">Make:</div><div className="font-bold text-foreground">{recipientData.make}</div>
                    <div className="text-muted-foreground">Model:</div><div className="font-bold text-foreground">{recipientData.model}</div>
                    <div className="text-muted-foreground">Engine:</div><div className="font-bold text-foreground">{recipientData.engine || recipientData.engineType || 'N/A'}</div>
                    <div className="text-muted-foreground">Displacement:</div><div className="font-bold text-foreground">{recipientData.engineDisplacement || 'N/A'}</div>
                    <div className="text-muted-foreground">Cylinders:</div><div className="font-bold text-foreground">{recipientData.engineCylinders || 'N/A'}</div>
                    <div className="text-muted-foreground">Transmission:</div><div className="font-bold text-foreground">{recipientData.transmission || 'N/A'}</div>
                    <div className="text-muted-foreground">Drive Type:</div><div className="font-bold text-foreground">{recipientData.driveType || 'N/A'}</div>
                    <div className="text-muted-foreground">Rear Axle:</div><div className="font-bold text-foreground">{recipientData.rearAxle || 'N/A'}</div>
                    <div className="text-muted-foreground">Wheelbase:</div><div className="font-bold text-foreground">{recipientData.wheelbase || 'N/A'}</div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Donor Vehicle */}
          <Card className="p-6 md:p-8 glass-card border border-border/60">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
                <Cog className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl">DONOR VEHICLE</h2>
                <p className="text-sm text-muted-foreground">Engine source vehicle (optional)</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label className="text-xs font-bold mb-2 block tracking-wider text-muted-foreground">VIN NUMBER</Label>
                <Input 
                  placeholder="Enter donor VIN (optional)" 
                  value={donorVIN} 
                  onChange={(e) => setDonorVIN(e.target.value.toUpperCase())} 
                  maxLength={17}
                  className="h-14 text-lg font-mono tracking-widest"
                />
              </div>
              <Button 
                onClick={handleDecodeDonor} 
                disabled={donorVIN.length !== 17 || isDecoding}
                variant="outline"
                className="w-full h-14 text-lg border-2 border-accent/40 hover:border-accent tracking-wider"
              >
                {isDecoding ? <><Loader2 className="animate-spin mr-2 h-5 w-5" />DECODING...</> : "DECODE DONOR"}
              </Button>
              
              {donorData && (
                <div className="mt-6 p-5 rounded-lg bg-background/80 border-2 border-accent/30">
                  <div className="flex items-center gap-2 text-accent font-bold mb-4">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="tracking-wider">DONOR DECODED</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="text-muted-foreground">Year:</div><div className="font-bold text-foreground">{donorData.year}</div>
                    <div className="text-muted-foreground">Make:</div><div className="font-bold text-foreground">{donorData.make}</div>
                    <div className="text-muted-foreground">Model:</div><div className="font-bold text-foreground">{donorData.model}</div>
                    <div className="text-muted-foreground">Engine:</div><div className="font-bold text-foreground">{donorData.engine || donorData.engineType || 'N/A'}</div>
                    <div className="text-muted-foreground">Displacement:</div><div className="font-bold text-foreground">{donorData.engineDisplacement || 'N/A'}</div>
                    <div className="text-muted-foreground">Transmission:</div><div className="font-bold text-foreground">{donorData.transmission || 'N/A'}</div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Custom Drivetrain Options - FIXED */}
        {recipientData && (
          <Card className="p-6 md:p-10 mb-8 md:mb-12 glass-card border-2 border-border/60">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Settings className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl">DRIVETRAIN OPTIONS</h2>
                <p className="text-sm text-muted-foreground">Choose factory decoded parts or select custom components</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {/* Engine Selection */}
              <div className="space-y-4">
                <Label className="text-xs font-bold block tracking-wider text-primary">TARGET ENGINE</Label>
                <RadioGroup value={engineMode} onValueChange={(v) => setEngineMode(v as "factory" | "custom")} className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-background/50 border border-border/40 hover:border-primary/40 transition-colors">
                    <RadioGroupItem value="factory" id="engine-factory" className="border-primary text-primary" />
                    <Label htmlFor="engine-factory" className="cursor-pointer font-semibold text-foreground">
                      Use Factory/Decoded
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-background/50 border border-border/40 hover:border-primary/40 transition-colors">
                    <RadioGroupItem value="custom" id="engine-custom" className="border-primary text-primary" />
                    <Label htmlFor="engine-custom" className="cursor-pointer font-semibold text-foreground">
                      Select Custom Engine
                    </Label>
                  </div>
                </RadioGroup>
                {engineMode === 'custom' && (
                  <Select value={customEngine} onValueChange={setCustomEngine}>
                    <SelectTrigger className="h-14 text-base">
                      <SelectValue placeholder="Select an engine..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LS1">LS1 - 5.7L (350HP)</SelectItem>
                      <SelectItem value="LS2">LS2 - 6.0L (400HP)</SelectItem>
                      <SelectItem value="LS3">LS3 - 6.2L (430HP)</SelectItem>
                      <SelectItem value="LS6">LS6 - 5.7L (405HP)</SelectItem>
                      <SelectItem value="LS7">LS7 - 7.0L (505HP)</SelectItem>
                      <SelectItem value="LSA">LSA - 6.2L SC (556HP)</SelectItem>
                      <SelectItem value="LQ4">LQ4 - 6.0L (300HP)</SelectItem>
                      <SelectItem value="LQ9">LQ9 - 6.0L (345HP)</SelectItem>
                      <SelectItem value="L92">L92 - 6.2L (403HP)</SelectItem>
                      <SelectItem value="LY6">LY6 - 6.0L (352HP)</SelectItem>
                      {engines.data?.map(e => (
                        <SelectItem key={e.id} value={e.name}>{e.name} - {e.displacement} ({e.horsepower}HP)</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
              
              {/* Transmission Selection */}
              <div className="space-y-4">
                <Label className="text-xs font-bold block tracking-wider text-primary">TRANSMISSION</Label>
                <RadioGroup value={transmissionMode} onValueChange={(v) => setTransmissionMode(v as "factory" | "custom")} className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-background/50 border border-border/40 hover:border-accent/40 transition-colors">
                    <RadioGroupItem value="factory" id="trans-factory" className="border-accent text-accent" />
                    <Label htmlFor="trans-factory" className="cursor-pointer font-semibold text-foreground">
                      Use Factory/Decoded
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-background/50 border border-border/40 hover:border-accent/40 transition-colors">
                    <RadioGroupItem value="custom" id="trans-custom" className="border-accent text-accent" />
                    <Label htmlFor="trans-custom" className="cursor-pointer font-semibold text-foreground">
                      Select Custom Trans
                    </Label>
                  </div>
                </RadioGroup>
                {transmissionMode === 'custom' && (
                  <Select value={customTransmission} onValueChange={setCustomTransmission}>
                    <SelectTrigger className="h-14 text-base">
                      <SelectValue placeholder="Select transmission..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="4L60E">4L60E (4-Speed Auto)</SelectItem>
                      <SelectItem value="4L65E">4L65E (4-Speed Auto HD)</SelectItem>
                      <SelectItem value="4L80E">4L80E (4-Speed Auto HD)</SelectItem>
                      <SelectItem value="6L80E">6L80E (6-Speed Auto)</SelectItem>
                      <SelectItem value="6L90E">6L90E (6-Speed Auto HD)</SelectItem>
                      <SelectItem value="T56">T56 (6-Speed Manual)</SelectItem>
                      <SelectItem value="TR6060">TR6060 (6-Speed Manual)</SelectItem>
                      <SelectItem value="T5">T5 (5-Speed Manual)</SelectItem>
                      <SelectItem value="TH350">TH350 (3-Speed Auto)</SelectItem>
                      <SelectItem value="TH400">TH400 (3-Speed Auto HD)</SelectItem>
                      <SelectItem value="700R4">700R4 (4-Speed Auto)</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </div>
              
              {/* Rear End Selection */}
              <div className="space-y-4">
                <Label className="text-xs font-bold block tracking-wider text-primary">REAR END</Label>
                <RadioGroup value={rearEndMode} onValueChange={(v) => setRearEndMode(v as "factory" | "custom")} className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-background/50 border border-border/40 hover:border-primary/40 transition-colors">
                    <RadioGroupItem value="factory" id="rear-factory" className="border-primary text-primary" />
                    <Label htmlFor="rear-factory" className="cursor-pointer font-semibold text-foreground">
                      Use Factory/Decoded
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-background/50 border border-border/40 hover:border-primary/40 transition-colors">
                    <RadioGroupItem value="custom" id="rear-custom" className="border-primary text-primary" />
                    <Label htmlFor="rear-custom" className="cursor-pointer font-semibold text-foreground">
                      Enter Custom Rear End
                    </Label>
                  </div>
                </RadioGroup>
                {rearEndMode === 'custom' && (
                  <Input 
                    placeholder="e.g., Ford 8.8, GM 12-bolt, 9-inch" 
                    value={customRearEnd} 
                    onChange={(e) => setCustomRearEnd(e.target.value)}
                    className="h-14 text-base"
                  />
                )}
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
              className="px-12 md:px-20 h-16 md:h-20 text-xl md:text-2xl glow-effect group tracking-wider"
            >
              {generateGuide.isPending ? (
                <><Loader2 className="animate-spin mr-3 h-7 w-7" />GENERATING GUIDE...</>
              ) : (
                <>GENERATE COMPLETE SWAP GUIDE <ArrowRight className="ml-3 h-7 w-7 group-hover:translate-x-2 transition-transform" /></>
              )}
            </Button>
          </div>
        )}
        
        {/* Generated Guide Display */}
        {generatedGuide && (
          <Card className="p-6 md:p-10 glass-card border-2 border-primary/30">
            <div className="section-divider mb-8" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6 md:mb-8 text-gradient">{generatedGuide.title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-4 bg-background/50 rounded-lg">
              <div className="text-center">
                <div className="text-xs text-muted-foreground mb-1">DIFFICULTY</div>
                <div className="font-bold text-primary uppercase">{generatedGuide.difficulty}</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-muted-foreground mb-1">EST. TIME</div>
                <div className="font-bold text-foreground">{generatedGuide.estimatedTime}</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-muted-foreground mb-1">EST. COST</div>
                <div className="font-bold text-accent">{generatedGuide.estimatedCost}</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-muted-foreground mb-1">PARTS</div>
                <div className="font-bold text-foreground">{generatedGuide.partsList?.length || 0} Items</div>
              </div>
            </div>
            <div className="section-divider mb-8" />
            <div className="prose prose-invert max-w-none prose-headings:text-foreground prose-headings:font-normal prose-headings:tracking-wider prose-p:text-muted-foreground prose-strong:text-foreground prose-li:text-muted-foreground prose-code:text-primary text-base leading-relaxed">
              <Streamdown>{generatedGuide.content}</Streamdown>
            </div>
            
            {/* Wiring Info Section */}
            {generatedGuide.wiringInfo && (
              <div className="mt-10 pt-8 border-t-2 border-primary/30">
                <h3 className="text-2xl md:text-3xl mb-6 flex items-center gap-3">
                  <Cable className="h-7 w-7 text-primary" />
                  WIRING HARNESS & PIN DIAGRAMS
                </h3>
                <div className="prose prose-invert max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-code:text-accent prose-code:bg-background/50 prose-code:px-2 prose-code:py-1 prose-code:rounded">
                  <Streamdown>{generatedGuide.wiringInfo}</Streamdown>
                </div>
              </div>
            )}
          </Card>
        )}
      </main>
      
      {/* Footer */}
      <footer className="border-t border-border/40 py-8 mt-12">
        <div className="container text-center text-sm text-muted-foreground">
          <p>LS SWAP PRO - Professional Engine Swap Guides</p>
        </div>
      </footer>
    </div>
  );
}
