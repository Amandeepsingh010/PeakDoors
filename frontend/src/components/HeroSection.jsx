import React, { useState } from 'react';
import { ShieldCheck, PhoneCall, ArrowDown, Award, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthPromptModal from './AuthPromptModal';

const HeroSection = () => {
  const { isAuthenticated } = useAuth();
  const [authPromptOpen, setAuthPromptOpen] = useState(false);

  return (
    <div className="relative min-h-[640px] lg:min-h-[720px] flex items-center justify-center overflow-hidden bg-slate-950 text-white">
      {/* Background Video (Muted, Auto-looping, Full-width) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=80"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 filter brightness-75 scale-105 transition-transform duration-1000"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-handyman-working-in-a-garage-with-tools-42866-large.mp4"
          type="video/mp4"
        />
        Your browser does not support HTML5 video.
      </video>

      {/* Dark Gradient Overlay for optimal contrast and readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/60 to-slate-950/90 z-10" />

      {/* Content Container */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
        {/* Trust Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/20 border border-brand-400/40 text-brand-300 text-xs sm:text-sm font-semibold mb-6 backdrop-blur-md">
          <Award className="w-4 h-4 text-brand-400" />
          <span>Vernon, BC's Premier Overhead & Garage Door Specialists</span>
        </div>

        {/* Required Plain White Text Overlaid on Video */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight md:leading-tight max-w-4xl font-heading shadow-sm">
          Garage Door Repair and Installation for Residential & Commercial Needs
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-200 max-w-2xl font-normal leading-relaxed">
          From snapped springs and off-track doors to custom architectural installations, Peakdoors provides prompt same-day service and master craftsmanship.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <a
            href={isAuthenticated ? '#quote-form' : undefined}
            onClick={!isAuthenticated ? (event) => { event.preventDefault(); setAuthPromptOpen(true); } : undefined}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white bg-brand-600 hover:bg-brand-500 shadow-xl shadow-brand-600/30 transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Get Free Quote Now</span>
            <ArrowDown className="w-4 h-4" />
          </a>
          <a
            href="tel:+16048157754"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-slate-100 bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-all hover:-translate-y-0.5"
          >
            <PhoneCall className="w-4 h-4 text-emerald-400" />
            <span>24/7 Emergency Dispatch</span>
          </a>
        </div>

        {/* Quick Highlights */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300 border-t border-white/10 pt-6 w-full max-w-2xl">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-brand-400 shrink-0" />
            <span>Licensed & Insured</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Same-Day Availability</span>
          </div>
          <div className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2">
            <Award className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Commercial-Grade Parts</span>
          </div>
        </div>
      </div>
      <AuthPromptModal
        isOpen={authPromptOpen}
        onClose={() => setAuthPromptOpen(false)}
        action="Request a Quote"
        returnTo="/"
      />
    </div>
  );
};

export default HeroSection;
