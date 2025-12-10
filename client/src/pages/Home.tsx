import { useState } from "react";
import { Navbar } from "@/components/proposal/Navbar";
import { ProblemSection } from "@/components/proposal/ProblemSection";
import { SolutionSection } from "@/components/proposal/SolutionSection";
import { AuditSection } from "@/components/proposal/AuditSection";
import { FloatingCalculator } from "@/components/proposal/FloatingCalculator";
import { CustomReportSection } from "@/components/proposal/CustomReportSection";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

interface AuditData {
  industry: string;
  employees: number;
  painPoint: string;
  yearlyWaste: number;
  efficiencyScore: number;
  aiInsight: string;
}

export default function Home() {
  const [roiData, setRoiData] = useState<AuditData | null>(null);

  return (
    <div className="min-h-screen text-foreground font-sans selection:bg-primary/30">
      <div className="max-w-6xl mx-auto px-6 pb-32">
        <Navbar />
        
        {/* Hero Section */}
        <section className="py-20 md:py-32 relative page-break">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-black leading-[0.95] tracking-tight mb-8">
              Make Enterprise <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-teal-500 text-glow">
                Digital Transformation
              </span> <br />
              Accessible.
            </h1>
            
            <p className="text-xl md:text-2xl text-muted max-w-2xl leading-relaxed mb-12">
              InfinityWork was founded with a simple mission: to democratise efficient, automated processes for businesses globally. 
              We believe every business deserves growth through intelligent systems.
            </p>

            <div className="flex gap-4 no-print">
              <motion.div 
                animate={{ y: [0, 10, 0] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="inline-flex items-center gap-2 text-primary font-medium opacity-80"
              >
                <ArrowDown className="w-5 h-5" />
                <span>Scroll to explore the strategy</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 -z-10 opacity-20 blur-3xl no-print">
            <div className="w-96 h-96 bg-primary rounded-full"></div>
          </div>
        </section>

        <ProblemSection />
        <CustomReportSection data={roiData} />
        <SolutionSection />
        <AuditSection />
        
        <footer className="border-t border-white/5 pt-8 text-center text-sm text-muted mt-20 no-print">
          <p>&copy; {new Date().getFullYear()} InfinityWork IT Solutions (Pty) Ltd. All rights reserved.</p>
          <p className="mt-2">Infinite Tech. Limitless Solutions.</p>
        </footer>
      </div>

      <FloatingCalculator onCalculate={setRoiData} />
    </div>
  );
}
