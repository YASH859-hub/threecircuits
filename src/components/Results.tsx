import { motion } from 'motion/react';

const metrics = [
  { label: "Operational Efficiency", value: "3x" },
  { label: "Automation Coverage", value: "85%" },
  { label: "Faster Response Times", value: "60%" },
  { label: "Process Optimization", value: "40%" },
];

export default function Results() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display text-4xl font-bold text-tc-dark mb-6 tracking-tight">Measurable Impact</h2>
            <p className="text-tc-dark/60 text-lg font-light leading-relaxed mb-8">
              We design systems that don't just look good, but fundamentally change the mathematics of how your business operates.
            </p>
          </div>
          
          <div className="relative">
            <motion.div
              animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.95, 1.05, 0.95] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute inset-0 bg-tc-blue/20 blur-[80px] rounded-full -z-10"
            />
            <div className="grid grid-cols-2 gap-4">
              {metrics.map((metric, i) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-2xl bg-surface-offwhite border border-black/5 border-l-2 border-l-tc-blue"
                >
                  <div className="text-3xl font-display font-bold text-tc-dark mb-2">{metric.value}</div>
                  <div className="text-sm font-medium text-tc-dark/60">{metric.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}