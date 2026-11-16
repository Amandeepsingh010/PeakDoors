import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import ServiceInquiryCard from '../../components/ServiceInquiryCard';
import { LayoutGrid, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

const PanelReplacement = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Breadcrumb
        title="Garage Door Panel Replacement"
        subtitle="Bent, dented, or cracked section repairs without the expense of replacing your entire garage door system."
        items={[
          { label: 'Services and Repair', path: '/services/panel-replacement' },
          { label: 'Panel Replacement' },
        ]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              Cost-Effective Section Swaps
            </span>
            <h2 className="text-3xl font-black text-slate-900 font-heading">
              Vehicle Backed Into Your Bottom Panel? We Can Replace Just That Section.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Dents from vehicles or winter snow buildup don't always mean you need an entire new door. We source exact factory matching panels for Clopay, Amarr, Wayne Dalton, Steel-Craft, and Garaga overhead doors.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Exact color, grain texture, and embossing profile matching',
                'Reconnection of existing strut reinforcements and safety bottom fixtures',
                'Replacement of bottom astragal weatherstrip seal against drafts and pests',
                'Full track and roller alignment check after panel replacement',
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
              badge="OEM Section Matching"
              title="Get Panel Replacement Quote"
              subtitle="Backed into your bottom section? We replace individual panels without requiring a full door replacement."
              buttonText="Request Panel Estimate"
              features={[
                'Factory match for Clopay, Amarr, Steel-Craft & Garaga',
                'Color, grain texture & window insert matching',
                'New bottom astragal weather seal installation',
                'Track, hinge & safety bracket realignment',
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default PanelReplacement;
