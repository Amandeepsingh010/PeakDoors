import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import ServiceInquiryCard from '../../components/ServiceInquiryCard';
import { ShieldCheck, CheckCircle2, Lock } from 'lucide-react';

const RollingSteelDoors = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Breadcrumb
        title="Rolling Steel & Coiling Doors"
        subtitle="Space-saving roll-up security grilles and heavy-gauge coiling steel doors for retail and industrial facilities."
        items={[
          { label: 'Garage Door Installation', path: '/installation/rolling-steel' },
          { label: 'Rolling Steel' },
        ]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              Maximum Security & Space Saving
            </span>
            <h2 className="text-3xl font-black text-slate-900 font-heading">
              Compact Overhead Coiling Systems for Tight Ceiling Clearances
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Ideal for underground parking structures, retail storefronts, and industrial warehouses where ceiling tracks would interfere with cranes, pipes, or HVAC ductwork.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Interlocking curved or flat galvanized steel and aluminum slats',
                'Perforated security grille curtains for airflow and visual merchandising',
                'Electric commercial operator integration with remote loop detectors',
                'Weather-sealed bottom bars and guide weatherstripping for draft protection',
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
              badge="Industrial Coiling Solutions"
              title="Request Rolling Steel Quote"
              subtitle="Get commercial quotes on coiling grilles and industrial roll-up doors with motorized operator options."
              buttonText="Get Rolling Steel Quote"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default RollingSteelDoors;
