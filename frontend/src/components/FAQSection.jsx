import React, { useState } from 'react';
import { ChevronDown, HelpCircle, PhoneCall } from 'lucide-react';
import { useSiteSettings, toTelHref } from '../context/SiteSettingsContext';

const faqs = [
  {
    id: 1,
    question: 'How quickly can you dispatch a technician for an emergency garage door repair?',
    answer:
      'We offer 24/7 immediate emergency dispatch across Vernon, BC, Lumby, Armstrong, Enderby, Kelowna, Salmon Arm, Peachland, Summerland, and other nearby cities. For urgent issues like vehicles trapped inside, off-track doors, or broken torsion springs, our fully stocked service vans typically arrive within 45 to 90 minutes of your call.',
  },
  {
    id: 2,
    question: 'How long does a standard residential or commercial garage door installation take?',
    answer:
      'A standard single or double residential garage door replacement is generally completed within 4 to 6 hours, including removal and responsible disposal of the old door, track alignment, motor calibration, and safety sensor testing. Commercial rolling steel or heavy sectional overhead installations depend on bay dimensions and typically take 1 to 2 business days.',
  },
  {
    id: 3,
    question: 'Can I replace individual damaged panels without replacing the entire garage door?',
    answer:
      'Yes! If your door framework and track hardware are in sound condition, we can replace damaged individual panels or sections. We carry matching profiles and factory finishes from leading manufacturers (Amarr, Clopay, Wayne Dalton, Northwest Door) to seamlessly match your existing system and save you significant cost.',
  },
  {
    id: 4,
    question: 'Why is it dangerous to replace broken garage door springs myself?',
    answer:
      'Garage door torsion springs operate under extreme mechanical tension capable of lifting hundreds of pounds. DIY attempts without commercial winding bars and professional training pose severe risks of catastrophic injury or property damage. Our certified technicians have specialized safety rigging to replace and balance springs safely.',
  },
  {
    id: 5,
    question: 'What warranty coverage comes with Peakdoors installations and replacement parts?',
    answer:
      'All Peakdoors installations include a comprehensive 1-year labor craftsmanship guarantee in addition to full manufacturer warranties on door panels (up to lifetime on select residential models) and high-cycle torsion springs (rated for 20,000+ open-close cycles).',
  },
];

const FAQSection = () => {
  const { settings } = useSiteSettings();
  const [openIndex, setOpenIndex] = useState(0); // First FAQ open by default

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-heading tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Everything you need to know about garage door installations, spring repairs, and our service guarantees.
          </p>
        </div>

        {/* 5 Accordion-Style Expandable FAQs */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-brand-500/40 bg-brand-50/20 shadow-md'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-slate-900 font-heading">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-brand-600 text-white rotate-180'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100/80 pt-3 animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Need more help banner */}
        <div className="mt-12 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left shadow-xl">
          <div>
            <h4 className="text-lg font-bold font-heading">Have a specific question not listed here?</h4>
            <p className="text-sm text-slate-300 mt-1">Our certified technicians are ready to assist you right now.</p>
          </div>
          <a
            href={toTelHref(settings.emergencyPhone)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-bold shadow-md transition-all shrink-0"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call {settings.emergencyPhone}</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
