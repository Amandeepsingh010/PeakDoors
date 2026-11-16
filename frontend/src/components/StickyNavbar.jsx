import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ShieldCheck, Wrench, Warehouse } from 'lucide-react';

const StickyNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [installationDropdownOpen, setInstallationDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const location = useLocation();

  // Close dropdowns whenever route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setInstallationDropdownOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  // Close dropdown on click outside
  const installRef = useRef(null);
  const servicesRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    const handleClickOutside = (event) => {
      if (installRef.current && !installRef.current.contains(event.target)) {
        setInstallationDropdownOpen(false);
      }
      if (servicesRef.current && !servicesRef.current.contains(event.target)) {
        setServicesDropdownOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 text-slate-800'
          : 'bg-white py-4 shadow-sm text-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo (Links to Home in same tab) */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-brand-700 to-brand-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <svg className="w-6 h-6 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M4 18h16M4 14h16M4 10h16M4 6l8-4 8 4v15H4V6z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-slate-900 font-heading">
                Peak<span className="text-brand-600">doors</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-400 -mt-1">
                Overhead Doors & Repair
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Same tab) */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-3 text-sm font-semibold text-slate-700">
            {/* Standard Link: Home */}
            <Link
              to="/"
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive('/') ? 'text-brand-600 bg-brand-50' : 'hover:text-brand-600 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            {/* Dropdown 1: Garage Door Installation */}
            <div className="relative" ref={installRef}>
              <button
                onClick={() => {
                  setInstallationDropdownOpen(!installationDropdownOpen);
                  setServicesDropdownOpen(false);
                }}
                onMouseEnter={() => setInstallationDropdownOpen(true)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md transition-colors group ${
                  location.pathname.startsWith('/installation')
                    ? 'text-brand-600 bg-brand-50 font-bold'
                    : 'hover:text-brand-600 hover:bg-slate-50'
                }`}
                aria-expanded={installationDropdownOpen}
              >
                <span>Garage Door Installation</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    installationDropdownOpen ? 'rotate-180 text-brand-600' : 'text-slate-400'
                  }`}
                />
              </button>

              {installationDropdownOpen && (
                <div
                  onMouseLeave={() => setInstallationDropdownOpen(false)}
                  className="absolute left-0 mt-2 w-96 rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150 grid grid-cols-2 gap-4 border border-slate-100"
                >
                  {/* Residential Category */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-brand-700 border-b border-brand-100 pb-1.5">
                      <Warehouse className="w-3.5 h-3.5" />
                      <span>Residential</span>
                    </div>
                    <ul className="space-y-1 text-xs text-slate-600 font-medium">
                      <li>
                        <Link
                          to="/installation/traditional"
                          className="block p-1.5 rounded hover:bg-brand-50 hover:text-brand-700 transition"
                        >
                          Traditional
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/installation/carriage-house"
                          className="block p-1.5 rounded hover:bg-brand-50 hover:text-brand-700 transition"
                        >
                          Carriage House
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/installation/modern"
                          className="block p-1.5 rounded hover:bg-brand-50 hover:text-brand-700 transition"
                        >
                          Modern & Contemporary
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/installation/glass-doors"
                          className="block p-1.5 rounded bg-brand-50/60 font-semibold text-brand-700 hover:bg-brand-100 transition"
                        >
                          ✨ Full View Glass
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Commercial Category */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-amber-600 border-b border-amber-100 pb-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Commercial</span>
                    </div>
                    <ul className="space-y-1 text-xs text-slate-600 font-medium">
                      <li>
                        <Link
                          to="/installation/sectional-overhead"
                          className="block p-1.5 rounded hover:bg-amber-50 hover:text-amber-800 transition"
                        >
                          Sectional Overhead
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/installation/rolling-steel"
                          className="block p-1.5 rounded hover:bg-amber-50 hover:text-amber-800 transition"
                        >
                          Rolling Steel
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/installation/fire-rated"
                          className="block p-1.5 rounded hover:bg-amber-50 hover:text-amber-800 transition"
                        >
                          Fire-Rated
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Dropdown 2: Services and Repair */}
            <div className="relative" ref={servicesRef}>
              <button
                onClick={() => {
                  setServicesDropdownOpen(!servicesDropdownOpen);
                  setInstallationDropdownOpen(false);
                }}
                onMouseEnter={() => setServicesDropdownOpen(true)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md transition-colors ${
                  location.pathname.startsWith('/services')
                    ? 'text-brand-600 bg-brand-50 font-bold'
                    : 'hover:text-brand-600 hover:bg-slate-50'
                }`}
                aria-expanded={servicesDropdownOpen}
              >
                <span>Services and Repair</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesDropdownOpen ? 'rotate-180 text-brand-600' : 'text-slate-400'
                  }`}
                />
              </button>

              {servicesDropdownOpen && (
                <div
                  onMouseLeave={() => setServicesDropdownOpen(false)}
                  className="absolute left-0 mt-2 w-64 rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150 border border-slate-100"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-brand-700 border-b border-brand-100 pb-2 mb-2">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Specialized Repairs</span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 font-medium">
                    <li>
                      <Link
                        to="/services/garage-door-repair"
                        className="block p-2 rounded-lg hover:bg-brand-50 hover:text-brand-700 transition"
                      >
                        Garage Door Repair
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/services/cable-replacement"
                        className="block p-2 rounded-lg hover:bg-brand-50 hover:text-brand-700 transition"
                      >
                        Cable Replacement
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/services/spring-replacement"
                        className="block p-2 rounded-lg hover:bg-brand-50 hover:text-brand-700 transition"
                      >
                        Spring Replacement
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/services/panel-replacement"
                        className="block p-2 rounded-lg hover:bg-brand-50 hover:text-brand-700 transition"
                      >
                        Panel Replacement
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/services/emergency-repair"
                        className="block p-2 rounded-lg bg-red-50 text-red-700 font-semibold hover:bg-red-100 transition flex items-center justify-between"
                      >
                        <span>Emergency Repair</span>
                        <span className="text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded font-bold">24/7</span>
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Standard Link: About Us */}
            <Link
              to="/about-us"
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive('/about-us') ? 'text-brand-600 bg-brand-50' : 'hover:text-brand-600 hover:bg-slate-50'
              }`}
            >
              About Us
            </Link>

            {/* Standard Link: Suppliers */}
            <Link
              to="/suppliers"
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive('/suppliers') ? 'text-brand-600 bg-brand-50' : 'hover:text-brand-600 hover:bg-slate-50'
              }`}
            >
              Suppliers
            </Link>

            {/* Standard Link: Contact Us */}
            <Link
              to="/contact-us"
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive('/contact-us') ? 'text-brand-600 bg-brand-50' : 'hover:text-brand-600 hover:bg-slate-50'
              }`}
            >
              Contact Us
            </Link>
          </div>

          {/* Quick CTA Button on desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-600/30 transition-all hover:shadow-lg active:scale-95"
            >
              Get Free Estimate
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-2xl max-h-[85vh] overflow-y-auto">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-slate-800 hover:bg-slate-100"
          >
            Home
          </Link>

          {/* Mobile Dropdown 1: Garage Door Installation */}
          <div className="border border-slate-100 rounded-lg p-2 bg-slate-50">
            <div className="font-bold text-brand-700 text-sm mb-1 px-1">
              Garage Door Installation
            </div>
            <div className="pl-2 space-y-2 text-sm text-slate-600">
              <div className="text-xs font-bold uppercase text-slate-400">Residential</div>
              <div className="grid grid-cols-2 gap-1 text-xs pl-2">
                <Link to="/installation/traditional" onClick={() => setMobileMenuOpen(false)} className="py-1">Traditional</Link>
                <Link to="/installation/carriage-house" onClick={() => setMobileMenuOpen(false)} className="py-1">Carriage House</Link>
                <Link to="/installation/modern" onClick={() => setMobileMenuOpen(false)} className="py-1">Modern</Link>
                <Link to="/installation/glass-doors" onClick={() => setMobileMenuOpen(false)} className="py-1 font-semibold text-brand-700">Glass Doors</Link>
              </div>
              <div className="text-xs font-bold uppercase text-slate-400 pt-1">Commercial</div>
              <div className="grid grid-cols-2 gap-1 text-xs pl-2">
                <Link to="/installation/sectional-overhead" onClick={() => setMobileMenuOpen(false)} className="py-1">Sectional Overhead</Link>
                <Link to="/installation/rolling-steel" onClick={() => setMobileMenuOpen(false)} className="py-1">Rolling Steel</Link>
                <Link to="/installation/fire-rated" onClick={() => setMobileMenuOpen(false)} className="py-1">Fire-Rated</Link>
              </div>
            </div>
          </div>

          {/* Mobile Dropdown 2: Services and Repair */}
          <div className="border border-slate-100 rounded-lg p-2 bg-slate-50">
            <div className="font-bold text-brand-700 text-sm mb-1 px-1">
              Services and Repair
            </div>
            <div className="space-y-1 text-xs pl-2 text-slate-700">
              <Link to="/services/garage-door-repair" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-brand-600">Garage Door Repair</Link>
              <Link to="/services/cable-replacement" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-brand-600">Cable Replacement</Link>
              <Link to="/services/spring-replacement" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-brand-600">Spring Replacement</Link>
              <Link to="/services/panel-replacement" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-brand-600">Panel Replacement</Link>
              <Link to="/services/emergency-repair" onClick={() => setMobileMenuOpen(false)} className="block py-1 font-bold text-red-600">Emergency Repair (24/7)</Link>
            </div>
          </div>

          <Link
            to="/about-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-slate-800 hover:bg-slate-100"
          >
            About Us
          </Link>
          <Link
            to="/suppliers"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-slate-800 hover:bg-slate-100"
          >
            Suppliers
          </Link>
          <Link
            to="/contact-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-slate-800 hover:bg-slate-100"
          >
            Contact Us
          </Link>

          <div className="pt-2">
            <Link
              to="/contact-us"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-4 py-3 rounded-lg font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-md"
            >
              Request Free Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default StickyNavbar;
