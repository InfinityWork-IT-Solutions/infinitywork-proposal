import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FileText, CheckCircle2 } from "lucide-react";

export function AuditSection() {
  return (
    <section className="mb-12 page-break">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-heading font-extrabold mb-6">
          Begin Your <span className="text-primary">Efficiency Transformation</span>
        </h2>
        <p className="text-lg text-muted leading-relaxed max-w-3xl mb-12">
          Your custom audit identifies operational leaks, wasted labour, unstable systems, and automation opportunities. 
          The process is simple, fast, and designed for real business impact.
        </p>

        <div className="grid md:grid-cols-4 gap-4 mb-12">
          {[
            { step: "01", title: "Intake", desc: "We capture your challenges, processes, and key pain points. (30 min)" },
            { step: "02", title: "Efficiency Scan", desc: "We analyse workflows, tech stack, manual load, and system risks. (1-2 days)" },
            { step: "03", title: "Roadmap & ROI", desc: "You get a clear savings forecast and investment plan." },
            { step: "04", title: "Deployment", desc: "We implement the automation, cloud or DevOps improvements." }
          ].map((item, i) => (
            <div key={i} className="relative p-6 rounded-lg bg-card/40 border border-white/5">
              <div className="text-6xl font-black text-white/5 absolute top-2 right-2 select-none">{item.step}</div>
              <div className="relative z-10">
                <h4 className="text-primary font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 rounded-2xl bg-gradient-to-r from-primary/20 to-transparent border border-primary/20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Request Your Audit</h3>
            <p className="text-muted-foreground">Get your personalised ROI calculation and strategic efficiency roadmap.</p>
          </div>
          <Button 
            size="lg" 
            className="font-bold text-lg px-8 py-6 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(8,181,122,0.3)]"
            onClick={() => window.print()}
          >
            <FileText className="mr-2 w-5 h-5" />
            Download Proposal as PDF
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
