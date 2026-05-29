import { motion } from 'motion/react';
import { Target, Cpu, ShieldCheck, TrendingUp, Layers, Handshake } from 'lucide-react';

const reasons = [
  { icon: Cpu, title: "Problem-First Thinking", desc: "We don't force a specific technology. We find the right tool to solve your exact challenge." },
  { icon: Target, title: "Business-Focused Approach", desc: "Every architecture decision maps directly to measurable business outcomes and ROI." },
  { icon: TrendingUp, title: "Scalable Solutions", desc: "Built on elastic cloud infrastructure designed to grow with your data and user base." },
  { icon: Layers, title: "Modern Technology Stack", desc: "Leveraging the most reliable, performant frameworks used by top-tier tech companies." },
  { icon: ShieldCheck, title: "Engineering Excellence", desc: "Robust codebases, strict type-safety, and rigorous testing standards." },
  { icon: Handshake, title: "Long-Term Partnership", desc: "We act as your dedicated technical arm, supporting you well beyond deployment." }
];

export default function WhyUs() {
  return (
    <section id="about" className="py-32 bg-white border-y border-black/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24">
          <h2 className="font-display text-4xl font-bold text-tc-dark mb-6 tracking-tight">Why ThreeCircuits</h2>
          <p className="text-tc-dark/60 text-lg max-w-2xl font-light">Combining deep technical expertise with strategic business acumen.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-5"
            >
              <div className="shrink-0 w-10 h-10 rounded-lg bg-surface-offwhite border border-black/5 flex items-center justify-center text-tc-dark">
                <reason.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-tc-dark mb-2">{reason.title}</h3>
                <p className="text-sm text-tc-dark/60 leading-relaxed font-light">{reason.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}