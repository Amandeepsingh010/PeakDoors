import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';

/**
 * Reusable Breadcrumb Component for Peakdoors
 * Displays a clean, professional banner with breadcrumb navigation.
 *
 * @param {string} title - The main page heading
 * @param {string} subtitle - Optional short description or tagline
 * @param {Array<{label: string, path?: string}>} items - List of breadcrumb steps
 */
const Breadcrumb = ({ title, subtitle, items = [] }) => {
  return (
    <div className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-brand-950 text-white py-12 md:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-700/50 shadow-inner">
      {/* Subtle geometric pattern overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-300 font-medium">
            <li className="inline-flex items-center">
              <Link
                to="/"
                className="inline-flex items-center gap-1 hover:text-brand-400 transition-colors"
              >
                <Home className="w-4 h-4 text-brand-400" />
                <span>Home</span>
              </Link>
            </li>

            {items.map((item, index) => {
              const isLast = index === items.length - 1;
              return (
                <li key={index} className="inline-flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  {isLast || !item.path ? (
                    <span className="text-brand-400 font-semibold" aria-current="page">
                      {item.label}
                    </span>
                  ) : (
                    <Link
                      to={item.path}
                      className="hover:text-brand-400 transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Page Title & Subtitle */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white font-heading">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 text-base sm:text-lg text-slate-300 max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default Breadcrumb;
