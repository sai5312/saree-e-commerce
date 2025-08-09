import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Mail, 
  Phone, 
  MapPin,
  CreditCard,
  Shield,
  Truck,
  RotateCcw
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Features Section */}
      <div className="bg-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            <div className="text-center">
              <div className="gradient-bg w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Truck size={24} className="text-white" />
              </div>
              <h3 className="font-semibold mb-2 text-white">Free Shipping</h3>
              <p className="text-sm text-gray-400">On orders above ₹2,999</p>
            </div>
            
            <div className="text-center">
              <div className="gradient-bg w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <RotateCcw size={24} className="text-white" />
              </div>
              <h3 className="font-semibold mb-2 text-white">Easy Returns</h3>
              <p className="text-sm text-gray-400">15-day return policy</p>
            </div>
            
            <div className="text-center">
              <div className="gradient-bg w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Shield size={24} className="text-white" />
              </div>
              <h3 className="font-semibold mb-2 text-white">Secure Payment</h3>
              <p className="text-sm text-gray-400">100% secure transactions</p>
            </div>
            
            <div className="text-center">
              <div className="gradient-bg w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <CreditCard size={24} className="text-white" />
              </div>
              <h3 className="font-semibold mb-2 text-white">EMI Available</h3>
              <p className="text-sm text-gray-400">No cost EMI options</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h2 className="text-2xl font-display font-bold gradient-text">
              SareeStore
            </h2>
            <p className="text-gray-400 text-sm">
              Your destination for authentic, beautiful sarees. We bring you the finest collection 
              of traditional and contemporary sarees from across India.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-r hover:from-maroon-600 hover:to-gold-600 transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-r hover:from-maroon-600 hover:to-gold-600 transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-r hover:from-maroon-600 hover:to-gold-600 transition-all duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white transition-colors text-sm">
                  All Sarees
                </Link>
              </li>
              <li>
                <Link to="/products?occasion=Wedding" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Wedding Collection
                </Link>
              </li>
              <li>
                <Link to="/products?fabric=Silk" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Silk Sarees
                </Link>
              </li>
              <li>
                <Link to="/products?fabric=Cotton" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Cotton Sarees
                </Link>
              </li>
              <li>
                <Link to="/products?occasion=Party" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Party Wear
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Return Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Track Order
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Get in Touch</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-maroon-600 to-gold-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={14} className="text-white" />
                </div>
                <div className="text-gray-400 text-sm">
                  <p>123 Fashion Street</p>
                  <p>Mumbai, Maharashtra 400001</p>
                  <p>India</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-maroon-600 to-gold-600 flex items-center justify-center flex-shrink-0">
                  <Phone size={14} className="text-white" />
                </div>
                <span className="text-gray-400 text-sm">+91 9876543210</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-maroon-600 to-gold-600 flex items-center justify-center flex-shrink-0">
                  <Mail size={14} className="text-white" />
                </div>
                <span className="text-gray-400 text-sm">hello@sareestore.com</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="font-semibold mb-2">Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-l-lg text-sm focus:outline-none focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500"
                />
                <button className="px-6 py-3 gradient-bg hover:opacity-90 text-white rounded-r-lg text-sm font-medium transition-all duration-200 shadow-md">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm">
              © {currentYear} SareeStore. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <Link to="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </Link>
              <Link to="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Cookies Policy
              </Link>
            </div>
          </div>
          
          {/* Payment Methods */}
          <div className="mt-6 pt-6 border-t border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <span className="text-gray-400 text-sm mb-4 md:mb-0">We accept:</span>
              <div className="flex items-center space-x-4">
                <div className="bg-white rounded px-2 py-1">
                  <span className="text-blue-600 font-bold text-xs">VISA</span>
                </div>
                <div className="bg-white rounded px-2 py-1">
                  <span className="text-red-600 font-bold text-xs">Master</span>
                </div>
                <div className="bg-white rounded px-2 py-1">
                  <span className="text-blue-800 font-bold text-xs">PayPal</span>
                </div>
                <div className="bg-white rounded px-2 py-1">
                  <span className="text-green-600 font-bold text-xs">UPI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
