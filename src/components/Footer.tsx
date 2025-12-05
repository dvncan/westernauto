import { Link } from 'react-router-dom';
import { Car, Facebook, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-red-600/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-red-600 to-red-700 p-2 rounded-lg">
                <Car className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg">Western Auto</span>
                <span className="text-red-500 text-xs font-semibold">DETAILING</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium auto detailing services that bring your vehicle back to showroom condition.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-gray-400 hover:text-red-500 transition-colors text-sm">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-400 hover:text-red-500 transition-colors text-sm">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/quote" className="text-gray-400 hover:text-red-500 transition-colors text-sm">
                  Get a Quote
                </Link>
              </li>
              <li>
                <Link to="/loyalty" className="text-gray-400 hover:text-red-500 transition-colors text-sm">
                  Loyalty Program
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">(555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">info@westernautodetailing.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">123 Auto Lane, City, State 12345</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-3 mb-4">
              <a
                href="#"
                className="bg-white/5 p-3 rounded-lg hover:bg-red-600 transition-all duration-300 transform hover:scale-110"
              >
                <Facebook className="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href="#"
                className="bg-white/5 p-3 rounded-lg hover:bg-red-600 transition-all duration-300 transform hover:scale-110"
              >
                <Instagram className="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href="#"
                className="bg-white/5 p-3 rounded-lg hover:bg-red-600 transition-all duration-300 transform hover:scale-110"
              >
                <Twitter className="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
            </div>
            <p className="text-gray-400 text-xs">Stay updated with our latest offers and services.</p>
          </div>
        </div>

        <div className="border-t border-red-600/20 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Western Auto Detailing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
