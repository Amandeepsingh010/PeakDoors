import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import CallToActionBanner from '../../components/CallToActionBanner';
import { Eye, Shield, Sun, Sparkles, CheckCircle2, PhoneCall } from 'lucide-react';

const GlassDoorInstallation = () => {
  const glassOptions = [
    { type: 'Clear Tempered Glass', desc: 'Maximum natural daylight and panoramic outdoor visibility.' },
    { type: 'Frosted & Satin Etched', desc: 'Full privacy while diffusing soft, ambient sunlight into the garage.' },
    { type: 'Tinted (Bronze / Gray / Black)', desc: 'Blocks UV heat glare and complements sleek modern architectural facades.' },
    { type: 'Insulated Double-Pane (Low-E)', desc: 'Prevents condensation and maintains thermal efficiency in Canadian winters.' },
  ];

  const frameFinishes = [
    'Anodized Clear Aluminum',
    'Matte Jet Black Powdercoat',
    'Dark Bronze Metallic',
    'Custom RAL Color Matching',
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        title="Full View Glass Door Installation"
        subtitle="Transform your home or commercial studio with contemporary aluminum and panoramic glass garage doors."
        items={[
          { label: 'Garage Door Installation', path: '/installation/glass-doors' },
          { label: 'Full View Glass' },
        ]}
      />

      {/* Overview & Highlights */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              Architectural Luxury & Design
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-heading">
              Sleek Modern Aesthetics Meets Heavy-Duty Engineering
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Full-view aluminum and glass overhead doors are the ultimate design statement for contemporary West Coast homes, restaurants, auto-studios, and indoor-outdoor entertainment patios.
            </p>
            <p className="text-slate-600 leading-relaxed">
              At Peakdoors, our glass doors are engineered with heavy-duty commercial extruded aluminum frames, reinforced corner gussets, and high-performance weatherseals specifically calibrated for British Columbia weather.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <Sun className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Natural Daylight</h4>
                  <p className="text-xs text-slate-500">Brightens up gyms, workshops, and living spaces.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <Shield className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Impact-Resistant Glass</h4>
                  <p className="text-xs text-slate-500">Tempered safety glass tested for wind and impact.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-brand-900 to-slate-900 text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
              Custom Specifications
            </span>
            <h3 className="text-2xl font-black text-white mt-2 mb-6 font-heading">
              Tailored To Your Architecture
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <div className="font-bold text-slate-300 uppercase mb-2">Glass Glazing Options:</div>
                <div className="space-y-2">
                  {glassOptions.map((opt, i) => (
                    <div key={i} className="bg-white/10 rounded-lg p-2.5 backdrop-blur-sm">
                      <div className="font-bold text-white text-xs">{opt.type}</div>
                      <div className="text-slate-300 text-[11px]">{opt.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <div className="font-bold text-slate-300 uppercase mb-2">Frame Finishes:</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {frameFinishes.map((f, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <CallToActionBanner />
    </div>
  );
};

export default GlassDoorInstallation;
