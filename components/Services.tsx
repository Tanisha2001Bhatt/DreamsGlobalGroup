'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Globe2,
  UserCheck,
  Users,
  Search,
  Truck,
  CheckSquare,
  CalendarCheck,
  FileCheck,
  BarChart3,
  Briefcase,
  ShieldCheck,
  HardHat,
  Compass,
} from 'lucide-react';
import {
  HR_SUPPORT_INTRO,
  HR_SUPPORT_SERVICES,
  PROCESS_DISCLAIMER,
  RECRUITMENT_ADVISORY_5,
  RECRUITMENT_PROCESS_STEPS,
  RECRUITMENT_SERVICES_8,
} from '@/lib/shared-content';

const recruitmentIcons = [
  Globe2,
  UserCheck,
  HardHat,
  Search,
  Users,
  Truck,
  CheckSquare,
  CalendarCheck,
];

const hrSupportIcons = [FileCheck, BarChart3, Users, CalendarCheck, ShieldCheck];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200" ref={ref}>
      <div className="w-full px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <div className="text-xs font-montserrat font-bold tracking-[0.18em] uppercase text-[#243B93] mb-3">
            Services / Recruitment Capabilities
          </div>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl tracking-tight mb-4">
            Comprehensive Recruitment and Workforce Solutions
          </h2>
          <p className="text-[#475569] text-base sm:text-lg font-inter leading-relaxed text-left">
            We provide <strong>Overseas &amp; Local Recruitment</strong> for <strong>Blue-Collar &amp; White-Collar Roles</strong>, from individual vacancies to high-volume campaigns, aligned with the employer&apos;s workforce requirements. We also coordinate HR support services within the agreed scope.
          </p>
        </motion.div>

        {/* Group 1: 8 Recruitment Service Cards */}
        <div>
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <Briefcase size={18} className="text-[#243B93]" />
              <h3 className="font-montserrat font-bold text-lg sm:text-xl text-[#0F172A]">
                Overseas &amp; Local Recruitment
              </h3>
            </div>
            <span className="sm:hidden text-[11px] font-montserrat font-bold text-[#243B93]">
              Swipe &rarr;
            </span>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {RECRUITMENT_SERVICES_8.map((service, idx) => {
              const Icon = recruitmentIcons[idx % recruitmentIcons.length];
              return (
                <div
                  key={service.title}
                  className="min-w-[80vw] sm:min-w-0 snap-start bg-white border border-slate-200 rounded-xl p-6 hover:border-[#243B93]/40 hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-[#243B93]/10 text-[#243B93] flex items-center justify-center">
                        <Icon size={19} />
                      </div>
                      <span className="text-xs font-montserrat font-bold text-slate-400">
                        0{idx + 1}
                      </span>
                    </div>
                    <h4 className="font-montserrat font-bold text-[#0F172A] text-base mb-2">
                      {service.title}
                    </h4>
                    <p className="text-[#475569] text-xs sm:text-sm font-inter leading-relaxed text-left">
                      {service.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recruitment Advisory & Support Panel (Brochure Page 6) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
            <Compass size={19} className="text-[#243B93]" />
            <h3 className="font-montserrat font-bold text-lg sm:text-xl text-[#0F172A]">
              Recruitment Advisory &amp; Support
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {RECRUITMENT_ADVISORY_5.map((item) => (
              <div key={item.title} className="bg-[#F8FAFC] rounded-xl p-4 border border-slate-200/80">
                <h4 className="font-montserrat font-bold text-[#0F172A] text-sm mb-2 leading-snug">
                  {item.title}
                </h4>
                <p className="text-[#475569] text-xs font-inter leading-relaxed text-left">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Group 2: Coordinated HR Support (5 Exact Cards) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div className="flex items-center gap-3">
              <ShieldCheck size={18} className="text-[#C62828]" />
              <h3 className="font-montserrat font-bold text-lg sm:text-xl text-[#0F172A]">
                Coordinated HR Support
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#64748B] font-inter">{HR_SUPPORT_INTRO}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {HR_SUPPORT_SERVICES.map((item, idx) => {
              const Icon = hrSupportIcons[idx % hrSupportIcons.length];
              return (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 border-l-2 border-l-[#C62828] rounded-xl p-5 hover:shadow-sm transition-shadow"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#E53935]/10 text-[#C62828] flex items-center justify-center mb-3.5">
                    <Icon size={18} />
                  </div>
                  <h4 className="font-montserrat font-bold text-[#0F172A] text-sm mb-2 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-[#475569] text-xs font-inter leading-relaxed text-left">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Group 3: 10-Step Recruitment Process */}
        <div className="bg-[#0B1536] rounded-2xl p-7 sm:p-10 text-white">
          <div className="max-w-2xl mb-8">
            <div className="text-xs font-montserrat font-bold tracking-[0.18em] uppercase text-[#38BDF8] mb-2">
              Recruitment Methodology
            </div>
            <h3 className="font-montserrat font-extrabold text-2xl sm:text-3xl text-white mb-2">
              How Recruitment Works
            </h3>
            <p className="text-slate-300 text-sm font-inter">
              Clear coordination from the initial requirement to client feedback.
            </p>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-3 -mx-3 px-3 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-5 sm:gap-4">
            {RECRUITMENT_PROCESS_STEPS.map((s) => (
              <div
                key={s.step}
                className="min-w-[76vw] sm:min-w-0 snap-start bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-montserrat font-extrabold text-[#38BDF8] mb-2">
                    {s.step.padStart(2, '0')}
                  </div>
                  <h4 className="font-montserrat font-bold text-white text-sm mb-1.5 leading-snug">
                    {s.title}
                  </h4>
                  <p className="text-slate-300 text-xs font-inter leading-relaxed text-left">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-white/[0.06] border border-white/15 border-l-4 border-l-[#38BDF8] rounded-xl px-4 py-3.5 text-xs sm:text-sm font-inter italic text-slate-200 leading-relaxed">
            {PROCESS_DISCLAIMER}
          </div>
        </div>
      </div>
    </section>
  );
}
