import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import ServiceInquiryCard from '../../components/ServiceInquiryCard';
import { PhoneCall, AlertCircle, Clock, ShieldAlert, CheckCircle2 } from 'lucide-react';

const EmergencyRepair = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Breadcrumb
        title="24/7 Emergency Garage Door Repair"
        subtitle="Car trapped inside? Door hanging off the track? Our emergency trucks are dispatched across Vernon, BC, Lumby, Armstrong, Enderby, Kelowna, Salmon Arm, Peachland, Summerland, and nearby cities 24/7."
        items={[
          { label: 'Services and Repair', path: '/services/emergency-repair' },
          { label: 'Emergency Repair' },
        ]}
      />

      {/* Immediate Phone Banner */}
      <section className="bg-red-600 text-white py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <PhoneCall className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <div className="text-xs uppercase font-extrabold tracking-wider text-red-100">
                Direct Emergency Line (24/7 Live Operator)
              </div>
              <div className="text-2xl sm:text-3xl font-black tracking-tight">
                +1 (604) 815-7754
              </div>
            </div>
          </div>
          <a
            href="tel:+16048157754"
            className="px-6 py-3 rounded-full bg-white text-red-700 font-black text-sm uppercase tracking-wider shadow-xl hover:bg-slate-100 transition-transform active:scale-95"
          >
            Call Now for Immediate Dispatch
          </a>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-red-600 bg-red-50 border border-red-200 px-3 py-1 rounded-full">
              Rapid Response Protocol
            </span>
            <h2 className="text-3xl font-black text-slate-900 font-heading">
              Door Jammed Open in the Cold? We Secure Your Property Fast.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Garage door failures don't stick to business hours. Whether it’s late at night before an early morning flight or a freezing winter blizzard in Vernon or nearby cities, our emergency on-call technicians carry everything required to safely secure and repair your door.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Average arrival time under 45 minutes across core service areas',
                'Emergency off-track door stabilization and cable tension resets',
                'Parkade gate and commercial roll-up door security lock-outs',
                'Transparent upfront emergency pricing with no predatory after-hours gouging',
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
              type="repair"
              badge="24/7 Rapid Mobile Dispatch"
              title="Urgent 24/7 Door Repair"
              subtitle="Vehicle stuck inside or door jammed off track? Contact our 24/7 on-call dispatch team immediately."
              buttonText="Request Urgent Service"
              features={[
                'Average arrival time under 45 minutes',
                'Live operator dispatch 24 hours a day, 7 days a week',
                'Emergency off-track stabilization & security lock-out',
                'Upfront pricing with no surprises',
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default EmergencyRepair;
