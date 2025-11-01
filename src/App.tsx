import { Sparkles, Home, Building2, GraduationCap, Hotel, Landmark, Trash2, TruckIcon, CheckCircle, Phone, Mail, Shield, DollarSign, Users } from 'lucide-react';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { About } from './components/About';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
