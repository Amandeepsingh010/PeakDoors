import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import ServiceInquiryCard from '../../components/ServiceInquiryCard';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';

const CableReplacement = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Breadcrumb
        title="Garage Door Cable Replacement"
        subtitle="Safe, certified replacement of snapped, frayed, or unspooled lifting cables under extreme tension."
        items={[
          { label: 'Services and Repair', path: '/services/cable-replacement' },
          { label: 'Cable Replacement' },
        ]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>High-Tension Hazard Warning</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 font-heading">
              Snapped or Frayed Lifting Cables? Never Attempt DIY Repair.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Garage door cables carry the entire counterbalanced weight of a 200–400 lb door. When a cable snaps or jumps the drum, the door can slam down violently or jam sideways in the tracks.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Aircraft-grade galvanized 7x19 high-tensile steel cables installed',
                'Cable drum inspection, set-screw tightening, and shaft leveling',
                'Dual-cable synchronized tension balance to prevent door twisting',
                'Same-day emergency truck dispatch with all standard cable gauges',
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
              badge="High-Tension Cable Dispatch"
              title="Urgent Cable Service"
              subtitle="Snapped or unspooled cables are hazardous. Do not attempt DIY. Our technicians can replace them safely today."
              buttonText="Request Cable Repair"
              features={[
                'Aircraft-grade galvanized 7x19 high-tensile steel cables',
                'Dual-cable synchronized tension balancing',
                'Drum & bearing inspection with set-screw calibration',
                'Fast emergency dispatch across Vernon & nearby cities',
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CableReplacement;
