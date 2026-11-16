import React from 'react';
import { ShieldAlert, Hammer, Lock, CheckCircle2 } from 'lucide-react';

// Exactly 55 words about security, durability, and commercial-grade hardware:
const statementText =
  'Engineered for maximum security and long-lasting durability, our precision-fitted garage doors safeguard your property through every season. Built with commercial-grade hardware, heavy-duty torsion springs, reinforced steel tracks, and high-tensile fasteners, every installation guarantees quiet, smooth operation. Trust our certified technicians to deliver dependable protection, exceptional craftsmanship, and superior performance for your residential or commercial space.';

const InstallationStatement = () => {
  return (
    <section id="installation-statement" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#38a8f7_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Top pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-300 text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
          <Lock className="w-4 h-4 text-brand-400" />
          <span>Industrial Security & Durability Standard</span>
        </div>

        {/* Required Exact Title */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-heading tracking-tight leading-snug mb-8">
          We install professional garage doors installation:
        </h2>

        {/* Required Exactly 55 Words Text */}
        <div className="relative bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 sm:p-10 border border-slate-700/80 shadow-2xl max-w-4xl mx-auto">
          <p className="text-lg sm:text-xl md:text-2xl font-light text-slate-100 leading-relaxed sm:leading-loose text-center italic">
            "{statementText}"
          </p>

          {/* Three Pillar Badges */}
          <div className="mt-8 pt-8 border-t border-slate-700/60 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="flex items-center gap-3 bg-slate-900/60 p-3.5 rounded-xl border border-slate-700/50">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Peak Security</h4>
                <p className="text-xs text-slate-400">Tamper-resistant locking & sensors</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-900/60 p-3.5 rounded-xl border border-slate-700/50">
              <div className="w-10 h-10 rounded-lg bg-brand-500/20 flex items-center justify-center text-brand-400 shrink-0">
                <Hammer className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">All-Weather Durability</h4>
                <p className="text-xs text-slate-400">Rust-proof Canadian climate steel</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-900/60 p-3.5 rounded-xl border border-slate-700/50">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Commercial Hardware</h4>
                <p className="text-xs text-slate-400">20,000+ cycle torsion springs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstallationStatement;
