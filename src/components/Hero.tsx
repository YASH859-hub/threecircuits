import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import heroMockup from '../assets/images/hero_saas_mockup_1779996008815.png';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-surface-offwhite">
      {/* Elegant background gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-tc-blue/10 blur-[120px] rounded-full mix-blend-multiply opacity-70" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-tc-indigo/10 blur-[100px] rounded-full mix-blend-multiply opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/5 bg-white shadow-sm mb-8">
            <Sparkles className="w-4 h-4 text-tc-blue" />
            <span className="text-xs font-semibold text-tc-dark tracking-wide uppercase">Technology Solutions Partner</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-tc-dark leading-[1.05] mb-6">
            Technology Solutions Built Around Your <span className="text-[#54586a]">Business Challenges</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg text-tc-dark/60 leading-relaxed mb-10 max-w-xl font-light">
            Every business faces unique challenges. At ThreeCircuits, we start by understanding your goals, bottlenecks, and growth opportunities. Then we design the right solution—whether that involves AI, automation, software development, websites, data systems, or digital transformation.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4">
            <a href="#contact" className="w-full sm:w-auto px-8 py-4 rounded-full bg-tc-dark text-white font-medium text-sm hover:bg-black transition-colors flex items-center justify-center gap-2 group shadow-lg shadow-black/10">
              Book a Strategy Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#solutions" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border border-black/5 text-tc-dark font-medium text-sm hover:bg-surface-gray transition-colors flex items-center justify-center gap-2 shadow-sm">
              Explore Services
            </a>
          </motion.div>
        </motion.div>

        {/* Clean Hero Mockup Image */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full"
        >
          <motion.div 
            animate={{ y: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="relative rounded-[2rem] overflow-hidden border border-black/5 shadow-2xl bg-white p-2"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-tc-blue/5 to-transparent opacity-50"></div>
            <img 
              src={heroMockup} 
              alt="Dashboard Preview Mockup" 
              className="w-full h-auto rounded-[1.5rem] relative z-10 object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}