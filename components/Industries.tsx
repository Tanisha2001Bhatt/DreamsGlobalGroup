'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronDown, ArrowRight, Building2 } from 'lucide-react';
import { INDUSTRIES_25 } from '@/lib/shared-content';

export default function Industries() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="industries" className="py-10 sm:py-14 bg-[#F8FAFC]" ref={ref}>
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-[#243B93]/8 text-[#243B93] text-xs font-montserrat font-semibold tracking-widest uppercase rounded-full mb-4 border border-[#243B93]/20">
            25 INDUSTRY SECTORS
          </span>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-4">
            Industries We Serve
          </h2>
          <p className="text-[#64748B] text-base lg:text-lg max-w-3xl mx-auto font-inter leading-relaxed">
            Explore the sectors we serve and examples of the roles we recruit for across blue-collar, technical and white-collar categories.
          </p>
        </motion.div>

        {/* 25 Industry Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {INDUSTRIES_25.map((ind, i) => {
            const isOpen = openId === ind.id;
            const accent = i % 3 === 0 ? '#243B93' : i % 3 === 1 ? '#E53935' : '#0EA5E9';

            return (
              <motion.div
                key={ind.id}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: Math.min(i * 0.02, 0.3) }}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:border-[#243B93]/35 hover:shadow-md transition-all duration-200 p-5"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : ind.id)}
                  className="w-full text-left flex items-center justify-between gap-3 sm:cursor-default"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-montserrat font-extrabold"
                      style={{ backgroundColor: `${accent}14`, color: accent }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3 className="font-montserrat font-bold text-[#0F172A] text-sm sm:text-base leading-snug">
                      {ind.title}
                    </h3>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`sm:hidden text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#243B93]' : ''
                    }`}
                  />
                </button>

                <p
                  className={`mt-3 text-xs sm:text-sm text-[#64748B] font-inter leading-relaxed ${
                    isOpen ? 'block' : 'hidden sm:block'
                  }`}
                >
                  {ind.rolesSummary}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Industry Section Button */}
        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#243B93] text-white font-montserrat font-bold text-sm rounded-xl hover:bg-[#1a2d7a] transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Building2 size={16} />
            Discuss Your Requirements
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
