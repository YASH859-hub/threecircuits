import Logo from './Logo';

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
}