'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  Target,
  Eye,
  ArrowRight,
  HeartHandshake,
  Award,
  ClipboardCheck,
  Users,
  TrendingUp,
} from 'lucide-react';
import { CORE_VALUES, MISSION_TEXT, VISION_TEXT } from '@/lib/shared-content';

const CORE_VALUE_ICONS = [
  ShieldCheck,
  HeartHandshake,
  Award,
  ClipboardCheck,
  Users,
  TrendingUp,
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="about" className="py-12 sm:py-16 bg-white border-b border-slate-200" ref={ref}>
      <div className="w-full px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <div className="text-xs font-montserrat font-bold tracking-[0.18em] uppercase text-[#243B93] mb-3">
            About Dreams Global Group
          </div>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl tracking-tight mb-4">
            A Trusted Partner in Workforce Recruitment
          </h2>
        </motion.div>

        {/* Narrative + Strengths */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4 text-left">
            <p className="text-[#0F172A] font-inter text-base sm:text-lg font-semibold leading-relaxed">
              Based in the United Arab Emirates, Dreams Global Group brings together two businesses with a shared approach to <strong>Overseas &amp; Local Recruitment</strong> for <strong>Blue-Collar &amp; White-Collar Roles</strong> and coordinated HR support.
            </p>
            <p className="text-[#475569] font-inter text-sm sm:text-base leading-relaxed">
              Our original business, Dreams Global HR Consultancy, was established in December 2018 in SAIF Zone, Sharjah. We take time to understand the role, the workplace and the people involved. Our team coordinates candidate sourcing, screening, shortlisting and interviews, with documentation, mobilisation, deployment and follow-up support as applicable to each assignment.
            </p>
            <p className="text-[#475569] font-inter text-sm sm:text-base leading-relaxed">
              We source candidates from <strong>India, Nepal, Pakistan, Bangladesh, Sri Lanka, Uganda and Ghana</strong>, complemented by our UAE-based talent pool. We support UAE and other GCC employers and welcome enquiries from other international markets.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F8FAFC] rounded-2xl p-6 sm:p-8 border border-slate-200">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-200">
              <div className="w-10 h-10 bg-[#243B93] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                <ShieldCheck size={20} />
              </div>
              <h3 className="font-montserrat font-extrabold text-[#0F172A] text-lg">
                Our Strengths
              </h3>
            </div>
            <ul className="space-y-3 text-left">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#243B93] flex-shrink-0 mt-0.5" />
                <span className="text-[#334155] text-xs sm:text-sm font-inter leading-snug">
                  <strong>Overseas &amp; Local Recruitment</strong> for <strong>Blue-Collar &amp; White-Collar Roles</strong>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#243B93] flex-shrink-0 mt-0.5" />
                <span className="text-[#334155] text-xs sm:text-sm font-inter leading-snug">
                  Professional, skilled, semi-skilled and unskilled personnel across 25 industries
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#243B93] flex-shrink-0 mt-0.5" />
                <span className="text-[#334155] text-xs sm:text-sm font-inter leading-snug">
                  Seven overseas sourcing markets and a UAE-based talent pool
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#243B93] flex-shrink-0 mt-0.5" />
                <span className="text-[#334155] text-xs sm:text-sm font-inter leading-snug">
                  Individual vacancies, specialist positions and bulk recruitment campaigns
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#243B93] flex-shrink-0 mt-0.5" />
                <span className="text-[#334155] text-xs sm:text-sm font-inter leading-snug">
                  Direct management involvement and coordinated HR support
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#243B93] flex-shrink-0 mt-0.5" />
                <span className="text-[#334155] text-xs sm:text-sm font-inter leading-snug font-semibold">
                  Dreams Global HR Consultancy is ISO 9001:2015 certified.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-[#0B1536] text-white rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-white/10 border border-white/15 rounded-lg flex items-center justify-center text-[#38BDF8]">
                  <Eye size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-montserrat font-bold tracking-widest uppercase text-[#38BDF8]">
                    Strategic Purpose
                  </span>
                  <h3 className="font-montserrat font-extrabold text-white text-xl sm:text-2xl">
                    Our Vision
                  </h3>
                </div>
              </div>
              <blockquote className="text-slate-200 text-base font-inter leading-relaxed text-left">
                {VISION_TEXT}
              </blockquote>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F8FAFC] rounded-2xl p-7 sm:p-9 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-[#E53935]/10 border border-[#E53935]/20 rounded-lg flex items-center justify-center text-[#C62828]">
                  <Target size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-montserrat font-bold tracking-widest uppercase text-[#C62828]">
                    Operational Commitment
                  </span>
                  <h3 className="font-montserrat font-extrabold text-[#0F172A] text-xl sm:text-2xl">
                    Our Mission
                  </h3>
                </div>
              </div>
              <p className="text-[#334155] text-sm sm:text-base font-inter leading-relaxed text-left">
                {MISSION_TEXT}
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-montserrat font-bold tracking-[0.18em] uppercase text-[#243B93] mb-2">
                Guiding Principles
              </div>
              <h3 className="font-montserrat font-extrabold text-[#0F172A] text-2xl sm:text-3xl tracking-tight">
                Our Core Values
              </h3>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-montserrat font-bold text-[#243B93] hover:text-[#1a2d7a] transition-colors"
            >
              Discuss Your Requirements
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_VALUES.map((val, idx) => {
              const Icon = CORE_VALUE_ICONS[idx % CORE_VALUE_ICONS.length];
              return (
                <div
                  key={val.title}
                  className="bg-[#F8FAFC] rounded-xl p-6 border border-slate-200 hover:border-[#243B93]/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#243B93]/10 text-[#243B93] flex items-center justify-center shrink-0">
                        <Icon size={19} aria-hidden="true" />
                      </div>
                      <h4 className="font-montserrat font-bold text-[#0F172A] text-base">
                        {val.title}
                      </h4>
                    </div>
                    <span className="text-xs font-montserrat font-bold text-[#243B93]/60">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-[#475569] text-xs sm:text-sm font-inter leading-relaxed text-left">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
