'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { Users, Briefcase, ArrowRight, ShieldCheck, CheckCircle2, Download } from 'lucide-react';
import { BRAND } from '@/lib/shared-content';

export default function GroupStructure() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="group-structure" className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200" ref={ref}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <div className="text-xs font-montserrat font-bold tracking-[0.18em] uppercase text-[#243B93] mb-3">
            Corporate Structure
          </div>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl tracking-tight mb-4">
            Dreams Global Group
          </h2>
          <p className="text-[#475569] text-base sm:text-lg font-inter leading-relaxed">
            Dreams Global Group is a UAE-based business umbrella bringing together companies with a shared commitment to integrity, service excellence and long-term relationships. Our current focus is recruitment and coordinated HR support, with a forward-looking approach that allows for future diversification.
          </p>
        </motion.div>

        {/* Two Operating Divisions */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {/* Division 1: HR Consultancy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="bg-white rounded-2xl border border-slate-200 border-t-4 border-t-[#243B93] p-7 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-lg bg-[#243B93]/10 text-[#243B93] flex items-center justify-center flex-shrink-0">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    {/* <span className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-400">
                      Company 01
                    </span> */}
                    <h3 className="font-montserrat font-extrabold text-[#0F172A] text-xl leading-snug">
                      Dreams Global HR Consultancy
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-[#475569] text-sm font-inter leading-relaxed mb-5">
                Established in December 2018 in SAIF Zone, Sharjah, Dreams Global HR Consultancy provides <strong>Overseas &amp; Local Recruitment</strong> for <strong>Blue-Collar &amp; White-Collar Roles</strong>, together with coordinated HR support services. <strong>Dreams Global HR Consultancy is ISO 9001:2015 certified.</strong>
              </p>

              <ul className="space-y-2 mb-6 text-xs sm:text-sm text-[#334155] font-inter">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#243B93] flex-shrink-0" />
                  <span><strong>Overseas &amp; Local Recruitment</strong> for <strong>Blue-Collar &amp; White-Collar Roles</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#243B93] flex-shrink-0" />
                  <span>Coordinated HR support services</span>
                </li>
                <li className="flex items-center gap-2 font-semibold text-emerald-700">
                  <ShieldCheck size={15} className="text-emerald-600 flex-shrink-0" />
                  <span>Dreams Global HR Consultancy is ISO 9001:2015 certified</span>
                </li>
              </ul>
            </div>

            <a
              href="https://dreamsglobalhr.com"
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 bg-[#243B93] text-white font-montserrat font-bold text-xs sm:text-sm rounded-lg hover:bg-[#1a2d7a] transition-colors"
            >
              Visit HR Consultancy
              <ArrowRight size={15} />
            </a>
          </motion.div>

          {/* Division 2: Recruitment Agency */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="bg-white rounded-2xl border border-slate-200 border-t-4 border-t-[#C62828] p-7 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-lg bg-[#E53935]/10 text-[#C62828] flex items-center justify-center flex-shrink-0">
                    <Users size={20} />
                  </div>
                  <div>
                    {/* <span className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-400">
                      Company 02
                    </span> */}
                    <h3 className="font-montserrat font-extrabold text-[#0F172A] text-xl leading-snug">
                      Dreams Global Recruitment Agency
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-[#475569] text-sm font-inter leading-relaxed mb-5">
                Dreams Global Recruitment Agency provides <strong>Overseas &amp; Local Recruitment</strong> for <strong>Blue-Collar &amp; White-Collar Roles</strong> and covering professional, skilled, semi-skilled and unskilled personnel, together with coordinated HR support services.
              </p>

              <ul className="space-y-2 mb-6 text-xs sm:text-sm text-[#334155] font-inter">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#C62828] flex-shrink-0" />
                  <span>Individual vacancies &amp; bulk recruitment campaigns</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#C62828] flex-shrink-0" />
                  <span>Seven overseas sourcing markets &amp; UAE-based talent pool</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#C62828] flex-shrink-0" />
                  <span>Documentation, mobilisation &amp; coordinated HR support</span>
                </li>
              </ul>
            </div>

            <a
              href="https://dreamsglobalrecruitment.com"
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 bg-[#C62828] text-white font-montserrat font-bold text-xs sm:text-sm rounded-lg hover:bg-[#a91f1f] transition-colors"
            >
              Visit Recruitment Agency
              <ArrowRight size={15} />
            </a>
          </motion.div>
        </div>

        {/* Company Profile PDF Download */}
        <div className="mt-10 text-center">
          <a
            href={BRAND.brochurePdfHref}
            download="Dreams-Global-Company-Profile.pdf"
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-white border border-slate-300 text-[#0F172A] font-montserrat font-bold text-xs sm:text-sm rounded-lg hover:border-[#243B93] hover:text-[#243B93] transition-colors shadow-xs"
          >
            <Download size={16} />
            Download Company Profile (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
