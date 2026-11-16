import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import ServiceInquiryCard from '../../components/ServiceInquiryCard';
import { Flame, CheckCircle2, ShieldAlert } from 'lucide-react';

const FireRatedDoors = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Breadcrumb
        title="Fire-Rated Overhead Doors"
        subtitle="UL / ULC certified fire protection shutters and overhead doors with auto-closing fusible link releases."
        items={[
          { label: 'Garage Door Installation', path: '/installation/fire-rated' },
          { label: 'Fire-Rated Doors' },
        ]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-red-600 bg-red-50 px-3 py-1 rounded-full">
              Code Compliant Life Safety
            </span>
            <h2 className="text-3xl font-black text-slate-900 font-heading">
              Certified Fire Barriers Engineered for Commercial Buildings
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Required by BC Fire Code for underground parkades, multi-family common garage areas, shopping centers, and commercial kitchens. Closes automatically when high temperatures or fire alarms are triggered.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'UL / ULC classified fire ratings (3/4 hour, 1.5 hour, 3 hour, and 4 hour)',
                'Fusible link and electro-mechanical fire alarm system integration',
                'Controlled descent governor prevents rapid, hazardous door drops',
                'Annual NFPA-80 fire drop testing and certification documentation',
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                  <span className="text-sm text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <ServiceInquiryCard
              type="installation"
              badge="UL / ULC Certified Barriers"
              title="Request Fire Door Consultation"
              subtitle="Ensure commercial fire-code compliance with NFPA-80 certified overhead fire barriers and drop testing."
              buttonText="Request Fire Door Quote"
              features={[
                'UL / ULC 3/4 hr to 4 hr fire rating options',
                'Fusible link & auto-release smoke detector integration',
                'Controlled safe descent governor testing',
                'Official annual compliance documentation',
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default FireRatedDoors;
