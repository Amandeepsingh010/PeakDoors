import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import ServiceInquiryCard from '../../components/ServiceInquiryCard';
import { CheckCircle2, Shield, Eye } from 'lucide-react';

const ModernContemporaryDoors = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Breadcrumb
        title="Modern & Contemporary Garage Doors"
        subtitle="Minimalist flush panels, clean horizontal lines, and asymmetrical window layouts for West Coast modern homes."
        items={[
          { label: 'Garage Door Installation', path: '/installation/modern' },
          { label: 'Modern & Contemporary' },
        ]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              Sleek Architectural Design
            </span>
            <h2 className="text-3xl font-black text-slate-900 font-heading">
              Clean Lines Designed to Complement Modern Architecture
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Elevate your home’s curb appeal with smooth flush steel panels, slimline thermal windows, and contemporary wood-look composite accents tailored for Vernon, Kelowna, and surrounding modern residential architecture.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Flush panel steel with subtle micro-grooves and smooth texture options',
                'Side-stacked vertical or panoramic horizontal slimline window layouts',
                'High-performance R-18 polyurethane insulation keeps adjacent rooms warm',
                'Black, charcoal, dark bronze, and custom powder-coated color options',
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
              title="Get Contemporary Door Quote"
              subtitle="Upgrade your modern home with flush panels and slimline glass. Contact us for custom sizing and finish samples."
              buttonText="Request Modern Door Quote"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ModernContemporaryDoors;
