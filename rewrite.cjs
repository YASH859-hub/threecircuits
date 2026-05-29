const fs = require('fs');
const path = require('path');

const components = {
  'Logo.tsx': `export default function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 108" className={className}>
      <path 
        d="M 16 20 L 36 20 L 53 37 L 36 54 L 53 71 L 36 88 L 16 88" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <path 
        d="M 16 54 L 36 54" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <circle cx="16" cy="20" r="6" fill="#2563EB" />
      <circle cx="16" cy="54" r="6" fill="#2563EB" />
      <circle cx="16" cy="88" r="6" fill="#2563EB" />
    </svg>
  );
}`,
  'Navbar.tsx': `import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <Logo className="w-6 h-6 text-tc-dark" />
          <span className="font-display font-semibold text-lg tracking-tight text-tc-dark">
            ThreeCircuits
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-tc-dark/60">
          <a href="#services" className="hover:text-tc-dark transition-colors">Services</a>
          <a href="#solutions" className="hover:text-tc-dark transition-colors">Solutions</a>
          <a href="#process" className="hover:text-tc-dark transition-colors">Process</a>
          <a href="#about" className="hover:text-tc-dark transition-colors">About</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium text-tc-dark/80 hover:text-tc-dark transition-colors">
            Log In
          </button>
          <button className="px-4 py-2 rounded-full bg-tc-dark text-white font-medium text-sm hover:opacity-90 transition-opacity">
            Book Consultation
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center gap-4">
          <button className="text-tc-dark" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-black/5 px-6 py-4 flex flex-col gap-4 shadow-xl">
          <a href="#services" className="text-sm font-medium text-tc-dark/80" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#solutions" className="text-sm font-medium text-tc-dark/80" onClick={() => setIsOpen(false)}>Solutions</a>
          <a href="#process" className="text-sm font-medium text-tc-dark/80" onClick={() => setIsOpen(false)}>Process</a>
          <a href="#about" className="text-sm font-medium text-tc-dark/80" onClick={() => setIsOpen(false)}>About</a>
          <hr className="border-black/5 my-2" />
          <button className="w-full px-5 py-3 rounded-lg bg-tc-blue text-white font-medium text-sm">
            Book Consultation
          </button>
        </div>
      )}
    </nav>
  );
}`,
  'Hero.tsx': `import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-surface-offwhite">
      {/* Elegant background gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-tc-blue/10 blur-[120px] rounded-full mix-blend-multiply opacity-70" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-tc-indigo/10 blur-[100px] rounded-full mix-blend-multiply opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/5 bg-white shadow-sm mb-8">
            <Sparkles className="w-4 h-4 text-tc-blue" />
            <span className="text-xs font-semibold text-tc-dark tracking-wide uppercase">Enterprise AI Solutions</span>
          </div>
          
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-tc-dark leading-[1.05] mb-6">
            Building the Future with <span className="text-tc-blue">AI & Intelligent</span> Technology
          </h1>
          
          <p className="text-lg text-tc-dark/60 leading-relaxed mb-10 max-w-xl font-light">
            ThreeCircuits helps businesses automate operations, build custom software, deploy AI solutions, and accelerate growth through modern technology.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-tc-dark text-white font-medium text-sm hover:bg-black transition-colors flex items-center justify-center gap-2 group shadow-lg shadow-black/10">
              Book a Strategy Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border border-black/5 text-tc-dark font-medium text-sm hover:bg-surface-gray transition-colors flex items-center justify-center gap-2 shadow-sm">
              Explore Services
            </button>
          </div>
        </motion.div>

        {/* Clean, minimalist illustration area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center"
        >
          <div className="relative w-full max-w-lg aspect-square">
            {/* Glassmorphism main card */}
            <div className="absolute inset-4 sm:inset-10 bg-white/40 backdrop-blur-3xl rounded-[2rem] border border-white shadow-2xl p-8 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-xl bg-tc-blue/10 text-tc-blue flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-black/10" />
                  <div className="w-2 h-2 rounded-full bg-black/10" />
                  <div className="w-2 h-2 rounded-full bg-black/10" />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="h-4 bg-black/5 rounded-full w-3/4" />
                <div className="h-4 bg-black/5 rounded-full w-1/2" />
                <div className="h-4 bg-black/5 rounded-full w-5/6" />
              </div>
            </div>

            {/* Floating elements representing data/nodes */}
            <motion.div 
              animate={{ y: [-15, 15, -15] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute top-0 right-[-1rem] p-5 rounded-2xl bg-white border border-black/5 shadow-xl z-30 w-48"
            >
              <div className="text-xs text-tc-dark/50 mb-2 font-medium">Model Inference</div>
              <div className="text-2xl font-display font-semibold text-tc-dark flex items-baseline gap-1">
                12<span className="text-sm font-sans text-tc-dark/40">ms</span>
              </div>
              <div className="mt-2 text-[10px] text-green-600 font-medium flex items-center gap-1 bg-green-50 w-fit px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Optimized
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [15, -15, 15] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-10 left-[-2rem] p-4 rounded-xl bg-tc-dark text-white shadow-2xl z-30"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                </div>
                <div>
                  <div className="text-xs text-white/60 mb-0.5">Automation Status</div>
                  <div className="text-sm font-medium">Active & Deploying</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}`,
  'Trust.tsx': `import { motion } from 'motion/react';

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
}`,
  'Services.tsx': `import { motion } from 'motion/react';
import { Brain, Settings2, Laptop, Database, LineChart, Target } from 'lucide-react';

const services = [
  {
    icon: <Brain className="w-5 h-5" />,
    title: "AI Solutions",
    items: ["AI Agents", "AI Assistants", "Custom Chatbots", "Generative AI Systems", "AI Integrations"]
  },
  {
    icon: <Settings2 className="w-5 h-5" />,
    title: "Automation Systems",
    items: ["Workflow Automation", "CRM Automation", "Lead Management", "WhatsApp Automation", "Business Process Automation"]
  },
  {
    icon: <Laptop className="w-5 h-5" />,
    title: "Software Development",
    items: ["SaaS Platforms", "Web Applications", "Enterprise Software", "Internal Tools", "API Development"]
  },
  {
    icon: <Database className="w-5 h-5" />,
    title: "Digital Infrastructure",
    items: ["Websites", "E-Commerce Platforms", "Cloud Deployment", "Databases", "Backend Systems"]
  },
  {
    icon: <LineChart className="w-5 h-5" />,
    title: "Data & Analytics",
    items: ["Dashboards", "Reporting Systems", "Business Intelligence", "Predictive Analytics", "Data Visualization"]
  },
  {
    icon: <Target className="w-5 h-5" />,
    title: "Technology Consulting",
    items: ["AI Strategy", "Digital Transformation", "Technical Architecture", "Innovation Consulting", "Process Optimization"]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-surface-gray relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 max-w-2xl">
          <h2 className="font-display text-4xl font-bold text-tc-dark mb-6 tracking-tight">Enterprise Capabilities</h2>
          <p className="text-tc-dark/60 text-lg font-light leading-relaxed">
            Delivering scalable, intelligent solutions across the entire technology stack to accelerate your business operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white border border-black/5 hover:shadow-xl hover:shadow-black/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-surface-offwhite border border-black/5 flex items-center justify-center text-tc-blue mb-8 group-hover:scale-110 group-hover:bg-tc-blue group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-tc-dark mb-6">{service.title}</h3>
              <ul className="space-y-4">
                {service.items.map((item) => (
                  <li key={item} className="text-sm text-tc-dark/60 flex items-center gap-3">
                    <svg className="w-4 h-4 text-black/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}`,
  'Process.tsx': `import { motion } from 'motion/react';

const steps = [
  { num: "1", title: "Discovery" },
  { num: "2", title: "Strategy & Planning" },
  { num: "3", title: "Development" },
  { num: "4", title: "Deployment" },
  { num: "5", title: "Continuous Optimization" }
];

export default function Process() {
  return (
    <section id="process" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24">
          <h2 className="font-display text-4xl font-bold text-tc-dark mb-6 tracking-tight">From Idea to Impact</h2>
          <p className="text-tc-dark/60 text-lg max-w-2xl font-light">A rigorous, structured approach to building reliable technology solutions.</p>
        </div>

        <div className="relative">
          {/* Horizontal Line background */}
          <div className="hidden md:block absolute top-[28px] left-[28px] right-[28px] h-0.5 bg-surface-gray -z-10" />
          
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
                  <h3 className="text-base font-semibold text-tc-dark">{step.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}`,
  'Solutions.tsx': `import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const solutions = [
  { title: "AI Customer Support Platform", category: "AI Agents", color: "bg-blue-50" },
  { title: "AI Sales Assistant", category: "Automation", color: "bg-emerald-50" },
  { title: "Business Analytics Dashboard", category: "Data & Analytics", color: "bg-orange-50" },
  { title: "Custom CRM System", category: "Software Dev", color: "bg-purple-50" },
  { title: "Workflow Automation Engine", category: "Automation", color: "bg-indigo-50" },
  { title: "Enterprise Data Platform", category: "Infrastructure", color: "bg-rose-50" }
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-32 bg-surface-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-bold text-tc-dark mb-6 tracking-tight">Featured Solutions</h2>
            <p className="text-tc-dark/60 text-lg font-light">Real-world applications driving efficiency and revenue for modern enterprises.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, i) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer bg-white rounded-2xl border border-black/5 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
            >
              <div className={\`h-48 \${solution.color} border-b border-black/5 p-6 flex flex-col justify-between relative overflow-hidden\`}>
                <div className="absolute top-0 right-0 p-4 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-tc-dark" />
                  </div>
                </div>
                {/* Mockup visual elements - very minimal */}
                <div className="mt-auto">
                    <div className="w-3/4 h-3 bg-black/5 rounded-full mb-2" />
                    <div className="w-1/2 h-3 bg-black/5 rounded-full" />
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs font-semibold tracking-wide uppercase text-tc-blue mb-2">{solution.category}</div>
                <h3 className="text-lg font-semibold text-tc-dark">{solution.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}`,
  'WhyUs.tsx': `import { motion } from 'motion/react';
import { Target, Cpu, ShieldCheck, TrendingUp, Layers, Handshake } from 'lucide-react';

const reasons = [
  { icon: Cpu, title: "AI-First Thinking", desc: "Intelligence integrated at the core of your systems, not bolted on as an afterthought." },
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
}`,
  'TechStack.tsx': `import { motion } from 'motion/react';

const technologies = [
  "OpenAI", "Anthropic", "Python", "FastAPI", "Next.js", "React", "PostgreSQL", "Docker", "AWS", "Azure", "Supabase", "LangChain"
];

export default function TechStack() {
  return (
    <section className="py-24 bg-surface-offwhite border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-tc-dark/40 tracking-widest uppercase">Powered By Modern Technology</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="px-6 py-3 rounded-full bg-white border border-black/5 text-sm font-medium text-tc-dark/70 shadow-sm hover:shadow-md transition-shadow cursor-default"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}`,
  'Results.tsx': `import { motion } from 'motion/react';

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
    </section>
  );
}`,
  'Testimonials.tsx': `import { motion } from 'motion/react';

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
}`,
  'CTA.tsx': `import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-tc-dark text-white">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-tc-blue/20 blur-[150px] rounded-full opacity-60" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 tracking-tight">
            Ready to Transform Your Business with AI?
          </h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Partner with ThreeCircuits to build intelligent systems, modern software, and scalable digital solutions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-tc-dark font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 group shadow-xl">
              Book Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white font-medium text-sm hover:bg-white/20 transition-colors backdrop-blur-md">
              Start Your Project
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}`,
  'Footer.tsx': `import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="py-16 bg-white border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Logo className="w-6 h-6 text-tc-dark" />
              <span className="font-display font-semibold text-lg tracking-tight text-tc-dark">
                ThreeCircuits
              </span>
            </div>
            <p className="text-sm text-tc-dark/50 max-w-xs font-medium">
              Engineering Intelligent Growth.
            </p>
          </div>

          <div>
            <h4 className="text-tc-dark font-semibold text-sm mb-4">Navigation</h4>
            <div className="flex flex-col gap-3">
              <a href="#services" className="text-sm text-tc-dark/60 hover:text-tc-dark transition-colors">Services</a>
              <a href="#solutions" className="text-sm text-tc-dark/60 hover:text-tc-dark transition-colors">Solutions</a>
              <a href="#about" className="text-sm text-tc-dark/60 hover:text-tc-dark transition-colors">About</a>
              <a href="#contact" className="text-sm text-tc-dark/60 hover:text-tc-dark transition-colors">Contact</a>
            </div>
          </div>
          
          <div>
            <h4 className="text-tc-dark font-semibold text-sm mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:hello@threecircuits.com" className="text-sm text-tc-dark/60 hover:text-tc-dark transition-colors">hello@threecircuits.com</a>
              <span className="text-sm text-tc-dark/60">www.threecircuits.com</span>
            </div>
          </div>

          <div>
            <h4 className="text-tc-dark font-semibold text-sm mb-4">Social</h4>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-sm text-tc-dark/60 hover:text-tc-dark transition-colors">LinkedIn</a>
              <a href="#" className="text-sm text-tc-dark/60 hover:text-tc-dark transition-colors">X</a>
              <a href="#" className="text-sm text-tc-dark/60 hover:text-tc-dark transition-colors">Instagram</a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-tc-dark/40 font-medium">
          <p>&copy; {new Date().getFullYear()} ThreeCircuits. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-tc-dark transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-tc-dark transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}`
};

for (const [filename, content] of Object.entries(components)) {
  fs.writeFileSync(path.join(__dirname, 'src', 'components', filename), content);
}
console.log("Rewritten files");
