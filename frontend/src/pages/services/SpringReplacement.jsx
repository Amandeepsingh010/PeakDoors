import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import ServiceInquiryCard from '../../components/ServiceInquiryCard';
import { Wrench, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

const SpringReplacement = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Breadcrumb
        title="Broken Spring Replacement"
        subtitle="High-cycle torsion and extension spring replacements calibrated specifically to your door's exact weight."
        items={[
          { label: 'Services and Repair', path: '/services/spring-replacement' },
          { label: 'Spring Replacement' },
        ]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              #1 Most Common Garage Door Issue
            </span>
            <h2 className="text-3xl font-black text-slate-900 font-heading">
              Did You Hear a Loud Bang Above Your Garage?
            </h2>
            <p className="text-slate-600 leading-relaxed">
              When a torsion spring breaks, your electric opener will struggle or lift only 2 inches before shutting off. Garage door springs have a limited lifespan of ~10,000 cycles. We upgrade your system with premium high-cycle springs built to last 25,000+ cycles.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Oil-tempered, corrosion-resistant high-cycle replacement springs',
                'Dual-spring conversions for safer, smoother balance and longer motor life',
                'Center bearing plate inspection and end-bearing bracket lubrication',
                'Precision door balance test so you can easily lift the door with one finger',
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
              type="repair"
              badge="High-Cycle Torsion Springs"
              title="Emergency Spring Service"
              subtitle="Broken spring trap your car inside? Our mobile repair crew carries all spring sizes for same-day replacement."
              buttonText="Book Spring Repair"
              features={[
                'High-cycle springs tested for 25,000+ opening cycles',
                'Precision balance calibration for smooth manual lift',
                'Dual-spring upgrade for maximum longevity',
                'Bearing plates & cable drum lubrication included',
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default SpringReplacement;
