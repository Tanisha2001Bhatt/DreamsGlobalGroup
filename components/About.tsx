'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle2, ShieldCheck, Target, Eye, ArrowRight } from 'lucide-react';

const strengths = [
  'Blue-collar recruitment for skilled, semi-skilled and unskilled roles',
  'Overseas sourcing across established South Asian and African recruitment markets',
  'UAE local recruitment for immediately available and locally experienced candidates',
  'Bulk recruitment and project mobilisation across multiple job categories',
  'Specialised white-collar search for technical, administrative and managerial appointments',
  'Direct involvement of senior management in important assignments',
  'ISO 9001:2015 certified quality management system for HR consultancy',
];

const missionPoints = [
  'To connect employers with suitable professional, skilled, semi-skilled and unskilled talent through strong local and international sourcing networks.',
  'To deliver recruitment services with clarity, responsiveness, accountability and respect for agreed requirements.',
  'To provide scalable workforce solutions aligned with operational priorities and project schedules.',
  'To communicate job terms and recruitment requirements transparently to candidates and sourcing partners.',
  'To build long-term relationships by remaining dependable before, during and after selection.',
];

const coreValues = [
  { title: 'Integrity', desc: 'We communicate honestly, honour responsible commitments and uphold professional ethics.' },
  { title: 'Respect', desc: 'We treat clients, candidates, partners and colleagues with fairness and dignity.' },
  { title: 'Responsibility', desc: 'We take ownership of our work and understand the effect recruitment decisions have on businesses and families.' },
  { title: 'Collaboration', desc: 'We work closely with employers and sourcing partners because successful recruitment depends on accurate information and coordinated action.' },
  { title: 'Excellence', desc: 'We continually improve our methods, communication and quality controls.' },
  { title: 'Resilience', desc: 'We remain practical, persistent and solution-focused when requirements or market conditions change.' },
];

export default function About() {
  const ref = useRef(null);
  const coreValuesRef = useRef(null);

  // All About section animations trigger ONCE when user scrolls into view
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const coreValuesInView = useInView(coreValuesRef, { once: true, amount: 0.2 });

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#F8FAFC]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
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
                Dreams Global Group is a UAE-based recruitment and HR services group supporting organisations with reliable access to blue-collar, technical, support and professional talent. Our principal strength lies in overseas and local blue-collar recruitment, including multi-category and large-volume manpower requirements. We also undertake specialised white-collar recruitment and provide HR consultancy services through the relevant Dreams Global business operation.
              </p>
              <p className="text-[#64748B] font-inter text-sm sm:text-base leading-relaxed">
                Our journey began on 18 December 2018 with the establishment of Dreams Global HR Consultancy in Sharjah. The Group subsequently expanded its presence to Abu Dhabi and Dubai, strengthening our ability to support employers with recruitment, search and HR consultancy requirements across the UAE and wider GCC.
              </p>
              <p className="text-[#64748B] font-inter text-sm sm:text-base leading-relaxed">
                We recruit from India, Nepal, Pakistan, Bangladesh, Ghana and Uganda, supported by country-level networks, local recruitment partners, databases, referrals and targeted sourcing campaigns. Our teams understand that successful recruitment requires more than forwarding CVs. It requires clear job information, careful screening, practical timelines, coordinated interviews, accurate documentation and continued communication until joining.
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
                  &ldquo;To be recognised as a dependable international recruitment and human resource solutions group that helps organisations build capable workforces while creating responsible employment opportunities across communities and countries.&rdquo;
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

                <div className="space-y-4">
                  {missionPoints.map((mp, idx) => (
                    <div key={idx} className="flex items-start gap-4 group">
                      <div className="w-7 h-7 bg-[#E53935]/10 border border-[#E53935]/20 text-[#E53935] font-montserrat font-extrabold text-xs flex items-center justify-center rounded-xl flex-shrink-0 mt-0.5 group-hover:bg-[#E53935] group-hover:text-white transition-colors duration-200">
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <p className="text-[#475569] text-xs sm:text-sm font-inter leading-relaxed font-medium pt-0.5">
                        {mp}
                      </p>
                    </div>
                  ))}
                </div>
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
              {coreValues.map((val, idx) => (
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
