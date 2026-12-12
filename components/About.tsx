'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle2, ShieldCheck, Target, Eye, ArrowRight } from 'lucide-react';

import {
  CORE_VALUES,
  MISSION_TEXT,
  VISION_TEXT,
} from '@/lib/shared-content';

const strengths = [
  'Local and overseas recruitment for blue-collar and white-collar roles',
  'Covering professional, skilled, semi-skilled and unskilled personnel',
  'Sourcing across India, Nepal, Pakistan, Bangladesh, Sri Lanka, Uganda and Ghana',
  'UAE local recruitment for immediately available and locally experienced candidates',
  'Coordinated HR support services including Visa & PRO, payroll and onboarding',
  'Direct involvement of senior management in key client assignments',
  'ISO 9001:2015 certified quality management system for Dreams Global HR Consultancy',
];

export default function About() {
  const ref = useRef(null);
  const coreValuesRef = useRef(null);

  // All About section animations trigger ONCE when user scrolls into view
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const coreValuesInView = useInView(coreValuesRef, { once: true, amount: 0.2 });

  return (
    <section id="about" className="py-10 sm:py-14 bg-[#F8FAFC]" ref={ref}>
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-[#243B93]/8 text-[#243B93] text-xs font-montserrat font-bold tracking-widest uppercase rounded-full mb-4 border border-[#243B93]/20">
            ABOUT DREAMS GLOBAL GROUP
          </span>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-4">
            A Trusted Partner in Workforce Recruitment
          </h2>
        </motion.div>

        {/* Story & Strengths Row */}
        <div className="grid lg:grid-cols-2 gap-10 items-stretch mb-16">

          {/* Story & Background */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <p className="text-[#0F172A] font-inter text-base sm:text-lg font-semibold leading-relaxed">
                Based in the United Arab Emirates, Dreams Global Group brings together two businesses with a shared approach to recruitment and HR support. Both provide local and overseas recruitment for blue-collar and white-collar roles, covering professional, skilled, semi-skilled and unskilled personnel.
              </p>
              <p className="text-[#64748B] font-inter text-sm sm:text-base leading-relaxed">
                We take time to understand the role, the workplace and the people involved. We communicate agreed requirements clearly and stay involved through the stages we coordinate—from candidate sourcing and pre-selection to interviews, documentation, deployment and follow-up support.
              </p>
              <p className="text-[#64748B] font-inter text-sm sm:text-base leading-relaxed">
                We recruit locally in the UAE and internationally from India, Nepal, Pakistan, Bangladesh, Sri Lanka, Uganda and Ghana, supported by country-level networks, local recruitment partners, databases, referrals and targeted sourcing campaigns.
              </p>
            </div>
          </motion.div>

          {/* Strengths Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-white rounded-3xl p-7 sm:p-8 shadow-md border border-slate-200/90 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 bg-[#243B93]/8 border border-[#243B93]/20 rounded-2xl flex items-center justify-center text-[#243B93] flex-shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="font-montserrat font-extrabold text-[#0F172A] text-xl sm:text-2xl">
                  Our Strengths
                </h3>
              </div>
              <div className="space-y-3.5">
                {strengths.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#243B93] flex-shrink-0 mt-0.5" />
                    <span className="text-[#374151] text-xs sm:text-sm font-inter leading-snug font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Vision & Mission Showcase — Senior Executive Bento Cards */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16 items-stretch">

          {/* Our Vision Card (5 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex"
          >
            <div className="bg-gradient-to-br from-[#0B1536] via-[#1a2d7a] to-[#243B93] text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-white/10 flex flex-col justify-between relative overflow-hidden w-full">

              {/* Background ambient lighting */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#38BDF8]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center gap-3.5 mb-8">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center justify-center text-[#38BDF8] shadow-inner">
                    <Eye size={28} />
                  </div>
                  <div>
                    <span className="text-[11px] font-montserrat font-bold tracking-widest uppercase text-[#38BDF8]">
                      STRATEGIC PURPOSE
                    </span>
                    <h3 className="font-montserrat font-extrabold text-white text-2xl sm:text-3xl leading-tight">
                      Our Vision
                    </h3>
                  </div>
                </div>

                <blockquote className="text-gray-100 text-base sm:text-lg font-inter leading-relaxed font-normal mb-8 relative">
                  &ldquo;{VISION_TEXT}&rdquo;
                </blockquote>
              </div>

              <div className="relative z-10 pt-6 border-t border-white/15 flex items-center gap-3 text-xs font-montserrat font-bold text-white/90">
                <div className="w-2 h-2 rounded-full bg-[#38BDF8] animate-ping" />
                <span>Dependable International Workforce Solutions Group</span>
              </div>
            </div>
          </motion.div>

          {/* Our Mission Card (7 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-7 flex"
          >
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 w-full flex flex-col justify-between relative">
              <div>
                <div className="flex items-center gap-3.5 mb-8">
                  <div className="w-14 h-14 bg-[#E53935]/8 border border-[#E53935]/20 rounded-2xl flex items-center justify-center text-[#E53935] flex-shrink-0">
                    <Target size={28} />
                  </div>
                  <div>
                    <span className="text-[11px] font-montserrat font-bold tracking-widest uppercase text-[#E53935]">
                      OPERATIONAL COMMITMENTS
                    </span>
                    <h3 className="font-montserrat font-extrabold text-[#0F172A] text-2xl sm:text-3xl leading-tight">
                      Our Mission
                    </h3>
                  </div>
                </div>

                <p className="text-[#475569] text-sm sm:text-base font-inter leading-relaxed font-medium">
                  {MISSION_TEXT}
                </p>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Core Values */}
        <div ref={coreValuesRef}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={coreValuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-14"
          >
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1.5 bg-[#243B93]/8 text-[#243B93] text-xs font-montserrat font-bold tracking-widest uppercase rounded-full mb-3 border border-[#243B93]/20">
                GUIDING PRINCIPLES
              </span>
              <h3 className="font-montserrat font-extrabold text-[#0F172A] text-2xl sm:text-3xl lg:text-4xl">
                Our Core Values
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CORE_VALUES.map((val, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-7 border border-slate-200/90 shadow-sm hover:border-[#243B93]/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between">
                  <div>
                    <h4 className="font-montserrat font-bold text-[#243B93] text-lg mb-2 flex items-center justify-between">
                      <span>{val.title}</span>
                      <span className="text-xs font-montserrat font-semibold text-[#243B93]/40">0{idx + 1}</span>
                    </h4>
                    <p className="text-[#64748B] text-xs sm:text-sm font-inter leading-relaxed font-normal">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Action CTA Button */}
        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#243B93] text-white font-montserrat font-extrabold text-sm rounded-xl hover:bg-[#1a2d7a] transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Get in Touch
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
