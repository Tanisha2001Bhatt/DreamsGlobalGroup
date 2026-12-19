'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Phone } from 'lucide-react';

export default function CallToAction() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-12 sm:py-16 bg-white" ref={ref}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="relative rounded-2xl overflow-hidden bg-[#0B1536] text-white shadow-xl"
        >
          {/* Approved Brochure Corporate Team Photography + Deep Navy Scrim */}
          <div className="absolute inset-0 pointer-events-none">
            <img
              src="/images/hr-consultancy-hero.jpg"
              alt="Dreams Global corporate and recruitment team"
              className="w-full h-full object-cover object-top opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1536]/90 via-[#0B1536]/75 to-[#0B1536]/90" />
          </div>

          {/* Content */}
          <div className="relative z-10 px-6 py-12 sm:px-14 sm:py-16 text-center">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#38BDF8] text-[11px] font-montserrat font-bold tracking-[0.18em] uppercase mb-5">
              READY TO PARTNER?
            </div>

            <h2 className="font-montserrat font-extrabold text-white text-2xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight max-w-3xl mx-auto mb-4">
              Partner With a Recruitment Group That Understands Your Workforce
            </h2>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 font-inter leading-relaxed">
              Share your job categories, required numbers, location and target joining date. Our team will review the requirement and recommend a practical sourcing and recruitment approach.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 mb-10">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C62828] hover:bg-[#a91f1f] text-white font-montserrat font-bold text-sm rounded-xl shadow-md transition-colors"
              >
                Discuss Your Requirements
                <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white hover:bg-slate-100 text-[#0B1536] font-montserrat font-bold text-sm rounded-xl shadow-sm transition-colors"
              >
                <Phone size={15} className="text-[#243B93]" />
                Contact Us
              </a>
            </div>

            {/* Clean Divided Trust Strip */}
            <div className="pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto text-xs font-montserrat font-semibold text-slate-200">
              <div>25 Industries</div>
              <div>Since 2018</div>
              <div>7 Sourcing Markets</div>
              <div>UAE-Based Coordination</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
