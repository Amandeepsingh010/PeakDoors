import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
import QuoteForm from '../components/QuoteForm';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Zap } from 'lucide-react';
import { useSiteSettings, toTelHref } from '../context/SiteSettingsContext';

const ContactUsPage = () => {
  const { settings } = useSiteSettings();

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Breadcrumb Navigation Banner */}
      <Breadcrumb
        title="Contact Peakdoors"
        subtitle="Speak directly with our local garage door specialists. We're on standby for emergency repairs and free installation estimates."
        items={[{ label: 'Contact Us' }]}
      />

      {/* Contact Quick Info Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Emergency & Normal Phone */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100 flex items-start gap-4 hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-red-600 mb-1">
                {settings.emergencyHours}
              </div>
              <a
                href={toTelHref(settings.emergencyPhone)}
                className="text-xl font-black text-slate-900 hover:text-brand-600 transition-colors block"
              >
                {settings.emergencyPhone}
              </a>
              <a
                href={toTelHref(settings.normalPhone)}
                className="text-xs font-semibold text-slate-600 hover:text-brand-600 transition-colors block mt-1"
              >
                Office Line: {settings.normalPhone}
              </a>
            </div>
          </div>

          {/* Card 2: Email & Estimates */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100 flex items-start gap-4 hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-brand-600 mb-1">
                Quotes &amp; Inquiries
              </div>
              <a
                href={`mailto:${settings.email}`}
                className="text-lg font-bold text-slate-900 hover:text-brand-600 transition-colors block break-all"
              >
                {settings.email}
              </a>
              <p className="text-xs text-slate-500 mt-1">
                Typical reply in under 30 minutes
              </p>
            </div>
          </div>

          {/* Card 3: Service Hubs */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100 flex items-start gap-4 hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1">
                Location &amp; Service Area
              </div>
              <div className="text-base font-bold text-slate-900">
                {settings.location}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {settings.serviceArea}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Quote & Message Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Direct Info & Guarantees */}
              <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 sm:p-12 flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase tracking-widest font-bold text-brand-400 bg-brand-950/60 border border-brand-800/60 px-3 py-1 rounded-full">
                    Direct Contact
                  </span>
                  <h2 className="text-3xl font-black text-white mt-4 font-heading">
                    Let’s Get Your Door Moving Smoothly
                  </h2>
                  <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                    Whether you require an urgent broken spring repair or are planning a modern full-view glass door upgrade, our technicians are ready.
                  </p>

                  <div className="mt-8 space-y-5">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-bold text-white">Operating Hours &amp; Holidays</div>
                        <div className="text-xs text-slate-300">{settings.openingHours}</div>
                        <div className="text-xs text-amber-400 font-semibold mt-0.5">
                          {settings.emergencyHours}
                        </div>
                        {settings.holidays && (
                          <div className="text-xs text-emerald-300 mt-1">
                            Holidays: {settings.holidays}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Zap className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-bold text-white">Rapid Response Promise</div>
                        <div className="text-xs text-slate-300">
                          Form submissions are instantly pushed to our mobile lead system for quick callback.
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-bold text-white">Upfront Written Pricing</div>
                        <div className="text-xs text-slate-300">
                          Zero hidden fees. We quote before we turn a single screw.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-700/60 mt-8 text-xs text-slate-400">
                  Peakdoors Overhead Doors &amp; Repair Ltd. • {settings.location}
                </div>
              </div>

              {/* Right Column: Interactive Form */}
              <div className="lg:col-span-7 p-6 sm:p-10 bg-white">
                <QuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUsPage;
