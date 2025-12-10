import { motion } from "framer-motion";
import { Zap, Layers, Search, ArrowRight } from "lucide-react";

export function SolutionSection() {
  return (
    <section className="mb-24 page-break">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-heading font-extrabold mb-6">
          The <span className="text-primary text-glow">Investment Case</span>
        </h2>
        <p className="text-lg text-muted leading-relaxed max-w-3xl mb-12">
          InfinityWork converts inefficiency into measurable business value. Our approach aligns DevOps, 
          AI automation, cloud, and modern software practices into a streamlined operational engine.
        </p>

        <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl mb-16">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-primary/10 text-primary">
                <th className="p-4 font-bold border-b border-white/10 w-1/3">Service</th>
                <th className="p-4 font-bold border-b border-white/10 w-1/4">Investment</th>
                <th className="p-4 font-bold border-b border-white/10">Business Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-card/20">
              <tr className="group hover:bg-white/5 transition-colors">
                <td className="p-4 align-top">
                  <div className="font-bold text-foreground text-lg">AI & Automation</div>
                  <div className="text-sm text-muted">Chatbots, Auto‑Invoicing</div>
                </td>
                <td className="p-4 align-top">
                  <div className="font-bold text-foreground">R25k – R85k</div>
                  <div className="text-xs text-muted uppercase tracking-wider">Once-off</div>
                </td>
                <td className="p-4 align-top">
                  <div className="font-bold text-primary text-lg">Saves R180k – R240k / yr</div>
                  <div className="text-sm text-muted">Replaces junior admin labour; runs 24/7.</div>
                </td>
              </tr>
              <tr className="group hover:bg-white/5 transition-colors">
                <td className="p-4 align-top">
                  <div className="font-bold text-foreground text-lg">Cloud Modernisation</div>
                  <div className="text-sm text-muted">Docker, Kubernetes, Migration</div>
                </td>
                <td className="p-4 align-top">
                  <div className="font-bold text-foreground">R50k – R150k</div>
                  <div className="text-xs text-muted uppercase tracking-wider">Project</div>
                </td>
                <td className="p-4 align-top">
                  <div className="font-bold text-primary text-lg">Prevents revenue loss</div>
                  <div className="text-sm text-muted">Downtime often costs R5k+/hr for SMBs. Scalability ensured.</div>
                </td>
              </tr>
              <tr className="group hover:bg-white/5 transition-colors">
                <td className="p-4 align-top">
                  <div className="font-bold text-foreground text-lg">Strategic IT Consulting</div>
                  <div className="text-sm text-muted">Audits, Roadmaps, Security</div>
                </td>
                <td className="p-4 align-top">
                  <div className="font-bold text-foreground">R15k – R35k</div>
                  <div className="text-xs text-muted uppercase tracking-wider">Assessment</div>
                </td>
                <td className="p-4 align-top">
                  <div className="font-bold text-primary text-lg">Cuts 30% waste</div>
                  <div className="text-sm text-muted">Removes redundant licences & inefficiencies.</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-heading font-bold text-foreground mb-8">Why InfinityWork?</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-xl border-t-2 border-t-primary">
            <Zap className="w-8 h-8 text-primary mb-4" />
            <h4 className="font-bold text-lg mb-2">Speed to Value</h4>
            <p className="text-sm text-muted-foreground">Fast deployment cycles prioritising high-impact automations first. Start seeing ROI in weeks, not months.</p>
          </div>
          <div className="glass-card p-6 rounded-xl border-t-2 border-t-primary">
            <Layers className="w-8 h-8 text-primary mb-4" />
            <h4 className="font-bold text-lg mb-2">Future‑Proof Architecture</h4>
            <p className="text-sm text-muted-foreground">Open standards — Docker, Python, Kubernetes, Terraform — no vendor lock‑in. Built to scale globally.</p>
          </div>
          <div className="glass-card p-6 rounded-xl border-t-2 border-t-primary">
            <Search className="w-8 h-8 text-primary mb-4" />
            <h4 className="font-bold text-lg mb-2">Data‑Centric Approach</h4>
            <p className="text-sm text-muted-foreground">Clean, structured data powering dashboards, forecasting and informed leadership decisions.</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
