import { motion } from 'motion/react';

const badges = [
  "AI Solutions",
  "Software Development",
  "Automation Systems",
  "Data Intelligence",
  "Cloud Infrastructure"
];

export default function Trust() {
  return (
    <section className="py-20 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm font-semibold text-tc-dark/40 tracking-widest uppercase mb-10">
          Trusted Technology Partner for Modern Businesses
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
          {badges.map((badge, i) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-base font-display font-medium text-tc-dark/60 hover:text-tc-dark transition-colors cursor-default flex items-center gap-2"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-tc-blue/40" />
              {badge}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}