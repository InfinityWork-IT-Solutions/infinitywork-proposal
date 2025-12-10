import { motion } from "framer-motion";
import { TrendingUp, AlertTriangle, Users, Building2, Target, Bot } from "lucide-react";

interface AuditData {
  industry: string;
  employees: number;
  painPoint: string;
  yearlyWaste: number;
  efficiencyScore: number;
  aiInsight: string;
}

interface CustomReportProps {
  data: AuditData | null;
}

export function CustomReportSection({ data }: CustomReportProps) {
  if (!data) return null;

  return (
    <section id="custom-report" className="mb-24 page-break scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-1 rounded-2xl bg-gradient-to-r from-primary via-emerald-500 to-teal-500"
      >
        <div className="bg-[#071a1a] rounded-xl p-8 md:p-12 border border-primary/20 shadow-2xl">
          <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
            <div className="p-4 bg-primary/10 rounded-full border border-primary/20">
              <Bot className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl font-heading font-bold text-foreground">
                AI Efficiency Audit Report
              </h2>
              <p className="text-muted-foreground">Generated exclusively for your organisation</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-lg border border-white/10 space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Building2 className="w-4 h-4" /> Industry Context
                </div>
                <div className="text-lg font-bold">{data.industry}</div>
              </div>

              <div className="p-4 bg-white/5 rounded-lg border border-white/10 space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Users className="w-4 h-4" /> Operational Scale
                </div>
                <div className="text-lg font-bold">{data.employees} Employees</div>
              </div>

              <div className="p-4 bg-white/5 rounded-lg border border-white/10 space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Target className="w-4 h-4" /> Identified Pain Point
                </div>
                <div className="text-md italic text-white/80">"{data.painPoint}"</div>
              </div>
            </div>

            <div className="flex flex-col justify-center items-center p-8 bg-destructive/10 rounded-xl border border-destructive/30 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <AlertTriangle className="w-32 h-32 text-destructive" />
              </div>
              <h3 className="text-lg font-medium text-muted-foreground mb-2 relative z-10">Estimated Annual Inefficiency Cost</h3>
              <div className="text-5xl md:text-6xl font-black text-destructive mb-4 text-glow relative z-10">
                {new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(data.yearlyWaste)}
              </div>
              <p className="text-sm text-muted-foreground max-w-xs relative z-10">
                Based on industry benchmarks for {data.industry} sector.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/20 to-transparent p-8 rounded-xl border border-primary/20">
            <h4 className="font-bold text-primary text-xl mb-4 flex items-center gap-2">
              <Bot className="w-6 h-6" />
              Strategic Recommendation
            </h4>
            <p className="text-lg text-foreground leading-relaxed mb-4">
              {data.aiInsight}
            </p>
            <p className="text-muted-foreground">
              Given your team size of <strong>{data.employees}</strong>, implementing an automated data pipeline could recover approximately <strong>40%</strong> of your current operational waste within the first quarter.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
