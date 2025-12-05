import { useState } from 'react';
import { X } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryItems = [
    {
      before: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=800',
      service: 'Full Detail Package',
      description: 'Complete transformation with paint correction and ceramic coating',
    },
    {
      before: 'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/3752169/pexels-photo-3752169.jpeg?auto=compress&cs=tinysrgb&w=800',
      service: 'Interior Detailing',
      description: 'Deep cleaning and leather conditioning for pristine interior',
    },
    {
      before: 'https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800',
      service: 'Ceramic Coating',
      description: 'Long-lasting protection with mirror-like finish',
    },
    {
      before: 'https://images.pexels.com/photos/1077785/pexels-photo-1077785.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
      service: 'Paint Correction',
      description: 'Removed swirls and scratches to restore original paint depth',
    },
    {
      before: 'https://images.pexels.com/photos/3964704/pexels-photo-3964704.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
      service: 'Exterior Detail',
      description: 'Professional wash, clay bar, and premium wax application',
    },
    {
      before: 'https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=800',
      service: 'Headlight Restoration',
      description: 'Crystal clear headlights with UV protection',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-20">
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
              Our Work
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              See the incredible transformations we've achieved for our clients. Every detail matters.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {galleryItems.map((item, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-red-600/20 overflow-hidden hover:border-red-600/60 transition-all duration-300 hover:transform hover:scale-[1.02] cursor-pointer"
                onClick={() => setSelectedImage(index)}
              >
                <div className="grid grid-cols-2 gap-0">
                  <div className="relative overflow-hidden">
                    <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full z-10">
                      <span className="text-white text-sm font-semibold">Before</span>
                    </div>
                    <img
                      src={item.before}
                      alt={`${item.service} - Before`}
                      className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="relative overflow-hidden">
                    <div className="absolute top-4 right-4 bg-red-600 px-3 py-1 rounded-full z-10">
                      <span className="text-white text-sm font-semibold">After</span>
                    </div>
                    <img
                      src={item.after}
                      alt={`${item.service} - After`}
                      className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{item.service}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 bg-red-600 p-3 rounded-full hover:bg-red-700 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <div className="max-w-6xl w-full">
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-red-600/40 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative">
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-full z-10">
                    <span className="text-white font-semibold">Before</span>
                  </div>
                  <img
                    src={galleryItems[selectedImage].before}
                    alt="Before"
                    className="w-full h-96 md:h-[600px] object-cover"
                  />
                </div>
                <div className="relative">
                  <div className="absolute top-4 right-4 bg-red-600 px-4 py-2 rounded-full z-10">
                    <span className="text-white font-semibold">After</span>
                  </div>
                  <img
                    src={galleryItems[selectedImage].after}
                    alt="After"
                    className="w-full h-96 md:h-[600px] object-cover"
                  />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-white mb-3">
                  {galleryItems[selectedImage].service}
                </h3>
                <p className="text-xl text-gray-300">{galleryItems[selectedImage].description}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="py-24 bg-gradient-to-r from-red-600/10 to-red-700/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Ready for Your Transformation?
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Let us bring your vehicle back to showroom condition
            </p>
            <a
              href="/quote"
              className="inline-block bg-gradient-to-r from-red-600 to-red-700 text-white px-10 py-5 rounded-lg text-xl font-semibold hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-red-600/50"
            >
              Get Your Quote Today
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
