import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

const MainFooter = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Col 1: About Us */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center text-white shadow-md">
                <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M4 18h16M4 14h16M4 10h16M4 6l8-4 8 4v15H4V6z" />
                </svg>
              </div>
              <span className="text-2xl font-black text-white font-heading tracking-tight">
                Peak<span className="text-brand-400">doors</span>
              </span>
            </Link>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-400">About Us</h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Peakdoors delivers reliable, high-quality residential and commercial garage door solutions, including expert repairs, seamless installations, and exceptional customer service, all tailored to meet your specific needs.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-heading border-b border-slate-800 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-brand-400 transition-colors flex items-center gap-1 group">
                  <span className="text-slate-500 group-hover:text-brand-400">›</span> Home
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="hover:text-brand-400 transition-colors flex items-center gap-1 group">
                  <span className="text-slate-500 group-hover:text-brand-400">›</span> About Us
                </Link>
              </li>
              <li>
                <Link to="/installation/glass-doors" className="hover:text-brand-400 transition-colors flex items-center gap-1 group">
                  <span className="text-slate-500 group-hover:text-brand-400">›</span> Glass Door Installation
                </Link>
              </li>
              <li>
                <Link to="/suppliers" className="hover:text-brand-400 transition-colors flex items-center gap-1 group">
                  <span className="text-slate-500 group-hover:text-brand-400">›</span> Suppliers
                </Link>
              </li>
              <li>
                <Link to="/services/emergency-repair" className="hover:text-brand-400 transition-colors flex items-center gap-1 group">
                  <span className="text-slate-500 group-hover:text-brand-400">›</span> 24/7 Emergency Repair
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="hover:text-brand-400 transition-colors flex items-center gap-1 group">
                  <span className="text-slate-500 group-hover:text-brand-400">›</span> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Our Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-heading border-b border-slate-800 pb-2">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services/garage-door-repair" className="hover:text-brand-400 transition-colors flex items-center gap-1 group">
                  <span className="text-slate-500 group-hover:text-brand-400">›</span> Garage Door Repair
                </Link>
              </li>
              <li>
                <Link to="/services/cable-replacement" className="hover:text-brand-400 transition-colors flex items-center gap-1 group">
                  <span className="text-slate-500 group-hover:text-brand-400">›</span> Cable Replacement
                </Link>
              </li>
              <li>
                <Link to="/services/spring-replacement" className="hover:text-brand-400 transition-colors flex items-center gap-1 group">
                  <span className="text-slate-500 group-hover:text-brand-400">›</span> Spring Replacement
                </Link>
              </li>
              <li>
                <Link to="/services/panel-replacement" className="hover:text-brand-400 transition-colors flex items-center gap-1 group">
                  <span className="text-slate-500 group-hover:text-brand-400">›</span> Panel Replacement
                </Link>
              </li>
              <li>
                <Link to="/services/emergency-repair" className="hover:text-brand-400 transition-colors flex items-center gap-1 group">
                  <span className="text-slate-500 group-hover:text-brand-400">›</span> Emergency Repair (24/7)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-heading border-b border-slate-800 pb-2">
              Contact Us
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Serving Lumby, Armstrong, Enderby, Kelowna, Salmon Arm, Peachland, Summerland, and other nearby cities with 24/7 emergency dispatch.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-slate-300">
                <MapPin className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">
                  Vernon, BC, Canada
                </span>
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <a href="tel:+16048157754" className="hover:text-brand-400 transition-colors text-xs font-semibold">
                  +1 (604) 815-7754
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <a href="mailto:Peakdoors604@gmail.com" className="hover:text-brand-400 transition-colors text-xs font-semibold">
                  Peakdoors604@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MainFooter;
