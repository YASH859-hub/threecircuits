import { motion } from 'motion/react';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-surface-offwhite border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-4xl font-bold text-tc-dark mb-6 tracking-tight">Contact Us</h2>
          <p className="text-tc-dark/60 text-lg max-w-2xl font-light">
            Ready to solve your business challenges? Get in touch with our team of technology experts to discuss your next project.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-tc-dark mb-2">First Name</label>
                  <input type="text" id="firstName" className="w-full h-12 px-4 rounded-xl border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-tc-blue/20 transition-shadow" placeholder="John" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-tc-dark mb-2">Last Name</label>
                  <input type="text" id="lastName" className="w-full h-12 px-4 rounded-xl border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-tc-blue/20 transition-shadow" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-tc-dark mb-2">Work Email</label>
                <input type="email" id="email" className="w-full h-12 px-4 rounded-xl border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-tc-blue/20 transition-shadow" placeholder="john@company.com" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-tc-dark mb-2">How can we help?</label>
                <textarea id="message" rows={5} className="w-full p-4 rounded-xl border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-tc-blue/20 transition-shadow resize-none" placeholder="Tell us about your challenges..."></textarea>
              </div>

              <button type="submit" className="h-12 px-8 rounded-xl bg-tc-dark text-white font-medium hover:bg-tc-dark/90 transition-colors w-full md:w-auto">
                Send Message
              </button>
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <h3 className="text-xl font-bold text-tc-dark mb-6">Our Offices</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-tc-blue/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-tc-blue" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-tc-dark mb-1">Mumbai</h4>
                    <p className="text-tc-dark/60 text-sm font-light leading-relaxed">
                      Mumbai, India
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-tc-blue/10 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-tc-blue" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-tc-dark mb-1">Email Us</h4>
                    <p className="text-tc-dark/60 text-sm font-light">
                      hello@threecircuits.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-tc-blue/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-tc-blue" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-tc-dark mb-1">Call Us</h4>
                    <p className="text-tc-dark/60 text-sm font-light">
                      8767604204
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
