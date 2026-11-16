import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import ServiceInquiryCard from '../../components/ServiceInquiryCard';
import { Shield, CheckCircle2, Award, Sparkles } from 'lucide-react';

const TraditionalDoors = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Breadcrumb
        title="Traditional Garage Door Installation"
        subtitle="Classic raised and recessed panel designs engineered with heavy-duty steel and multi-layer insulation."
        items={[
          { label: 'Garage Door Installation', path: '/installation/traditional' },
          { label: 'Traditional Doors' },
        ]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              Timeless Reliability
            </span>
            <h2 className="text-3xl font-black text-slate-900 font-heading">
              Dependable, Low-Maintenance Style for Any Home
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Traditional garage doors remain North America's most popular choice due to their enduring elegance, structural strength, and outstanding cost-efficiency. Available in short and long raised panel profiles.
            </p>

            <div className="space-y-3 pt-2">
              {[
                '1-layer, 2-layer, and triple-layer polyurethane insulated options (up to R-18.4)',
                'Durable baked-on enamel paint finishes that resist fading, rust, and salt air',
                'Decorative window inserts and obscure glass options to match your home exterior',
                'Commercial-grade galvanized steel hinges, rollers, and torsion spring systems',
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
              title="Get a Traditional Door Estimate"
              subtitle="Looking to replace or install classic raised panel doors? Speak with our British Columbia installation team today."
              buttonText="Request Traditional Door Quote"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default TraditionalDoors;
