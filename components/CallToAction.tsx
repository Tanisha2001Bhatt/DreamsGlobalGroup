'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Phone } from 'lucide-react';

export default function CallToAction() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-10 sm:py-14 bg-white" ref={ref}>
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative bg-gradient-to-br from-[#243B93] via-[#1a2d7a] to-[#0F172A] rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0EA5E9]/10 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          {/* Content */}
          <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 border border-white/20 rounded-full mb-6"
            >
              <span className="w-2 h-2 bg-[#0EA5E9] rounded-full animate-pulse" />
              <span className="text-white/90 text-xs font-montserrat font-bold tracking-widest uppercase">
                READY TO PARTNER?
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-montserrat font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl mb-6 max-w-4xl mx-auto leading-tight"
            >
              Partner With a Recruitment Group That Understands Your Workforce
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-white/80 text-base sm:text-lg max-w-3xl mx-auto mb-10 font-inter leading-relaxed"
            >
              Share your job categories, required numbers, location and target joining date. Our team will review the requirement and recommend a practical sourcing and recruitment approach.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4 justify-center mb-10"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#E53935] text-white font-montserrat font-bold text-sm rounded-xl hover:bg-[#c62828] transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
              >
                Discuss Your Requirements
                <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#243B93] font-montserrat font-bold text-sm rounded-xl hover:bg-gray-50 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
              >
                <Phone size={16} />
                Contact Us
              </a>
            </motion.div>

            {/* Trust Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="pt-6 border-t border-white/10 flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-xs text-white/70 font-montserrat font-medium"
            >
              <span>10,000+ Placements</span>
              <span>•</span>
              <span>Since 2018</span>
              <span>•</span>
              <span>Multi-Country Sourcing</span>
              <span>•</span>
              <span>UAE-Based Coordination</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
