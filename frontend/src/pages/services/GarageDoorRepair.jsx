import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import ServiceInquiryCard from '../../components/ServiceInquiryCard';
import { Wrench, CheckCircle2, ShieldCheck, Clock } from 'lucide-react';

const GarageDoorRepair = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Breadcrumb
        title="Garage Door Repair Services"
        subtitle="Full diagnostic inspections, tune-ups, track alignments, and hardware overhauls across Vernon, BC, Lumby, Armstrong, Enderby, Kelowna, Salmon Arm, Peachland, Summerland, and nearby cities."
        items={[
          { label: 'Services and Repair', path: '/services/garage-door-repair' },
          { label: 'Garage Door Repair' },
        ]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              Complete Diagnostics
            </span>
            <h2 className="text-3xl font-black text-slate-900 font-heading">
              Fast, Dependable Repairs for All Makes & Models
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Is your door grinding, opening crooked, reversing unexpectedly, or refusing to move? Our certified technicians carry complete diagnostic equipment and universal commercial parts to solve your issue on the spot.
            </p>

            <div className="space-y-3 pt-2">
              {[
                '25-point safety inspection of all balance, gears, cables, and photo-eyes',
                'Bent vertical and horizontal track realignments and roller reseating',
                'Opener logic board repair, chain/belt recalibration, and remote programming',
                'Lubrication of all moving metal friction points with non-stick silicone',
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
              badge="Same-Day Mobile Service"
              title="Schedule a Repair Visit"
              subtitle="Door off track, grinding noise, or opener not responding? Get our certified technicians to your driveway today."
              buttonText="Book Repair Online"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default GarageDoorRepair;
