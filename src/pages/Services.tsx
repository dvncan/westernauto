import { Link } from 'react-router-dom';
import { Sparkles, Droplet, Shield, Paintbrush, Wind, Zap, ChevronRight, Check } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Droplet,
      title: 'Exterior Wash & Wax',
      description: 'Premium hand wash with high-quality wax protection',
      price: 'From $79',
      features: [
        'Hand wash with pH-neutral soap',
        'Clay bar treatment',
        'Premium carnauba wax',
        'Tire shine and wheel cleaning',
        'Window cleaning inside & out',
      ],
      popular: false,
    },
    {
      icon: Sparkles,
      title: 'Full Interior Detail',
      description: 'Deep cleaning and restoration of your vehicle interior',
      price: 'From $149',
      features: [
        'Vacuum and steam cleaning',
        'Leather conditioning',
        'Dashboard and console treatment',
        'Door jamb cleaning',
        'Odor elimination',
      ],
      popular: false,
    },
    {
      icon: Shield,
      title: 'Complete Detail Package',
      description: 'Our most comprehensive detailing service',
      price: 'From $299',
      features: [
        'Everything in Exterior & Interior',
        'Paint correction (light)',
        'Engine bay cleaning',
        'Headlight restoration',
        'Trim restoration',
        'Premium sealant protection',
      ],
      popular: true,
    },
    {
      icon: Paintbrush,
      title: 'Paint Correction',
      description: 'Remove swirls, scratches, and restore paint clarity',
      price: 'From $399',
      features: [
        'Multi-stage polishing',
        'Swirl mark removal',
        'Scratch removal',
        'Paint depth measurement',
        'Professional paint enhancement',
      ],
      popular: false,
    },
    {
      icon: Shield,
      title: 'Ceramic Coating',
      description: 'Long-lasting protection with hydrophobic properties',
      price: 'From $799',
      features: [
        'Paint decontamination',
        '9H ceramic coating application',
        '3-5 year protection',
        'Enhanced gloss and shine',
        'Easier maintenance',
        'UV protection',
      ],
      popular: true,
    },
    {
      icon: Wind,
      title: 'Headlight Restoration',
      description: 'Restore clarity and improve night visibility',
      price: 'From $89',
      features: [
        'Remove oxidation and yellowing',
        'Multi-step polishing',
        'UV protective coating',
        'Improved visibility',
        'Like-new appearance',
      ],
      popular: false,
    },
  ];

  const addOns = [
    { name: 'Pet Hair Removal', price: '$50' },
    { name: 'Engine Bay Detail', price: '$75' },
    { name: 'Odor Elimination Treatment', price: '$60' },
    { name: 'Scratch Removal (Minor)', price: '$120' },
    { name: 'Convertible Top Treatment', price: '$90' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-20">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Professional detailing services designed to restore, protect, and enhance your vehicle's appearance
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`relative bg-gradient-to-br from-gray-900 to-black rounded-2xl border ${
                  service.popular
                    ? 'border-red-600 shadow-2xl shadow-red-600/20'
                    : 'border-red-600/20'
                } p-8 hover:border-red-600/60 transition-all duration-300 hover:transform hover:scale-105`}
              >
                {service.popular && (
                  <div className="absolute -top-4 right-8 bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="bg-gradient-to-br from-red-600 to-red-700 p-4 rounded-xl inline-block mb-6">
                  <service.icon className="w-8 h-8 text-white" strokeWidth={2} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-4">{service.description}</p>
                <div className="text-3xl font-bold text-red-500 mb-6">{service.price}</div>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="w-5 h-5 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/quote"
                  className="block w-full bg-gradient-to-r from-red-600 to-red-700 text-white text-center px-6 py-3 rounded-lg font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-300"
                >
                  Book This Service
                </Link>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-red-600/20 p-8 sm:p-12">
              <h2 className="text-3xl font-bold text-white mb-8 text-center">Add-On Services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {addOns.map((addon, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center bg-black/40 p-5 rounded-lg border border-red-600/10 hover:border-red-600/40 transition-all duration-300"
                  >
                    <span className="text-gray-300 font-medium">{addon.name}</span>
                    <span className="text-red-500 font-bold text-lg">{addon.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-red-600/10 to-red-700/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Zap className="w-16 h-16 text-red-500 mx-auto mb-6" />
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Not Sure Which Service to Choose?
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Get a custom quote tailored to your vehicle's specific needs
            </p>
            <Link
              to="/quote"
              className="inline-flex items-center bg-gradient-to-r from-red-600 to-red-700 text-white px-10 py-5 rounded-lg text-xl font-semibold hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-red-600/50"
            >
              Get Custom Quote
              <ChevronRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
