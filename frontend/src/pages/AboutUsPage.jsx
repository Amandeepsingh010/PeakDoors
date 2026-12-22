import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
import AboutUs from '../components/AboutUs';
import CountersSection from '../components/CountersSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CallToActionBanner from '../components/CallToActionBanner';
import { ShieldCheck, Award, Clock, Users, Wrench } from 'lucide-react';

const AboutUsPage = () => {
  return (
    <div className="bg-slate-50">
      {/* Dynamic Breadcrumb Banner */}
      <Breadcrumb
        title="About Peakdoors"
        subtitle="British Columbia's trusted overhead door installation and emergency repair specialists."
        items={[{ label: 'About Us' }]}
      />

      {/* Main About Component */}
      <AboutUs />

      {/* Company Values & Highlights */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              Our Core Commitments
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mt-3 font-heading">
              Why Homeowners & Contractors Trust Peakdoors
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              With decades of collective experience in Vernon, BC and serving Lumby, Armstrong, Enderby, Kelowna, Salmon Arm, Peachland, Summerland, and nearby cities, our certified technicians treat every door like it's protecting our own home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-brand-600 text-white flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Licensed & Insured</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Full comprehensive liability insurance and WorkSafeBC coverage for all residential and commercial jobs.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Same-Day & 24/7 Response</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                A stuck garage door shouldn't derail your day. Our mobile service trucks are stocked with commercial-grade springs and openers.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Warranty Backed</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every installation and hardware repair includes comprehensive labor and manufacturer parts warranties.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Counters Section */}
      <CountersSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Bottom CTA */}
      <CallToActionBanner />
    </div>
  );
};

export default AboutUsPage;
