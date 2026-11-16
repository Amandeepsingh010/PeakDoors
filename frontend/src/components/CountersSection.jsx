import React, { useState, useEffect, useRef } from 'react';
import { Users, Award, CheckCircle, Sparkles } from 'lucide-react';

const CounterItem = ({ target, suffix = '', label, icon: Icon, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const stepTime = 20; // 50 updates per sec
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <div className="relative group bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 sm:p-8 text-center transition-all duration-300 hover:border-brand-500/50 hover:bg-slate-800/80 hover:-translate-y-1">
      {/* Icon */}
      <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center text-white mb-4 shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform">
        <Icon className="w-7 h-7" />
      </div>

      {/* Number */}
      <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-2">
        {count.toLocaleString()}
        <span className="text-brand-400 font-extrabold">{suffix}</span>
      </div>

      {/* Label */}
      <p className="text-slate-300 text-sm sm:text-base font-semibold tracking-wide uppercase">
        {label}
      </p>

      {/* Subtle indicator bar */}
      <div className="mt-4 mx-auto w-12 h-1 rounded-full bg-slate-800 group-hover:w-20 group-hover:bg-brand-500 transition-all duration-300" />
    </div>
  );
};

const CountersSection = () => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // Only animate once
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 bg-slate-950 text-white relative overflow-hidden"
    >
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-brand-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Proven Excellence In Motion</span>
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black font-heading text-white tracking-tight">
            Our Performance in Real Numbers
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Decades of dedicated field work, thousands of residential homeowners, and leading commercial facilities trust Peakdoors.
          </p>
        </div>

        {/* 3 Animated Number Counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {/* Counter 1: Satisfied Clients */}
          <CounterItem
            target={3850}
            suffix="+"
            label="Satisfied Clients"
            icon={Users}
            inView={inView}
          />

          {/* Counter 2: Years of Experience */}
          <CounterItem
            target={18}
            suffix="+"
            label="Years of Experience"
            icon={Award}
            inView={inView}
          />

          {/* Counter 3: Completed Projects */}
          <CounterItem
            target={5200}
            suffix="+"
            label="Completed Projects"
            icon={CheckCircle}
            inView={inView}
          />
        </div>
      </div>
    </section>
  );
};

export default CountersSection;
