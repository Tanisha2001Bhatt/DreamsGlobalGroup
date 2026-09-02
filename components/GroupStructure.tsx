'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { Users, Briefcase, ArrowRight, Building2 } from 'lucide-react';

export default function GroupStructure() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.2 });

  return (
    <section id="group-structure" className="py-16 sm:py-24 bg-[#F8FAFC]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header - 100% PDF Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 bg-[#243B93]/8 text-[#243B93] text-xs font-montserrat font-bold tracking-widest uppercase rounded-full mb-4 border border-[#243B93]/20">
            CORPORATE STRUCTURE
          </span>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-4">
            The Dreams Global Group
          </h2>
          <p className="text-[#64748B] text-base lg:text-lg max-w-3xl mx-auto font-inter leading-relaxed">
            Dreams Global Group brings together specialised recruitment and HR consultancy capabilities through UAE-based business operations in Sharjah, Abu Dhabi and Dubai. Our Group supports employers with overseas and local recruitment, bulk manpower solutions, professional search and practical HR consultancy across diverse industries.
          </p>
        </motion.div>

        {/* Org Chart Structure - Symmetrical Tree Diagram */}
        <div className="flex flex-col items-center w-full max-w-4xl mx-auto">

          {/* Main Parent Group Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-full max-w-lg"
          >
            <div className="bg-gradient-to-br from-[#243B93] via-[#1a2d7a] to-[#0F172A] text-white rounded-3xl p-6 sm:p-7 text-center shadow-xl relative overflow-hidden border border-white/10">
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-white/20 shadow-inner">
                  <Building2 size={24} className="text-white" />
                </div>
                <h3 className="font-montserrat font-extrabold text-2xl sm:text-3xl mb-1 text-white">
                  Dreams Global Group
                </h3>
                <p className="text-gray-200 text-xs sm:text-sm font-inter mb-4 max-w-md mx-auto font-medium">
                  UAE-Based Recruitment and HR Solutions Group
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/15 border border-white/20 rounded-full text-[11px] font-montserrat font-bold text-white shadow-sm">
                  Established in 2018 | United Arab Emirates
                </div>
              </div>
            </div>
          </motion.div>

          {/* Connector Lines */}
          <div className="hidden md:flex flex-col items-center w-full">
            <div className="w-0.5 h-7 bg-[#243B93]/30" />
            
            <div className="w-1/2 flex items-center relative">
              <div className="w-full h-0.5 bg-[#243B93]/30" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#243B93] border-2 border-white shadow-sm absolute left-1/2 -translate-x-1/2" />
            </div>
            
            <div className="w-1/2 flex justify-between">
              <div className="w-0.5 h-7 bg-[#243B93]/30" />
              <div className="w-0.5 h-7 bg-[#243B93]/30" />
            </div>
          </div>
          <div className="md:hidden w-0.5 h-6 bg-[#243B93]/30 mx-auto" />

          {/* 2 Company Division Cards */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 w-full">

            {/* Company Card 1 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex"
            >
              <div className="group bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 w-full flex flex-col justify-between relative overflow-hidden">

                <div>
                  {/* Card Header Row (Icon + Title Side-by-Side) */}
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-12 h-12 bg-[#243B93]/8 border border-[#243B93]/20 rounded-2xl flex items-center justify-center text-[#243B93] flex-shrink-0">
                      <Briefcase size={22} />
                    </div>
                    <div>
                      <h3 className="font-montserrat font-extrabold text-[#0F172A] text-lg sm:text-xl group-hover:text-[#243B93] transition-colors leading-snug">
                        Dreams Global HR Consultancy
                      </h3>
                      <div className="text-[#243B93] text-xs font-montserrat font-bold mt-0.5">
                        HR Consultancy and Workforce Advisory
                      </div>
                    </div>
                  </div>

                  <p className="text-[#64748B] text-xs sm:text-sm font-inter leading-relaxed mb-6 font-normal">
                    Established in Sharjah in December 2018, Dreams Global HR Consultancy provides professional HR consultancy, workforce planning and recruitment-related advisory services. The consultancy also has an Abu Dhabi business operation licensed for Human Resources Consultancy.
                  </p>
                </div>

                <Link
                  href="/hr-consultancy"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 bg-[#243B93] text-white font-montserrat font-extrabold text-xs sm:text-sm rounded-xl hover:bg-[#1a2d7a] transition-all duration-200 shadow-md group-hover:shadow-lg mt-auto"
                >
                  Visit HR Consultancy
                  <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>

            {/* Company Card 2 */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex"
            >
              <div className="group bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 w-full flex flex-col justify-between relative overflow-hidden">

                <div>
                  {/* Card Header Row (Icon + Title Side-by-Side) */}
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-12 h-12 bg-[#E53935]/8 border border-[#E53935]/20 rounded-2xl flex items-center justify-center text-[#E53935] flex-shrink-0">
                      <Users size={22} />
                    </div>
                    <div>
                      <h3 className="font-montserrat font-extrabold text-[#0F172A] text-lg sm:text-xl group-hover:text-[#E53935] transition-colors leading-snug">
                        Dreams Global Recruitment Agency
                      </h3>
                      <div className="text-[#E53935] text-xs font-montserrat font-bold mt-0.5">
                        Overseas, Local and Professional Recruitment
                      </div>
                    </div>
                  </div>

                  <p className="text-[#64748B] text-xs sm:text-sm font-inter leading-relaxed mb-6 font-normal">
                    Based in Dubai, Dreams Global Recruitment Agency specialises in blue-collar recruitment, bulk manpower requirements, local recruitment and specialised white-collar search. We connect employers with skilled, semi-skilled, unskilled and professional candidates through established sourcing networks.
                  </p>
                </div>

                <Link
                  href="/recruitment-agency"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 bg-[#E53935] text-white font-montserrat font-extrabold text-xs sm:text-sm rounded-xl hover:bg-[#c62828] transition-all duration-200 shadow-md group-hover:shadow-lg mt-auto"
                >
                  Visit Recruitment Agency
                  <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
