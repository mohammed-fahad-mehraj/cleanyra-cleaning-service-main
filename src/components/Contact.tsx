import { useState, FormEvent } from 'react';
import { Phone, Mail, MapPin, Loader2 } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] =
    useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // ✅ DEMO MODE (no backend)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Get Your Free Quote
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to experience the Cleanyra difference? Contact us today for a free quote.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border-2 rounded-xl"
            />

            <input
              type="email"
              placeholder="Email Address"
              required
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 border-2 rounded-xl"
            />

            <input
              placeholder="Phone Number"
              required
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 border-2 rounded-xl"
            />

            <textarea
              placeholder="Your Message"
              rows={4}
              value={formData.message}
              onChange={e => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 border-2 rounded-xl"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-4 rounded-full font-semibold flex justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" /> Sending...
                </>
              ) : (
                'Get Free Quote'
              )}
            </button>

            {submitStatus === 'success' && (
              <p className="text-green-600 font-semibold text-center">
                Message sent successfully ✅
              </p>
            )}
          </form>

          <div className="bg-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

            <div className="space-y-4">
              <div className="flex gap-4">
                <Phone /> (775) 124-4717
              </div>
              <div className="flex gap-4">
                <Mail /> info@cleanyra.com
              </div>
              <div className="flex gap-4">
                <MapPin /> Serving metropolitan areas
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
