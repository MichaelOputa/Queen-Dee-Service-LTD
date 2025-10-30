import { Sparkles, Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-15"></div>

      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/90 via-blue-800/85 to-blue-950/90"></div>

      <nav className="relative z-50 container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
              <Sparkles className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight">Queen Dee Services LTD</h1>
              <p className="text-blue-200 text-xs md:text-sm">Professional Cleaning Excellence</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="tel:07013043572"
              className="hidden md:flex items-center space-x-2 bg-white text-blue-900 px-6 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              <span>Call Us Now</span>
            </a>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 mt-2 mx-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-top">
            <div className="py-4">
              <a
                href="#services"
                onClick={() => setIsMenuOpen(false)}
                className="block px-6 py-4 text-blue-900 font-semibold hover:bg-blue-50 transition-colors"
              >
                Our Services
              </a>
              <a
                href="#why-choose-us"
                onClick={() => setIsMenuOpen(false)}
                className="block px-6 py-4 text-blue-900 font-semibold hover:bg-blue-50 transition-colors"
              >
                Why Choose Us
              </a>
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="block px-6 py-4 text-blue-900 font-semibold hover:bg-blue-50 transition-colors"
              >
                Contact Us
              </a>
              <div className="border-t border-blue-100 mt-2 pt-4 px-6 pb-4">
                <a
                  href="tel:07013043572"
                  className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all w-full"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Us Now</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      <div className="relative z-10 container mx-auto px-6 py-20 md:py-32">
        <div className="max-w-4xl">
          <div className="inline-block bg-blue-600/30 backdrop-blur-sm border border-blue-400/30 rounded-full px-6 py-2 mb-6">
            <span className="text-blue-200 font-medium">Nigeria's Premier Cleaning Service</span>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Making Every Space
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
              Shine Like Royalty!
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-blue-100 mb-10 leading-relaxed max-w-2xl">
            Professional cleaning services for homes, offices, hotels, schools, and more.
            Experience the royal treatment with our trusted team.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#services"
              className="inline-flex items-center justify-center bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Our Services
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-blue-600/20 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-600/30 transition-all"
            >
              Get a Free Quote
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-white">500+</div>
              <div className="text-blue-200 mt-1">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white">100%</div>
              <div className="text-blue-200 mt-1">Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white">24/7</div>
              <div className="text-blue-200 mt-1">Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white">10+</div>
              <div className="text-blue-200 mt-1">Years Experience</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
}
