import React from 'react';
import { Phone, MapPin, Mail, Instagram, Facebook, Twitter, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Get In Touch</h2>
            <p className="text-gray-600 mb-8">
              Have a laptop that needs fixing or looking for a specific model? 
              Fill out the form below and we'll call you immediately.
            </p>
            
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Thanks! We will contact you shortly.'); }}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all"
                  placeholder="Enter your name"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all"
                    placeholder="080..."
                    required
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700">Service Needed</label>
                  <select 
                    id="service" 
                    className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all"
                  >
                    <option>Repair Service</option>
                    <option>Buy Laptop</option>
                    <option>Accessories</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="issue" className="block text-sm font-medium text-gray-700">Message / Issue Details</label>
                <textarea 
                  id="issue" 
                  rows={4} 
                  className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all"
                  placeholder="Describe the problem with your device or what you're looking for..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full inline-flex justify-center items-center px-6 py-4 border border-transparent rounded-lg shadow-sm text-base font-bold text-white bg-brand-blue hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-all"
              >
                Send Message
                <Send size={18} className="ml-2" />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-8">
                 <span className="text-2xl font-bold text-brand-blue tracking-tight">
                  Hamzy<span className="text-brand-dark">Originals</span>
                </span>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <MapPin className="h-6 w-6 text-brand-blue" />
                  </div>
                  <div className="ml-4 text-base text-gray-600">
                    <p className="font-semibold text-gray-900">Visit Our Shop</p>
                    <p>No 26, Uchemec Street,</p>
                    <p>Ojo, Lagos State, Nigeria.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Phone className="h-6 w-6 text-brand-blue" />
                  </div>
                  <div className="ml-4 text-base text-gray-600">
                    <p className="font-semibold text-gray-900">Call Us</p>
                    <p>+234 915 077 3338</p>
                    <p>+234 706 703 4969</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Mail className="h-6 w-6 text-brand-blue" />
                  </div>
                  <div className="ml-4 text-base text-gray-600">
                    <p className="font-semibold text-gray-900">Email</p>
                    <p>hamzyoriginals@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h4 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">Follow Us</h4>
              <div className="flex space-x-6">
                <a href="https://facebook.com/hamzyoriginals" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-blue transition-colors">
                  <span className="sr-only">Facebook</span>
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="https://instagram.com/hamzyoriginals" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-blue transition-colors">
                  <span className="sr-only">Instagram</span>
                  <Instagram className="h-6 w-6" />
                </a>
                <a href="https://x.com/hamzyoriginals" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-blue transition-colors">
                  <span className="sr-only">Twitter</span>
                  <Twitter className="h-6 w-6" />
                </a>
              </div>
              <p className="mt-8 text-sm text-gray-400">
                &copy; {new Date().getFullYear()} HamzyOriginals. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;