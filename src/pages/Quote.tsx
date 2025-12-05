import { useState, FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import { CheckCircle, Loader } from 'lucide-react';

export default function Quote() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    carMake: '',
    carModel: '',
    carYear: '',
    services: [] as string[],
    additionalDetails: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const serviceOptions = [
    'Exterior Wash & Wax',
    'Full Interior Detail',
    'Complete Detail Package',
    'Paint Correction',
    'Ceramic Coating',
    'Headlight Restoration',
    'Pet Hair Removal',
    'Engine Bay Detail',
    'Odor Elimination',
  ];

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const { error } = await supabase.from('quote_requests').insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          car_make: formData.carMake,
          car_model: formData.carModel,
          car_year: formData.carYear,
          services: formData.services,
          additional_details: formData.additionalDetails,
        },
      ]);

      if (error) throw error;

      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        carMake: '',
        carModel: '',
        carYear: '',
        services: [],
        additionalDetails: '',
      });

      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      setSubmitError('Failed to submit quote request. Please try again.');
      console.error('Error submitting quote:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-20">
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
              Get Your Custom Quote
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Tell us about your vehicle and the services you need. We'll get back to you within 24 hours with a personalized quote.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-red-600/20 p-8 sm:p-12">
              {submitSuccess && (
                <div className="mb-8 bg-green-500/10 border border-green-500/50 rounded-lg p-6 flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-green-500 font-semibold text-lg mb-1">Quote Request Submitted!</h3>
                    <p className="text-gray-300">
                      Thank you for your request. We'll review your information and send you a detailed quote within 24 hours.
                    </p>
                  </div>
                </div>
              )}

              {submitError && (
                <div className="mb-8 bg-red-500/10 border border-red-500/50 rounded-lg p-6">
                  <p className="text-red-500">{submitError}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-semibold mb-3">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-black/50 border border-red-600/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-3">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-black/50 border border-red-600/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-3">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-black/50 border border-red-600/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-3">Car Year</label>
                    <input
                      type="text"
                      required
                      value={formData.carYear}
                      onChange={(e) => setFormData({ ...formData, carYear: e.target.value })}
                      className="w-full bg-black/50 border border-red-600/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                      placeholder="2020"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-3">Car Make</label>
                    <input
                      type="text"
                      required
                      value={formData.carMake}
                      onChange={(e) => setFormData({ ...formData, carMake: e.target.value })}
                      className="w-full bg-black/50 border border-red-600/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                      placeholder="Toyota"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-3">Car Model</label>
                    <input
                      type="text"
                      required
                      value={formData.carModel}
                      onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                      className="w-full bg-black/50 border border-red-600/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                      placeholder="Camry"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-4">Select Services</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {serviceOptions.map((service) => (
                      <label
                        key={service}
                        className={`flex items-center p-4 rounded-lg border cursor-pointer transition-all duration-300 ${
                          formData.services.includes(service)
                            ? 'bg-red-600/20 border-red-600'
                            : 'bg-black/30 border-red-600/20 hover:border-red-600/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={formData.services.includes(service)}
                          onChange={() => handleServiceToggle(service)}
                          className="w-5 h-5 text-red-600 bg-black border-red-600/50 rounded focus:ring-red-600 focus:ring-2"
                        />
                        <span className="ml-3 text-white">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-3">
                    Additional Details (Optional)
                  </label>
                  <textarea
                    value={formData.additionalDetails}
                    onChange={(e) => setFormData({ ...formData, additionalDetails: e.target.value })}
                    rows={5}
                    className="w-full bg-black/50 border border-red-600/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors resize-none"
                    placeholder="Tell us about any specific concerns, stains, or areas that need special attention..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || formData.services.length === 0}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-red-600/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <Loader className="animate-spin mr-2" />
                      Submitting...
                    </>
                  ) : (
                    'Request Quote'
                  )}
                </button>

                {formData.services.length === 0 && (
                  <p className="text-center text-gray-400 text-sm">
                    Please select at least one service to continue
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
