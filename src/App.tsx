import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Services from './components/Services';
import Process from './components/Process';
import WhyUs from './components/WhyUs';
import TechStack from './components/TechStack';
import Results from './components/Results';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

export default function App() {
  return (
    <div className="min-h-screen bg-surface-white text-tc-dark selection:bg-tc-blue selection:text-white font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <Services />
        <Process />
        <WhyUs />
        <TechStack />
        <Results />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
