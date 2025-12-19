import React from 'react';
import { NavLink } from 'react-router-dom';
import { Cpu, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-primary-600 p-1.5 rounded-lg">
                <Cpu className="text-white h-5 w-5" />
              </div>
              <span className="font-heading font-bold text-xl text-white">ZYRON</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Zyron Semiconductors Private Limited is a leading provider of semiconductor design services, bridging the gap between concept and silicon reality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><NavLink to="/" className="hover:text-primary-400 transition-colors">Home</NavLink></li>
              <li><NavLink to="/about/zyron" className="hover:text-primary-400 transition-colors">About Us</NavLink></li>
              <li><NavLink to="/services/design" className="hover:text-primary-400 transition-colors">Services</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-primary-400 transition-colors">Contact</NavLink></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><NavLink to="/services/design" className="hover:text-primary-400 transition-colors">ASIC Design</NavLink></li>
              <li><NavLink to="/services/fpga" className="hover:text-primary-400 transition-colors">FPGA Emulation</NavLink></li>
              <li><NavLink to="/services/training" className="hover:text-primary-400 transition-colors">Training</NavLink></li>
              <li><NavLink to="/services/strategy" className="hover:text-primary-400 transition-colors">Consulting</NavLink></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-500 mt-0.5" />
                <span>Level 14, Concorde Towers, UB City, Bangalore, India - 560001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-500" />
                <span>+91 80 1234 5678</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-500" />
                <span>info@zyronsemi.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-gray-500 text-center md:text-left">
            &copy; {new Date().getFullYear()} Zyron Semiconductors Pvt Ltd. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;