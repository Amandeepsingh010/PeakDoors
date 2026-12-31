import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
import InstallationStatement from '../components/InstallationStatement';
import CallToActionBanner from '../components/CallToActionBanner';
import { CheckCircle2, Shield, Wrench, Sparkles, Truck } from 'lucide-react';

const SuppliersPage = () => {
  const suppliers = [
    {
      name: 'LiftMaster',
      type: 'Smart Openers & Commercial Operators',
      description: 'The global standard in quiet belt-drive, jackshaft wall-mount, and smartphone myQ-connected openers.',
      features: ['myQ Smart Connectivity', 'Ultra-Quiet DC Motors', 'Battery Backup Systems', 'Commercial Trolley Drives'],
      badge: 'Authorized Dealer',
    },
    // {
    //   name: 'Clopay',
    //   type: 'Premium Residential & Commercial Doors',
    //   description: 'North America’s largest garage door manufacturer, known for durable steel, composite, and full-view aluminum glass doors.',
    //   features: ['Intellicore® Insulation (R-18+)', 'Ultra-Grain Wood Finish', 'Wind-Code Tested', 'Impact Resistant'],
    //   badge: 'Master Installer',
    // },
    {
      name: 'Amarr',
      type: 'Architectural & Carriage House Doors',
      description: 'Engineered with patented safety bottom brackets, triple-layer construction, and timeless curb appeal.',
      features: ['SafeGuard Pinch Protection', 'Heavy-Duty Hardware', 'Multi-Layer Polyurethane', 'Designer Window Inserts'],
      badge: 'Certified Partner',
    },
    // {
    //   name: 'Wayne Dalton',
    //   type: 'Custom Wood & Contemporary Aluminum',
    //   description: 'Leading designs from modern glass door installations to insulated sectional commercial bay doors.',
    //   features: ['TorqueMaster Plus Counterbalance', 'Flush Contemporary Panels', 'Custom Powdercoating', 'Thermal Efficiency'],
    //   badge: 'Official Supplier',
    // },
    // {
    //   name: 'Steel-Craft',
    //   type: 'Engineered for Canadian Climates',
    //   description: 'Proudly Canadian overhead doors built specifically to withstand severe coastal rains, snow, and freeze-thaw cycles.',
    //   features: ['Weather-tight Seal Systems', 'Galvanized Steel Skins', 'High R-Value Core', 'Commercial Durability'],
    //   badge: 'Canadian Made',
    // },
    // {
    //   name: 'Garaga',
    //   type: 'High-Performance Insulated Doors',
    //   description: 'Uncompromising thermal standards that prevent cold mountain drafts from entering living spaces above the garage.',
    //   features: ['Dual-lip Perimeter Weatherstripping', 'Cold-Break Technology', 'Commercial Cycle Springs', 'Lifetime Rust Warranty'],
    //   badge: 'Top Rated',
    // },
  ];

  return (
    <div className="bg-slate-50">
      {/* Breadcrumb Banner */}
      <Breadcrumb
        title="Our Trusted Suppliers & Brands"
        subtitle="We partner exclusively with industry-leading manufacturers to deliver durable, weather-resistant overhead door systems."
        items={[{ label: 'Suppliers' }]}
      />

      {/* Main Installation Statement from suppliers */}
      <InstallationStatement />

      {/* Supplier Grid Section */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              Industry Standard Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 font-heading">
              Premium Hardware & Doors Built to Last
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              We never compromise on cheap parts. Every hinge, spring, track, and motor installed by Peakdoors comes with manufacturer warranties and certified safety testing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {suppliers.map((sup, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:border-brand-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-brand-100 text-brand-800">
                      {sup.badge}
                    </span>
                    <Shield className="w-5 h-5 text-brand-500" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 font-heading">
                    {sup.name}
                  </h3>
                  <div className="text-xs font-semibold text-brand-600 mt-0.5 mb-3">
                    {sup.type}
                  </div>
                  <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                    {sup.description}
                  </p>
                </div>

                <div className="border-t border-slate-200/80 pt-4 mt-auto">
                  <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Key Features:
                  </div>
                  <ul className="space-y-1.5">
                    {sup.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center text-xs text-slate-600 gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Genuine Replacement Guarantee */}
      <section className="py-14 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-gradient-to-r from-brand-900/60 to-slate-800 p-8 rounded-3xl border border-brand-800/40">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-400">
                <Truck className="w-4 h-4" />
                <span>Fully Stocked Service Vans</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                Need OEM Replacement Parts Today?
              </h3>
              <p className="text-sm text-slate-300">
                Our technicians carry official torsion springs, cables, nylon quiet rollers, and LiftMaster gearkits for immediate same-day repairs.
              </p>
            </div>
            <a
              href="/contact-us"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-bold bg-brand-500 hover:bg-brand-600 text-white shadow-lg transition-transform hover:scale-105 shrink-0"
            >
              Order Parts / Service
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CallToActionBanner />
    </div>
  );
};

export default SuppliersPage;
