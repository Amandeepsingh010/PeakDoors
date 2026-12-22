import React, { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2, ShieldCheck, Award, Users, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthPromptModal from './AuthPromptModal';

const AboutUs = () => {
  const { isAuthenticated } = useAuth();
  const [isExpanded, setIsExpanded] = useState(false);
  const [authPromptOpen, setAuthPromptOpen] = useState(false);

  return (
    <section id="about-us" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 50/50 Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image & Experience Badge */}
          <div className="relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Image */}
              <div className="relative z-10 overflow-hidden rounded-2xl shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80"
                  alt="Peakdoors expert garage door technicians"
                  className="w-full h-[400px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="text-xs uppercase tracking-wider font-semibold text-brand-300">
                    Trusted Since Day One
                  </p>
                  <p className="text-lg font-bold font-heading">
                    Engineered Precision & Reliable Craftsmanship
                  </p>
                </div>
              </div>

              {/* Decorative Secondary Floating Card */}
              <div className="absolute -bottom-6 -right-6 z-20 hidden sm:flex items-center gap-3 bg-white p-4 rounded-xl shadow-xl border border-slate-100 max-w-xs">
                <div className="w-12 h-12 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">100% Certified</h4>
                  <p className="text-xs text-slate-500">Fully licensed, bonded & insured garage door experts.</p>
                </div>
              </div>

              {/* Decorative Accent Background Glow */}
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-brand-400/20 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Content & Expandable "Read More" */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-100/70 text-brand-800 text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4 text-brand-600" />
              <span>About Peakdoors</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-heading leading-tight">
              Elevating Security & Style with British Columbia's Trusted Garage Door Experts
            </h2>

            {/* Short Description */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              At <strong className="text-slate-900">Peakdoors</strong>, we provide industry-leading residential and commercial garage door solutions built to withstand the toughest weather conditions while enhancing the curb appeal and security of your property.
            </p>

            {/* Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Heavy-Duty Commercial Hardware</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Emergency 24/7 Response Units</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Custom Architectural Designs</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Comprehensive Warranty Protection</span>
              </div>
            </div>

            {/* Expandable Section */}
            {isExpanded && (
              <div className="pt-4 border-t border-slate-200/80 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed animate-in fade-in slide-in-from-top-3 duration-300">
                <p>
                  From Vernon, BC, our fleet serves Lumby, Armstrong, Enderby, Kelowna, Salmon Arm, Peachland, Summerland, and other nearby cities. Whether you require immediate spring tension balancing, broken cable replacement, or full architectural consultation for modern carriage and full-view glass doors, our certified specialists execute each project with meticulous attention to detail.
                </p>
                <p>
                  We partner directly with world-class manufacturers to source cycle-tested torsion springs, heavy-gauge tracks, whisper-quiet belt drive openers, and smart security integrations. Our commitment is simple: prompt response times, total price transparency with zero hidden fees, and enduring reliability you can count on year after year.
                </p>
              </div>
            )}

            {/* Read More / Read Less Button */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-white border border-slate-300 hover:border-brand-600 hover:text-brand-600 shadow-sm transition-all text-slate-800 group cursor-pointer"
                aria-expanded={isExpanded}
              >
                <span>{isExpanded ? 'Show Less' : 'Read More About Peakdoors'}</span>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-brand-600 transition-transform" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-brand-600 transition-transform" />
                )}
              </button>

              <a
                href={isAuthenticated ? '#quote-form' : undefined}
                onClick={!isAuthenticated ? (event) => { event.preventDefault(); setAuthPromptOpen(true); } : undefined}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700 hover:underline"
              >
                <span>Speak with an expert</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <AuthPromptModal
        isOpen={authPromptOpen}
        onClose={() => setAuthPromptOpen(false)}
        action="Request a Quote"
        returnTo="/"
      />
    </section>
  );
};

export default AboutUs;
