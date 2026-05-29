import { motion } from 'motion/react';

const steps = [
  { num: "1", title: "Listen", desc: "We begin by understanding your business, processes, goals, and challenges." },
  { num: "2", title: "Analyze", desc: "We identify inefficiencies, opportunities, and growth areas." },
  { num: "3", title: "Design", desc: "We create a tailored technology strategy." },
  { num: "4", title: "Build", desc: "We develop the right solution using AI, software, automation, websites, cloud systems, or data platforms." },
  { num: "5", title: "Scale", desc: "We help optimize and grow your business over time." }
];

export default function Process() {
  return (
    <section id="process" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24">
          <h2 className="font-display text-4xl font-bold text-tc-dark mb-6 tracking-tight">Our Approach</h2>
          <p className="text-tc-dark/60 text-lg max-w-2xl font-light">A rigorous, structured approach to building reliable technology solutions.</p>
        </div>

        <div className="relative">
          {/* Horizontal Line background */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            viewport={{ once: true }}
            className="hidden md:block absolute top-[28px] left-[28px] right-[28px] h-0.5 bg-surface-gray -z-10 origin-left" 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative flex flex-row md:flex-col items-center md:items-start gap-6 md:gap-0"
              >
                <div className="w-14 h-14 rounded-full bg-white border border-black/10 shadow-sm flex items-center justify-center md:mb-6 font-display font-semibold text-lg text-tc-dark z-10 shrink-0">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-tc-dark mb-2 md:mt-2">{step.title}</h3>
                  <p className="text-sm text-tc-dark/60 leading-relaxed font-light">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}