import { Shield, DollarSign, Users, CheckCircle, Clock, Award } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Reliable & Trusted Team',
    description: 'Thoroughly vetted professionals you can trust in your space',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    icon: DollarSign,
    title: 'Affordable Packages for Every Budget',
    description: 'Competitive pricing without compromising on quality',
    color: 'bg-cyan-100 text-cyan-600'
  },
  {
    icon: Users,
    title: 'Experienced Professionals',
    description: 'Skilled team with years of cleaning expertise',
    color: 'bg-sky-100 text-sky-600'
  },
  {
    icon: CheckCircle,
    title: '100% Satisfaction Guaranteed',
    description: 'We are not satisfied until you are completely happy',
    color: 'bg-teal-100 text-teal-600'
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Flexible scheduling to fit your busy lifestyle',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Eco-friendly products and royal-level attention to detail',
    color: 'bg-cyan-100 text-cyan-600'
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold mb-4">
            Our Commitment
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the difference with Queen Dee Services - where quality meets affordability
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-blue-100"
              >
                <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-3xl p-12 md:p-16 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/4239013/pexels-photo-4239013.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10"></div>

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Experience Royal Cleaning?
            </h3>
            <p className="text-xl text-blue-100 mb-8">
              Join hundreds of satisfied clients who trust us with their spaces.
              Get your free quote today and see the Queen Dee difference!
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-white text-blue-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              Get Your Free Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
