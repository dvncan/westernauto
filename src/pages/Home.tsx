import { Link } from 'react-router-dom';
import { Sparkles, Shield, Clock, Award, ChevronRight, Star } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Sparkles,
      title: 'Premium Quality',
      description: 'Professional-grade products and techniques for showroom results',
    },
    {
      icon: Shield,
      title: 'Paint Protection',
      description: 'Advanced ceramic coatings and protective treatments',
    },
    {
      icon: Clock,
      title: 'Fast Service',
      description: 'Efficient detailing without compromising on quality',
    },
    {
      icon: Award,
      title: 'Expert Team',
      description: 'Certified detailing professionals with years of experience',
    },
  ];

  const testimonials = [
    {
      name: 'Michael Rodriguez',
      rating: 5,
      comment: 'Absolutely incredible work! My car looks better than the day I bought it. The attention to detail is unmatched.',
    },
    {
      name: 'Sarah Thompson',
      rating: 5,
      comment: 'Best detailing service in the area. The ceramic coating has kept my car looking pristine for months!',
    },
    {
      name: 'James Chen',
      rating: 5,
      comment: 'Professional, thorough, and worth every penny. I trust Western Auto with all my vehicles.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black"></div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Elite Auto Detailing
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600 mt-2">
                Perfection in Every Detail
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto">
              Transform your vehicle with premium detailing services that restore, protect, and enhance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/quote"
                className="group bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-red-600/50 flex items-center justify-center"
              >
                Get Custom Quote
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/20 border border-white/20 hover:border-white/40 transition-all duration-300"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-8 h-8 text-red-500 rotate-90" />
        </div>
      </section>

      <section className="py-24 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Why Choose Western Auto
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Experience the difference of professional-grade detailing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-red-600/20 hover:border-red-600/60 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="bg-gradient-to-br from-red-600 to-red-700 p-4 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" strokeWidth={2} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-400">
              Trusted by hundreds of satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-red-600/20 hover:border-red-600/40 transition-all duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-red-500 fill-red-500" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed italic">
                  "{testimonial.comment}"
                </p>
                <p className="text-white font-semibold">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-red-700/10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Vehicle?
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Get a personalized quote tailored to your vehicle's needs
            </p>
            <Link
              to="/quote"
              className="inline-flex items-center bg-gradient-to-r from-red-600 to-red-700 text-white px-10 py-5 rounded-lg text-xl font-semibold hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-red-600/50"
            >
              Request Your Free Quote
              <ChevronRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
