import React from 'react';
import {
  Sparkles,
  Users,
  Award,
  Headphones,
  Search,
  Clock,
  Zap,
  Globe2,
  DollarSign,
  ShieldCheck,
} from 'lucide-react';

const features = [
  { id: 1, title: 'Quality services', icon: Sparkles, desc: 'Uncompromising material standards and precision installation.' },
  { id: 2, title: 'Friendly team', icon: Users, desc: 'Courteous customer care and transparent guidance at every step.' },
  { id: 3, title: 'Expert technicians', icon: Award, desc: 'Factory-certified and heavily experienced overhead masters.' },
  { id: 4, title: '24/7 support', icon: Headphones, desc: 'Dedicated line ready to troubleshoot urgent door inquiries.' },
  { id: 5, title: 'Free inspection', icon: Search, desc: 'Comprehensive multi-point door balance & safety review.' },
  { id: 6, title: '24/7 availability', icon: Clock, desc: 'Round-the-clock emergency response units ready to deploy.' },
  { id: 7, title: 'Fast service', icon: Zap, desc: 'Same-day turnaround for springs, openers, and track issues.' },
  { id: 8, title: 'Nationwide coverage', icon: Globe2, desc: 'Serving British Columbia and expanding cross-region partner network.' },
  { id: 9, title: 'Transparent Pricing', icon: DollarSign, desc: 'Upfront quotes with zero hidden surprises or surprise fees.' },
  { id: 10, title: 'Satisfied Guaranteed', icon: ShieldCheck, desc: '100% satisfaction commitment backed by complete warranty.' },
];

const WhyChooseUsParallax = () => {
  return (
    <section
      id="why-choose-us"
      className="relative py-24 bg-fixed bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=80')`,
      }}
    >
      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-[2px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            <span>The Peakdoors Advantage</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-heading tracking-tight">
            Why Choose Peakdoors
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            We hold ourselves to the highest standards of safety, dependability, and professional integrity.
          </p>
        </div>

        {/* 10 Small Feature Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="group bg-slate-900/75 hover:bg-slate-800/90 backdrop-blur-md rounded-xl p-4 sm:p-5 border border-slate-700/60 hover:border-brand-400/60 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center justify-between"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-brand-600 to-brand-400 text-white flex items-center justify-center mb-3 shadow-md shadow-brand-600/30 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white mb-1 group-hover:text-brand-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-400 leading-tight">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsParallax;
