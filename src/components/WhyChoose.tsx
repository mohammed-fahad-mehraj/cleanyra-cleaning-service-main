import { Shield, Leaf, DollarSign, Clock } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Trained & Trusted Staff',
    description: 'All our cleaners are thoroughly vetted, trained, and insured for your peace of mind.'
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Products',
    description: 'We use safe, environmentally responsible cleaning products that protect your family and pets.'
  },
  {
    icon: DollarSign,
    title: 'Affordable Pricing',
    description: 'Competitive rates with transparent pricing and no hidden fees. Quality service that fits your budget.'
  },
  {
    icon: Clock,
    title: 'On-Time Service',
    description: 'We respect your time with punctual arrivals and efficient service delivery every time.'
  }
];

export function WhyChoose() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Cleanyra</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to delivering exceptional cleaning services with professionalism and care
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all text-center"
            >
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <feature.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
