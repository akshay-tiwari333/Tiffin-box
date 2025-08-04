import React from 'react';
import { Clock, Phone, MapPin, Mail, UtensilsCrossed } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-xl shadow-lg">
                <UtensilsCrossed className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                Tiffin Box
              </span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Delivering homestyle comfort food right to your hostel room. Fresh, authentic, and made with love.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-orange-400">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300 hover:text-orange-400 transition-colors duration-300">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300 hover:text-orange-400 transition-colors duration-300">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">orders@tiffinbox.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300 hover:text-orange-400 transition-colors duration-300">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">University Campus Area</span>
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-orange-400">Delivery Hours</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Clock className="h-4 w-4 flex-shrink-0" />
                <div className="text-sm">
                  <div>Lunch: 11:30 AM - 2:30 PM</div>
                  <div>Dinner: 6:30 PM - 9:30 PM</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-orange-400">Quick Links</h3>
            <div className="space-y-2">
              {['About Us', 'Menu', 'Order Now', 'Contact'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-gray-300 text-sm hover:text-orange-400 transition-colors duration-300 hover:translate-x-1 transform"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Tiffin Box by Akshay Tiwari. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-orange-400 text-sm transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-orange-400 text-sm transition-colors duration-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};