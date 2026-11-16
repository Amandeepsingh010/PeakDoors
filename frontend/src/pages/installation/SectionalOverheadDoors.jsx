import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import ServiceInquiryCard from '../../components/ServiceInquiryCard';
import { ShieldCheck, CheckCircle2, Warehouse } from 'lucide-react';

const SectionalOverheadDoors = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Breadcrumb
        title="Commercial Sectional Overhead Doors"
        subtitle="Rugged steel commercial bay doors engineered for warehouses, loading docks, fire stations, and parkades."
        items={[
          { label: 'Garage Door Installation', path: '/installation/sectional-overhead' },
          { label: 'Sectional Overhead' },
        ]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              Heavy Commercial Duty
            </span>
            <h2 className="text-3xl font-black text-slate-900 font-heading">
              Built for High Cycles, Thermal Control & Maximum Security
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Our commercial sectional doors withstand continuous high-frequency operation while providing superior climate control with up to R-22.2 thermal ratings.
            </p>

            <div className="space-y-3 pt-2">
              {[
                '24-gauge and 20-gauge heavy steel skins with polystyrene or polyurethane cores',
                'High-cycle torsion spring packages (25,000 to 100,000 continuous cycles)',
                'Full vertical, high-lift, and low-headroom commercial track configurations',
                'Integrated full-vision glass pass sections for commercial vehicle bays',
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
              badge="Commercial Overhead Systems"
              title="Request Commercial Bay Estimate"
              subtitle="Rugged steel overhead systems for warehouses and fleet bays. Get custom sizing and heavy-cycle spring quotes."
              buttonText="Request Commercial Estimate"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default SectionalOverheadDoors;
