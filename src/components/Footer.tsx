import { Sparkles, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Queen Dee Services LTD</h3>
                <p className="text-blue-200 text-sm">Making Every Space Shine Like Royalty!</p>
              </div>
            </div>
            <p className="text-blue-200 leading-relaxed mb-6">
              Nigeria's premier cleaning service provider, offering professional and affordable cleaning solutions for residential and commercial spaces. Trust us to deliver excellence with every clean.
            </p>
            <div className="flex space-x-4">
              <a href="tel:07013043572" className="bg-blue-800 hover:bg-blue-700 px-6 py-3 rounded-full transition-colors font-semibold text-sm">
                Call Us Today
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-blue-200 hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="text-blue-200 hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-blue-200 hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-blue-200 hover:text-white transition-colors">
                  Get a Quote
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <a href="tel:07013043572" className="text-blue-200 hover:text-white transition-colors block">
                    07013043572
                  </a>
                  <a href="tel:09132433968" className="text-blue-200 hover:text-white transition-colors block">
                    09132433968
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                <a href="mailto:queendeeservicesqds@gmail.com" className="text-blue-200 hover:text-white transition-colors break-all">
                  queendeeservicesqds@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-blue-300 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Queen Dee Services LTD. All rights reserved.
            </p>
            <p className="text-blue-300 text-sm text-center md:text-right">
              Professional Cleaning Services Across Nigeria
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
