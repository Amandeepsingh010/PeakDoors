import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, PhoneCall, ArrowRight, Clock, Sparkles } from 'lucide-react';
import { useSiteSettings, toTelHref } from '../context/SiteSettingsContext';

const ServiceInquiryCard = ({
  type = 'installation',
  badge,
  title,
  subtitle,
  features,
  buttonText,
}) => {
  const { settings } = useSiteSettings();
  const isRepair = type === 'repair';

  const defaultBadge = isRepair ? 'Fast 24/7 Mobile Dispatch' : 'Free Consultation & Estimate';
  const defaultTitle = isRepair ? 'Need Immediate Repair?' : 'Ready to Start Your Door Project?';
  const defaultSubtitle = isRepair
    ? 'Our licensed technicians arrive in fully equipped mobile service trucks to fix your door on the spot.'
    : 'Get transparent pricing, precision measurements, and expert recommendations for your home or business.';
  const defaultButtonText = isRepair ? 'Book Repair Online' : 'Request a Free Quote';

  const defaultFeatures = isRepair
    ? [
        'Average arrival time under 45 minutes',
        '25-point full safety & balance inspection',
        'Commercial-grade high-cycle replacement parts',
        'Comprehensive warranty on parts & labor',
      ]
    : [
        '100% Free on-site measurement & consultation',
        'Upfront guaranteed written pricing with zero hidden fees',
        'Factory-certified master installers',
        'Industry-leading manufacturer & labor warranties',
      ];

  const displayBadge = badge || defaultBadge;
  const displayTitle = title || defaultTitle;
  const displaySubtitle = subtitle || defaultSubtitle;
  const displayButtonText = buttonText || defaultButtonText;
  const displayFeatures = features || defaultFeatures;

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-brand-950 text-white p-7 sm:p-8 rounded-3xl shadow-xl border border-slate-700/60 relative overflow-hidden">
      {/* Decorative ambient blur */}
      <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* Card Content */}
      <div className="relative z-10">
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 border ${
            isRepair
              ? 'text-amber-400 bg-amber-400/10 border-amber-400/20'
              : 'text-brand-300 bg-brand-500/15 border-brand-400/25'
          }`}
        >
          {isRepair ? <Clock className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
          <span>{displayBadge}</span>
        </span>

        <h3 className="text-2xl font-black text-white font-heading tracking-tight leading-snug">
          {displayTitle}
        </h3>

        <p className="text-slate-300 text-xs sm:text-sm mt-2 mb-6 leading-relaxed">
          {displaySubtitle}
        </p>

        <div className="space-y-2.5 mb-7">
          {displayFeatures.map((feat, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  isRepair ? 'text-amber-400' : 'text-brand-400'
                }`}
              />
              <span className="leading-snug">{feat}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <Link
            to="/contact-us"
            className="flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-lg shadow-amber-400/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>{displayButtonText}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href={toTelHref(settings.emergencyPhone)}
            className="flex items-center justify-center gap-2 w-full py-3 px-6 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-all border border-white/10 hover:border-white/20"
          >
            <PhoneCall className="w-4 h-4 text-amber-400" />
            <span>Call 24/7: {settings.emergencyPhone}</span>
          </a>
        </div>

        <p className="text-[11px] text-center text-slate-400 mt-4">
          {settings.location} • {settings.serviceArea}
        </p>
      </div>
    </div>
  );
};

export default ServiceInquiryCard;
