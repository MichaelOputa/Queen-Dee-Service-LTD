import queenImage from '../assets/Queen.jpg';

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Us</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Your Trusted Cleaning Partner
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              At Queen Dee Services Ltd, we understand that a clean environment is essential for both productivity and peace of mind. With years of experience in the cleaning industry, we have built our reputation on reliability, quality, and exceptional customer service.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Our team of trained professionals takes pride in delivering meticulous cleaning services tailored to your specific needs. Whether it's your home, office, or commercial space, we treat every property with the same level of care and attention to detail.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              We use eco-friendly products and modern cleaning techniques to ensure not only a spotless finish but also a safe environment for you, your family, and your employees. Our commitment to excellence has made us a preferred choice for countless satisfied clients.
            </p>
            <div className="mt-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Why Choose Us?</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Experienced and professional cleaning team</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Eco-friendly and safe cleaning products</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Flexible scheduling to fit your needs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">100% satisfaction guarantee</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-600 rounded-lg transform rotate-3"></div>
              <img
                src={queenImage}
                alt="Queen Dee Services"
                className="relative rounded-lg shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
