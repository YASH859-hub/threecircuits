import { motion } from 'motion/react';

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
}