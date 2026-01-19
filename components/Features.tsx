import React from 'react';
import { CheckCircle2, Clock, ShieldCheck, Award } from 'lucide-react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-brand-dark text-white relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-brand-blue/20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-purple-900/20 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          <div className="mb-12 lg:mb-0">
            <h2 className="text-blue-400 font-semibold tracking-wide uppercase text-sm mb-2">Why Choose HamzyOriginals</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              We Don't Just Fix Computers, <br/> We Restore Peace of Mind.
            </h3>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              In Lagos, finding a reliable tech partner is hard. We bridge that gap with transparency, speed, and expertise. No hidden faults, no swapped parts.
            </p>

            <div className="space-y-6">
              {FEATURES.map((feature) => (
                <div key={feature.id} className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400">
                        {feature.id === 'turnaround' && <Clock size={20} />}
                        {feature.id === 'technicians' && <ShieldCheck size={20} />}
                        {feature.id === 'quality' && <Award size={20} />}
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-white">{feature.title}</h4>
                    <p className="mt-1 text-gray-400">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-brand-blue rounded-2xl rotate-3 opacity-20 transform translate-x-2 translate-y-2"></div>
            <div className="relative rounded-2xl overflow-hidden border border-gray-700 shadow-2xl">
               <img 
                 src="https://images.unsplash.com/photo-1588508065123-287b28e013da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                 alt="Technician repairing laptop" 
                 className="w-full h-auto object-cover"
               />
               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                 <div className="flex items-center gap-2 text-white font-medium">
                   <CheckCircle2 className="text-green-400" size={20}/>
                   <span>Certified Repair Center</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;