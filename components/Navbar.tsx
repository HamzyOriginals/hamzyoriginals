import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  // Helper to determine if a link is active
  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path === '/inventory' && location.pathname === '/inventory') return true;
    return false;
  };

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="/public/logo.jpeg" 
                alt="HamzyOriginals Logo" 
                className="h-10 w-10 md:h-12 md:w-12 object-contain invert mix-blend-multiply" 
              />
              <span className="text-xl md:text-2xl font-bold text-brand-blue tracking-tight">
                Hamzy<span className="text-brand-dark">Originals</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => {
               // Handle internal hash links vs route links
               const isHashLink = link.href.includes('#');
               if (isHashLink) {
                 return (
                   <a
                     key={link.label}
                     href={link.href}
                     className="text-gray-600 hover:text-brand-blue font-medium transition-colors duration-200"
                   >
                     {link.label}
                   </a>
                 )
               }
               return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`${isActive(link.href) ? 'text-brand-blue font-bold' : 'text-gray-600'} hover:text-brand-blue font-medium transition-colors duration-200`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href="tel:+2348001234567"
              className="inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-full text-white bg-brand-blue hover:bg-blue-800 transition-colors shadow-sm gap-2"
            >
              <Phone size={16} />
              Call Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-brand-blue focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {NAV_LINKS.map((link) => {
              const isHashLink = link.href.includes('#');
              if (isHashLink) {
                 return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-4 rounded-md text-base font-medium text-gray-700 hover:text-brand-blue hover:bg-gray-50 border-b border-gray-50 last:border-0"
                    >
                      {link.label}
                    </a>
                 );
              }
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 rounded-md text-base font-medium text-gray-700 hover:text-brand-blue hover:bg-gray-50 border-b border-gray-50 last:border-0"
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-4">
              <a
                href="tel:+2349150773338"
                className="w-full flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-blue hover:bg-blue-800"
              >
                <Phone size={18} className="mr-2" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;