import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, Cpu, Layers, Zap, CheckCircle } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { HOME_SERVICES } from '../constants';
import * as Icons from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gray-900">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/zyronhero/1920/1080" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/50 to-gray-50 dark:to-tech-darker"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <Reveal width="100%">
            <h1 className="text-4xl md:text-7xl font-heading font-extrabold text-white mb-6 leading-tight">
              Powering the Future with <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-tech-accent">
                Silicon Excellence
              </span>
            </h1>
          </Reveal>
          
          <Reveal width="100%" delay={0.4}>
            <p className="text-lg md:text-2xl text-gray-300 mb-10 font-light max-w-2xl mx-auto">
              Zyron Semiconductors delivers high-performance FPGA and ASIC design solutions for next-generation electronics.
            </p>
          </Reveal>

          <Reveal width="100%" delay={0.6}>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <NavLink 
                to="/services/design" 
                className="px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-primary-500/50 flex items-center justify-center gap-2"
              >
                Explore Services <ArrowRight className="w-5 h-5" />
              </NavLink>
              <NavLink 
                to="/contact" 
                className="px-8 py-4 bg-transparent border-2 border-gray-500 hover:border-white text-gray-300 hover:text-white rounded-full font-semibold transition-all hover:bg-white/10"
              >
                Contact Us
              </NavLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white dark:bg-tech-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div className="relative">
                <div className="absolute -inset-4 bg-primary-200 dark:bg-primary-900/30 rounded-2xl transform -rotate-3 blur-sm"></div>
                <img 
                  src="https://picsum.photos/seed/chipclose/600/600" 
                  alt="Chip Close up" 
                  className="relative rounded-2xl shadow-2xl"
                />
              </div>
            </Reveal>
            
            <Reveal delay={0.3}>
              <div>
                <h4 className="text-primary-600 dark:text-primary-400 font-bold tracking-widest uppercase text-sm mb-3">Who We Are</h4>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 dark:text-white mb-6">
                  Redefining Semiconductor Innovation
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
                  At Zyron, we don't just design chips; we architect the nervous system of modern technology. From automotive safety systems to data center acceleration, our semiconductor solutions are at the heart of what's next.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    'Advanced FPGA Prototyping',
                    'Comprehensive Verification IP',
                    'Low Power ASIC Design',
                    'End-to-End Implementation'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center text-gray-700 dark:text-gray-300">
                      <div className="mr-3 p-1 bg-primary-100 dark:bg-primary-900/50 rounded-full">
                         <CheckCircle className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <NavLink to="/about/zyron" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                  Read more about our vision &rarr;
                </NavLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-4">Core Services</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Tailored solutions for every stage of silicon development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOME_SERVICES.map((service, idx) => {
              const Icon = (Icons as any)[service.iconName] || Cpu;
              return (
                <Reveal key={service.id} delay={idx * 0.1}>
                  <div className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col">
                    <div className="h-40 overflow-hidden relative">
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-primary-900/20 group-hover:bg-primary-900/10 transition-colors"></div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="w-12 h-12 bg-primary-50 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-500 transition-colors">
                        <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400 group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{service.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                        {service.description}
                      </p>
                      <NavLink to="/services/design" className="text-primary-600 dark:text-primary-400 text-sm font-semibold flex items-center hover:translate-x-1 transition-transform">
                        Learn More <ArrowRight className="w-4 h-4 ml-1" />
                      </NavLink>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-primary-600 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
        </div>
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
            Ready to Accelerate Your Design?
          </h2>
          <p className="text-primary-100 text-xl mb-10">
            Let's discuss how Zyron can assist in your next tape-out or FPGA project.
          </p>
          <NavLink 
            to="/contact"
            className="inline-block px-10 py-4 bg-white text-primary-700 font-bold rounded-full shadow-lg hover:shadow-xl hover:bg-gray-100 transition-all transform hover:-translate-y-1"
          >
            Get a Quote
          </NavLink>
        </div>
      </section>
    </div>
  );
};

export default Home;