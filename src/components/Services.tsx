import { Home, Building2, GraduationCap, Hotel, Landmark, Sparkles, Trash2, TruckIcon, HardHat } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Homes & Apartments',
    description: 'Complete residential cleaning for a spotless living space',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Building2,
    title: 'Offices & Corporate Buildings',
    description: 'Professional workspace cleaning to boost productivity',
    color: 'from-cyan-500 to-cyan-600'
  },
  {
    icon: GraduationCap,
    title: 'Schools',
    description: 'Safe and thorough cleaning for educational facilities',
    color: 'from-sky-500 to-sky-600'
  },
  {
    icon: Hotel,
    title: 'Hotels',
    description: 'Premium hospitality cleaning services',
    color: 'from-blue-600 to-blue-700'
  },
  {
    icon: Landmark,
    title: 'Banks',
    description: 'Professional cleaning for financial institutions',
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    icon: Sparkles,
    title: 'Deep Cleaning',
    description: 'Intensive cleaning for stubborn dirt and grime',
    color: 'from-teal-500 to-teal-600'
  },
  {
    icon: TruckIcon,
    title: 'Move-in / Move-out Cleaning',
    description: 'Perfect for relocations and property handovers',
    color: 'from-cyan-600 to-cyan-700'
  },
  {
    icon: Trash2,
    title: 'Event Cleanup',
    description: 'Fast and efficient post-event cleaning services',
    color: 'from-blue-500 to-sky-600'
  },
  {
    icon: HardHat,
    title: '100% Construction Cleaning',
    description: 'Complete post-construction site cleanup',
    color: 'from-slate-600 to-slate-700'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold mb-4">
            What We Do
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Services We Offer
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive cleaning solutions tailored to meet all your residential and commercial needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
