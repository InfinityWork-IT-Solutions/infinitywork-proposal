import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, FileDown, Bot, Loader2, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AuditData {
  industry: string;
  employees: number;
  painPoint: string;
  yearlyWaste: number;
  efficiencyScore: number;
  aiInsight: string;
}

interface FloatingCalculatorProps {
  onCalculate: (data: AuditData) => void;
}

export function FloatingCalculator({ onCalculate }: FloatingCalculatorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<"input" | "loading" | "result">("input");
  
  // Form State
  const [industry, setIndustry] = useState("");
  const [employees, setEmployees] = useState("");
  const [painPoint, setPainPoint] = useState("");
  const [result, setResult] = useState<AuditData | null>(null);

  const generateAudit = () => {
    if (!industry || !employees || !painPoint) return;
    
    setStep("loading");
    
    // Simulate AI Processing
    setTimeout(() => {
      const empCount = parseInt(employees);
      // Mock Calculation: Employees * Avg Waste per Employee (R45k/yr) * Industry Factor
      let industryFactor = 1.0;
      if (industry === "Logistics & Transport") industryFactor = 1.4; // Higher manual tracking
      if (industry === "Financial Services") industryFactor = 1.3; // Compliance heavy
      if (industry === "Retail & E-commerce") industryFactor = 1.1;
      
      const waste = empCount * 45000 * industryFactor;
      const score = Math.max(30, 85 - (empCount * 0.5)); // Mock efficiency score
      
      const insights = [
        "High manual data entry load detected in current workflow.",
        "Process bottlenecks likely occurring during peak operational hours.",
        "Significant opportunity to automate repetitive compliance tasks.",
        "Data fragmentation across departments is limiting real-time visibility."
      ];
      const randomInsight = insights[Math.floor(Math.random() * insights.length)];

      const data: AuditData = {
        industry,
        employees: empCount,
        painPoint,
        yearlyWaste: waste,
        efficiencyScore: score,
        aiInsight: randomInsight
      };
      
      setResult(data);
      onCalculate(data);
      setStep("result");
    }, 2000);
  };

  const handleDownload = () => {
    setIsOpen(false);
    setTimeout(() => {
      const reportElement = document.getElementById('custom-report');
      if (reportElement) {
        reportElement.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => window.print(), 800);
      } else {
        window.print();
      }
    }, 300);
  };

  return (
    <>
      {/* Floating Action Button - Large & Pulsing Design */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-50 bg-primary text-primary-foreground px-8 py-5 rounded-full font-black text-lg shadow-[0_0_20px_rgba(8,181,122,0.6)] hover:shadow-[0_0_40px_rgba(8,181,122,0.8)] transition-all flex items-center gap-3 no-print cursor-pointer group"
        onClick={() => setIsOpen(true)}
      >
        <span className="absolute inset-0 rounded-full border-2 border-white/40 animate-[ping_2s_ease-in-out_infinite] pointer-events-none" />
        
        <Bot className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        <span>OPEN AI CONSULTANT</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60] flex items-center justify-center p-4 no-print">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="w-full max-w-lg"
            >
              <Card className="bg-[#071a1a] border-primary/30 shadow-2xl overflow-hidden relative">
                {/* Glow Effect */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-primary/50 blur-[20px]" />

                <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-white/10">
                  <CardTitle className="text-xl text-foreground flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    Infinity AI Consultant
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-white/5"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </CardHeader>

                <CardContent className="p-6">
                  {step === "input" && (
                    <div className="space-y-5">
                      <p className="text-muted-foreground text-sm">
                        Enter your business details below to generate a custom Efficiency Audit & ROI Projection tailored to the South African market.
                      </p>

                      <div className="space-y-2">
                        <Label>Industry</Label>
                        <Select onValueChange={setIndustry}>
                          <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
                            <SelectValue placeholder="Select your industry" />
                          </SelectTrigger>
                          <SelectContent className="z-[100] bg-[#071a1a] border-primary/20 text-foreground">
                            <SelectItem value="Logistics & Transport">Logistics & Transport</SelectItem>
                            <SelectItem value="Retail & E-commerce">Retail & E-commerce</SelectItem>
                            <SelectItem value="Financial Services">Financial Services</SelectItem>
                            <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                            <SelectItem value="Legal & Professional Services">Legal & Professional Services</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Number of Employees</Label>
                        <Input
                          type="number"
                          placeholder="e.g. 50"
                          value={employees}
                          onChange={(e) => setEmployees(e.target.value)}
                          className="bg-white/5 border-white/10"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Primary Pain Point</Label>
                        <Textarea
                          placeholder="e.g. We spend too much time manually copying data from invoices to Excel..."
                          value={painPoint}
                          onChange={(e) => setPainPoint(e.target.value)}
                          className="bg-white/5 border-white/10 min-h-[80px]"
                        />
                      </div>

                      <Button 
                        className="w-full font-bold text-md py-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(8,181,122,0.3)]" 
                        onClick={generateAudit}
                        disabled={!industry || !employees || !painPoint}
                      >
                        Run Audit & Calculate ROI
                      </Button>
                    </div>
                  )}

                  {step === "loading" && (
                    <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                      <Loader2 className="w-12 h-12 text-primary animate-spin" />
                      <div>
                        <h3 className="text-lg font-bold text-foreground">Analysing Workflow...</h3>
                        <p className="text-muted-foreground text-sm">Calculating inefficiency vectors against industry benchmarks.</p>
                      </div>
                    </div>
                  )}

                  {step === "result" && result && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="text-center space-y-1">
                        <div className="text-sm uppercase tracking-widest text-muted-foreground">Projected Annual Waste</div>
                        <div className="text-4xl font-black text-destructive text-glow">
                          {new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(result.yearlyWaste)}
                        </div>
                      </div>

                      <div className="bg-white/5 rounded-lg p-4 border border-white/10 text-sm">
                        <div className="flex items-center gap-2 mb-2 text-primary font-bold">
                          <Bot className="w-4 h-4" /> AI Insight:
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          "{result.aiInsight}"
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 bg-white/5 rounded border border-white/10">
                          <div className="text-xs text-muted-foreground">Efficiency Score</div>
                          <div className="text-xl font-bold text-amber-400">{Math.round(result.efficiencyScore)}/100</div>
                        </div>
                        <div className="p-3 bg-white/5 rounded border border-white/10">
                          <div className="text-xs text-muted-foreground">Automation Potential</div>
                          <div className="text-xl font-bold text-primary">High</div>
                        </div>
                      </div>

                      <Button 
                        className="w-full gap-2 py-6 font-bold text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
                        onClick={handleDownload}
                      >
                        <FileDown className="w-5 h-5" />
                        Download Full Strategic Report
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
