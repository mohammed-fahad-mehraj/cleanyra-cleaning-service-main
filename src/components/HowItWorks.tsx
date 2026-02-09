import { Calendar, Sparkles, Home } from 'lucide-react';

const steps = [
  {
    icon: Calendar,
    number: '1',
    title: 'Book a Service',
    description: 'Choose your service type and schedule a convenient time through our simple booking process.'
  },
  {
    icon: Sparkles,
    number: '2',
    title: 'We Clean Your Space',
    description: 'Our professional team arrives on time and delivers thorough, quality cleaning service.'
  },
  {
    icon: Home,
    number: '3',
    title: 'Enjoy a Spotless Environment',
    description: 'Relax and enjoy your perfectly clean space. Satisfaction guaranteed or we make it right.'
  }
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Getting professional cleaning service is easy with our simple three-step process
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center relative">
              <div className="bg-gradient-to-br from-blue-600 to-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <step.icon className="w-10 h-10 text-white" />
              </div>
              <div className="absolute top-8 left-1/2 w-full h-1 bg-gray-200 -z-10 hidden md:block">
                {index < steps.length - 1 && (
                  <div className="h-full bg-gradient-to-r from-blue-600 to-green-600 w-full"></div>
                )}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
