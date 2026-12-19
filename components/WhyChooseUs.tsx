'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Users,
  Globe2,
  Layers,
  Brain,
  UserCheck,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Award,
  Handshake,
  HeartHandshake,
} from 'lucide-react';
import { BRAND, WHY_CHOOSE_11 } from '@/lib/shared-content';

const benefitIcons = [
  Globe2,
  Users,
  Layers,
  Rocket,
  Brain,
  UserCheck,
  HeartHandshake,
  Award,
  MessageSquare,
  ShieldCheck,
  Handshake,
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="why-choose-us" className="py-12 sm:py-16 bg-white border-b border-slate-200" ref={ref}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mb-12"
        >
          <div className="text-xs font-montserrat font-bold tracking-[0.18em] uppercase text-[#243B93] mb-3">
            Why Choose Us
          </div>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl tracking-tight mb-4">
            Why Choose Dreams Global?
          </h2>
          <p className="text-[#475569] text-base sm:text-lg font-inter leading-relaxed text-left">
            We combine industry knowledge, recruitment experience and a practical understanding of employers&apos; operational needs to provide dependable recruitment and HR support.
          </p>
        </motion.div>

        <div className="flex items-center justify-between sm:hidden mb-3">
          <span className="text-[11px] font-montserrat font-bold text-[#243B93] uppercase tracking-wider">
            11 Key Strengths
          </span>
          <span className="text-[11px] font-montserrat font-bold text-[#243B93]">
            Swipe &rarr;
          </span>
        </div>
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-8 sm:gap-y-7 mb-10">
          {WHY_CHOOSE_11.map((b, idx) => {
            const Icon = benefitIcons[idx % benefitIcons.length];
            return (
              <div key={b.title} className="min-w-[80vw] sm:min-w-0 snap-start flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 sm:p-0 sm:rounded-none sm:bg-transparent sm:border-0 sm:pb-6 sm:border-b sm:border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] border border-slate-200 text-[#243B93] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="font-montserrat font-bold text-[#0F172A] text-sm sm:text-base mb-1.5">
                    {b.title}
                  </h3>
                  <p className="text-[#475569] text-xs sm:text-sm font-inter leading-relaxed text-left">
                    {b.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-[#F8FAFC] border-l-4 border-[#243B93] rounded-r-lg px-5 py-3.5 text-sm font-montserrat font-bold text-[#0F172A]">
          {BRAND.isoLine}
        </div>
      </div>
    </section>
  );
}
