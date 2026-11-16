import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import ServiceInquiryCard from '../../components/ServiceInquiryCard';
import { CheckCircle2, Shield, Sparkles } from 'lucide-react';

const CarriageHouseDoors = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Breadcrumb
        title="Carriage House Garage Doors"
        subtitle="Rustic historic charm combined with modern overhead convenience, composite overlays, and high R-value insulation."
        items={[
          { label: 'Garage Door Installation', path: '/installation/carriage-house' },
          { label: 'Carriage House' },
        ]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              Historic Elegance
            </span>
            <h2 className="text-3xl font-black text-slate-900 font-heading">
              Barn-Style Aesthetics With Modern Roll-Up Convenience
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Carriage house garage doors offer the look of swing-out barn doors while operating smoothly as standard overhead roll-up doors. Features decorative wrought iron handles, strap hinges, and durable composite wood overlays that never rot or warp.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Ultra-Grain® painted woodgrain finishes replicate authentic cedar and cypress',
                'Decorative iron hardware kits (handles, clavos, and strap hinges)',
                'Intellicore® polyurethane core for whisper-quiet thermal protection',
                'Arched and square window design layouts with seeded or frosted glass',
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0" />
                  <span className="text-sm text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <ServiceInquiryCard
              type="installation"
              title="Request Carriage House Quote"
              subtitle="Enhance your home curb appeal with classic carriage house craftsmanship. Request an in-person measurement today."
              buttonText="Get Carriage House Quote"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CarriageHouseDoors;
