import React, { useState } from 'react';
import { ArrowRight, Wrench, Shield, Zap, Sparkles, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthPromptModal from './AuthPromptModal';

const services = [
  {
    id: 1,
    title: 'Garage Door Installation',
    category: 'Residential & Commercial',
    description:
      'Full-service installation of modern architectural, carriage house, full-view glass, and commercial sectional doors engineered for beauty and weather endurance.',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    tag: 'Custom Fitted',
    icon: Sparkles,
  },
  {
    id: 2,
    title: 'Torsion Spring Replacement',
    category: 'Essential Mechanics',
    description:
      'Safe, professional replacement of snapped high-tension torsion and extension springs using commercial-grade 20,000+ cycle rated components.',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    tag: 'Same-Day Service',
    icon: Wrench,
  },
  {
    id: 3,
    title: 'Cable & Track Replacement',
    category: 'Precision Hardware',
    description:
      'Aircraft-grade galvanized steel cables and reinforced heavy-gauge track realignment to ensure whisper-quiet, balance-tested door movement.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    tag: 'Heavy-Duty',
    icon: Shield,
  },
  {
    id: 4,
    title: 'Panel Replacement & Framing',
    category: 'Restoration',
    description:
      'Cost-effective single or multi-panel replacement for dented, cracked, or weather-damaged sections without needing to purchase an entire new door system.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    tag: 'Exact Color Match',
    icon: Zap,
  },
  {
    id: 5,
    title: '24/7 Emergency Door Repair',
    category: 'Urgent Dispatch',
    description:
      'Immediate round-the-clock emergency assistance for doors off-track, jammed openers, vehicle trapped inside, or sudden commercial facility security breaches.',
    image:
      'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
    tag: '24/7 Rapid Response',
    icon: AlertTriangle,
  },
];

const OurServicesGallery = () => {
  const { isAuthenticated } = useAuth();
  const [authPromptOpen, setAuthPromptOpen] = useState(false);

  return (
    <section id="services-gallery" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Wrench className="w-3.5 h-3.5" />
            <span>Master Craftsmanship</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-heading tracking-tight">
            Our Services Gallery
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Explore our specialized overhead door solutions. Every service is backed by our certified safety guarantee and commercial-grade parts.
          </p>
        </div>

        {/* 5-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 3).map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group flex flex-col bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Photo Thumbnail */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {service.tag}
                  </span>
                  <span className="absolute bottom-3 left-4 text-xs font-semibold uppercase tracking-wider text-brand-300">
                    {service.category}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-heading mb-2 group-hover:text-brand-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <a
                    href={isAuthenticated ? '#quote-form' : undefined}
                    onClick={!isAuthenticated ? (event) => { event.preventDefault(); setAuthPromptOpen(true); } : undefined}
                    className="inline-flex items-center justify-between text-sm font-bold text-brand-600 hover:text-brand-700 pt-3 border-t border-slate-200 group-hover:border-brand-200"
                  >
                    <span>Request Free Estimate</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}

          {/* Bottom 2 Cards centered across the grid */}
          {services.slice(3, 5).map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group flex flex-col bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1.5 lg:col-span-1 lg:last:col-span-2 lg:last:max-w-md lg:last:w-full lg:last:justify-self-start"
              >
                {/* Photo Thumbnail */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {service.tag}
                  </span>
                  <span className="absolute bottom-3 left-4 text-xs font-semibold uppercase tracking-wider text-brand-300">
                    {service.category}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-heading mb-2 group-hover:text-brand-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <a
                    href={isAuthenticated ? '#quote-form' : undefined}
                    onClick={!isAuthenticated ? (event) => { event.preventDefault(); setAuthPromptOpen(true); } : undefined}
                    className="inline-flex items-center justify-between text-sm font-bold text-brand-600 hover:text-brand-700 pt-3 border-t border-slate-200 group-hover:border-brand-200"
                  >
                    <span>Request Free Estimate</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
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

export default OurServicesGallery;
