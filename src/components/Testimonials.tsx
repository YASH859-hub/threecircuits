import { motion } from 'motion/react';

const testimonials = [
  {
    quote: "ThreeCircuits transformed our operational bottlenecks into a streamlined, automated workflow. Their AI implementation saved us hundreds of hours monthly.",
    author: "Company Director",
    role: "Logistics Enterprise"
  },
  {
    quote: "A rare partner that actually understands both cutting-edge AI and core business logic. The architecture they deployed is flawless and highly scalable.",
    author: "VP of Engineering",
    role: "SaaS Platform"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-surface-gray border-y border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-10 rounded-3xl bg-white border border-black/5 shadow-sm flex flex-col justify-between h-full"
            >
              <p className="text-tc-dark/70 text-lg leading-relaxed mb-10 font-light">"{t.quote}"</p>
              <div>
                <div className="text-tc-dark font-semibold text-sm mb-1">{t.author}</div>
                <div className="text-sm text-tc-dark/50">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}