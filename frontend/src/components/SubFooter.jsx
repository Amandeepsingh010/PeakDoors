import React from 'react';
import { Link } from 'react-router-dom';

const SubFooter = () => {
  return (
    <div className="bg-slate-950 text-slate-400 text-xs py-5 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        {/* Left Side Required Exact Text */}
        <div>
          <span>2026 © Peakdoors | All Rights Reserved</span>
        </div>

        {/* Right Side Required Exact Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-slate-400">
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <span className="text-slate-600">|</span>
          <a href="#" className="hover:text-white transition-colors">
            Terms & Conditions
          </a>
          <span className="text-slate-600">|</span>
          <a href="#" className="hover:text-white transition-colors">
            Disclaimer
          </a>
          <span className="text-slate-600">|</span>
          <Link to="/owner/dashboard" className="hover:text-white transition-colors">
            Owner Portal
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SubFooter;
