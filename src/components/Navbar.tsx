import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-black/5"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <Logo className="w-6 h-6 text-tc-dark" />
          <span className="font-display font-bold text-[19px] w-[110px] h-[29px] tracking-tight text-tc-dark">
            ThreeCircuits
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-tc-dark/60">
          <a href="#solutions" className="hover:text-tc-dark transition-colors">Solutions</a>
          <a href="#process" className="hover:text-tc-dark transition-colors">Process</a>
          <a href="#about" className="hover:text-tc-dark transition-colors">About</a>
          <a href="#contact" className="hover:text-tc-dark transition-colors">Contact Us</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium text-tc-dark/80 hover:text-tc-dark transition-colors">
            Log In
          </button>
          <a href="#contact" className="px-4 py-2 rounded-full bg-tc-dark text-white font-medium text-sm hover:opacity-90 transition-opacity">
            Book Consultation
          </a>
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
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-black/5 px-6 py-4 flex flex-col gap-4 shadow-xl overflow-hidden"
        >
          <a href="#solutions" className="text-sm font-medium text-tc-dark/80" onClick={() => setIsOpen(false)}>Solutions</a>
          <a href="#process" className="text-sm font-medium text-tc-dark/80" onClick={() => setIsOpen(false)}>Process</a>
          <a href="#about" className="text-sm font-medium text-tc-dark/80" onClick={() => setIsOpen(false)}>About</a>
          <a href="#contact" className="text-sm font-medium text-tc-dark/80" onClick={() => setIsOpen(false)}>Contact Us</a>
          <hr className="border-black/5 my-2" />
          <a href="#contact" className="w-full px-5 py-3 rounded-lg bg-tc-blue text-white font-medium text-sm text-center block" onClick={() => setIsOpen(false)}>
            Book Consultation
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}