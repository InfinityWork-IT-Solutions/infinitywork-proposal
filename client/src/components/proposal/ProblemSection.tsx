import { motion } from "framer-motion";
import { TrendingDown, AlertTriangle, Activity } from "lucide-react";

export function ProblemSection() {
  return (
    <section className="mb-24 page-break">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-heading font-extrabold mb-6">
          The High Cost of <span className="text-destructive">Digital Stagnation</span>
        </h2>
        <p className="text-lg text-muted leading-relaxed max-w-3xl mb-12">
          Digital stagnation is the silent threat draining businesses globally. It appears as outdated systems, 
          scattered data, manual processing, and inability to scale — forming a chokehold on revenue, 
          productivity, and stability.
        </p>

        <h3 className="text-2xl font-heading font-bold text-primary mb-6 flex items-center gap-2">
          <Activity className="w-6 h-6" />
          Market Reality — Why This Matters
        </h3>
        
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="glass-card p-6 rounded-xl border-l-4 border-l-destructive relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <AlertTriangle className="w-24 h-24 text-destructive" />
            </div>
            <div className="text-5xl font-black text-destructive mb-2">70%</div>
            <p className="text-muted-foreground font-medium">Failure rate of SMEs within five years where inefficiency and poor cashflow management exist.</p>
          </div>

          <div className="glass-card p-6 rounded-xl border-l-4 border-l-destructive relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <TrendingDown className="w-24 h-24 text-destructive" />
            </div>
            <div className="text-5xl font-black text-destructive mb-2">-15%</div>
            <p className="text-muted-foreground font-medium">Revenue gap between low-digital and high-digital businesses in the modern market.</p>
          </div>

          <div className="glass-card p-6 rounded-xl border-l-4 border-l-primary relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Activity className="w-24 h-24 text-primary" />
            </div>
            <div className="text-5xl font-black text-primary mb-2">30%</div>
            <p className="text-muted-foreground font-medium">Estimated waste in manual labour & redundant IT spend that automation can reclaim.</p>
          </div>
        </div>

        <h3 className="text-2xl font-heading font-bold text-primary mb-6">The Technical & Digital Gap</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Data Fragmentation", desc: "Data trapped in Excel, devices, and disconnected systems slows decision-making and introduces errors." },
            { title: "Inability to Scale", desc: "Systems fail or underperform during peak demand, causing revenue loss and reduced customer trust." },
            { title: "Human Glue Problem", desc: "Staff manually move data between systems — the most expensive and error-prone workflow in your organisation." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl bg-card/30 border border-white/5 hover:border-primary/30 transition-colors"
            >
              <h4 className="font-bold text-lg text-foreground mb-2">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-primary to-emerald-700 text-black text-center shadow-lg shadow-primary/20">
          <h3 className="text-2xl font-bold mb-2">Stop the Bleeding</h3>
          <p className="font-medium opacity-90">Every month without optimisation compounds operational loss. Begin with a strategic audit.</p>
        </div>
      </motion.div>
    </section>
  );
}
