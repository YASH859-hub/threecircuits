import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden bg-tc-dark text-white">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-tc-blue/20 blur-[150px] rounded-full opacity-60" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 tracking-tight">
            Ready to Solve Your Business Challenges?
          </h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Partner with ThreeCircuits to build intelligent systems, modern software, and scalable digital solutions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="#contact" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-tc-dark font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 group shadow-xl">
              Book Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white font-medium text-sm hover:bg-white/20 transition-colors backdrop-blur-md flex items-center justify-center">
              Start Your Project
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}