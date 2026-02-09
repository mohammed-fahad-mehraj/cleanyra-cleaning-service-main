import { Home, Building2, Sparkles, TruckIcon } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Residential Cleaning',
    description: 'Keep your home spotless with our regular or one-time cleaning services tailored to your needs.',
    image: 'https://images.pexels.com/photos/4239146/pexels-photo-4239146.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: Building2,
    title: 'Office Cleaning',
    description: 'Maintain a professional workspace with our comprehensive office cleaning solutions.',
    image: '/image.jpg'
  },
  {
    icon: Sparkles,
    title: 'Deep Cleaning',
    description: 'Intensive cleaning service that reaches every corner and surface of your space.',
    image: '/deep-cleaning.jpg'
  },
  {
    icon: TruckIcon,
    title: 'Move-In / Move-Out',
    description: 'Complete cleaning for properties during transitions. Perfect for landlords and new homeowners.',
    image: '/moveout-image.jpg'
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive cleaning solutions for every space and occasion
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <service.icon className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
