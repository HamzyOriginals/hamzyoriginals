import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-blue font-semibold tracking-wide uppercase text-sm mb-2">What We Do</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Comprehensive Tech Solutions</h3>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
            From critical hardware fixes to supplying your next workstation, we cover it all.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              className="group p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-xl hover:bg-white transition-all duration-300"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:scale-110 transition-all duration-300">
                <service.icon className="h-7 w-7 text-brand-blue group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;