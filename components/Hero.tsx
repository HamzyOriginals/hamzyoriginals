import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-24 pb-16 lg:pt-32 lg:pb-32 overflow-hidden flex items-center min-h-[600px] lg:min-h-[800px]">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-brand-dark">
         <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1597872250977-811f2a42050a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center mix-blend-overlay"></div>
         <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/90 to-brand-dark/95"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="flex flex-col justify-center max-w-2xl">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-400/30 bg-blue-500/10 text-blue-200 text-sm font-medium mb-6 w-fit">
              <span className="flex h-2 w-2 rounded-full bg-blue-400 mr-2 animate-pulse"></span>
              Now open for instant repairs in Lagos
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
              Expert Laptop <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
                Repair & Sales
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
              Your trusted partner for hardware fixes, upgrades, and premium UK-used laptops. 
              We bring your devices back to life with speed and precision.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact"
                className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-bold rounded-lg text-brand-blue bg-white hover:bg-gray-100 transition-all transform hover:-translate-y-1 shadow-lg"
              >
                Book a Repair
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a 
                href="#shop"
                className="inline-flex justify-center items-center px-8 py-4 border border-gray-500 text-base font-bold rounded-lg text-white hover:bg-white/10 transition-all"
              >
                View Products
                <ChevronRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Logo Section - Placed beside text */}
          <div className="flex justify-center lg:justify-end mt-8 lg:mt-0">
             <img 
               src="/public/logo.jpeg" 
               alt="HamzyOriginals" 
               className="w-3/4 md:w-2/3 lg:w-full max-w-md h-auto object-contain mix-blend-screen opacity-90 hover:opacity-100 transition-opacity duration-300 drop-shadow-2xl"
             />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;