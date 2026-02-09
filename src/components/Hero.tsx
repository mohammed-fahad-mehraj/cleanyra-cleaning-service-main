import { Phone } from 'lucide-react';

export function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-green-50 pt-20 pb-24 lg:pt-32 lg:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Reliable Cleaning Services You Can Trust
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
              Professional home and office cleaning that fits your schedule. Experience spotless spaces with our trained, eco-friendly cleaning team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={scrollToContact}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
              >
                Get a Free Quote
              </button>
              <a
                href="tel:+1(775) 124-4717"
                className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-full font-semibold text-lg transition-all border-2 border-gray-200 flex items-center justify-center gap-2 shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </div>
          <div className="relative">
            <img
              src="/pexels-tima-miroshnichenko-6195281.jpg"
              alt="Professional cleaner in uniform washing window"
              className="rounded-3xl shadow-2xl w-full h-[400px] lg:h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
