'use client';

import { motion, useInView } from 'framer-motion';
import {
  PROCESS_DISCLAIMER,
  RECRUITMENT_PROCESS_STEPS,
} from '@/lib/shared-content';
import { useRef } from 'react';
import {
  Globe2, UserCheck, Users, Search, Truck, CheckSquare,
  FileCheck, CalendarCheck, BarChart3, Briefcase, HeartHandshake, ArrowRight
} from 'lucide-react';

const services = [
  {
    num: '1',
    title: 'Overseas Recruitment',
    desc: 'Recruitment of skilled, semi-skilled, unskilled and professional candidates from established overseas source markets.',
    icon: Globe2,
    color: '#243B93',
  },
  {
    num: '2',
    title: 'UAE Local Recruitment',
    desc: 'Sourcing candidates already available in the UAE for urgent, replacement and locally experienced workforce requirements.',
    icon: UserCheck,
    color: '#E53935',
  },
  {
    num: '3',
    title: 'Bulk Manpower Recruitment',
    desc: 'Structured recruitment campaigns for high-volume, multi-category and recurring manpower requirements.',
    icon: Users,
    color: '#0EA5E9',
  },
  {
    num: '4',
    title: 'White-Collar Recruitment',
    desc: 'Focused search and selection for engineers, supervisors, managers, administrators, accountants, healthcare professionals and ICT specialists.',
    icon: Search,
    color: '#243B93',
  },
  {
    num: '5',
    title: 'Project Mobilisation',
    desc: 'Recruitment planning and phased sourcing support aligned with project schedules, categories and required joining dates.',
    icon: Truck,
    color: '#E53935',
  },
  {
    num: '6',
    title: 'Candidate Screening and Shortlisting',
    desc: 'Assessment of experience, skills, availability, salary acceptance, document status and suitability against agreed criteria.',
    icon: CheckSquare,
    color: '#0EA5E9',
  },
  {
    num: '7',
    title: 'Interview and Trade-Test Coordination',
    desc: 'Organisation of online or in-person interviews, client recruitment drives, practical tests and technical assessments.',
    icon: CalendarCheck,
    color: '#243B93',
  },
  {
    num: '8',
    title: 'Visa & PRO Services Coordination',
    desc: 'Coordinate documentation for employment visa applications, renewals and cancellations, as applicable.',
    icon: FileCheck,
    color: '#E53935',
  },
  {
    num: '9',
    title: 'Payroll & Salary Processing Coordination',
    desc: 'Coordinate payroll inputs, salary processing and related employee records within the agreed scope.',
    icon: BarChart3,
    color: '#0EA5E9',
  },
  {
    num: '10',
    title: 'Manpower Supply & Temporary Staffing',
    desc: 'Coordinate additional personnel for temporary staffing, project work and changing workforce requirements.',
    icon: Users,
    color: '#243B93',
  },
  {
    num: '11',
    title: 'Employee Onboarding & Offboarding Support',
    desc: 'Assist with joining arrangements, employee documentation, handovers and exit coordination within the agreed scope.',
    icon: Briefcase,
    color: '#E53935',
  },
  {
    num: '12',
    title: 'Skills Assessment & Background Verification',
    desc: 'Arrange role-related skill tests and background checks within the agreed scope and applicable requirements.',
    icon: HeartHandshake,
    color: '#0EA5E9',
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="py-10 sm:py-14 bg-white" ref={ref}>
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-[#243B93]/8 text-[#243B93] text-xs font-montserrat font-semibold tracking-widest uppercase rounded-full mb-4 border border-[#243B93]/20">
            OUR SERVICES
          </span>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-4">
            Comprehensive Recruitment and Workforce Solutions
          </h2>
          <p className="text-[#64748B] text-base lg:text-lg max-w-3xl mx-auto font-inter leading-relaxed">
            From local and overseas blue-collar and white-collar recruitment to coordinated HR support services, Dreams Global provides practical solutions built around your workforce requirements.
          </p>
        </motion.div>

        {/* 12 Service Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {services.map((service, i) => {
            const isBlue = i % 2 === 0;
            const cardClass = isBlue
              ? 'group bg-[#F8FAFC] border border-gray-100 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#243B93]/30 hover:shadow-[0_8px_30px_rgba(36,59,147,0.12)] flex flex-col justify-between'
              : 'group bg-[#F8FAFC] border border-gray-100 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E53935]/30 hover:shadow-[0_8px_30px_rgba(229,57,53,0.12)] flex flex-col justify-between';
            
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className={cardClass}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                      style={{ backgroundColor: `${service.color}14` }}
                    >
                      <service.icon size={20} style={{ color: service.color }} />
                    </div>
                    <span className="text-xs font-montserrat font-bold text-gray-300 group-hover:text-[#243B93] transition-colors">
                      {service.num.padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-montserrat font-bold text-[#0F172A] text-base mb-2 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-[#64748B] text-xs sm:text-sm font-inter leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <div
                  className="mt-4 h-0.5 w-8 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: service.color }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Our Recruitment Process */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#243B93] rounded-3xl p-8 sm:p-12 text-white shadow-2xl"
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block px-4 py-1 bg-white/10 text-white/80 text-xs font-montserrat font-semibold tracking-widest uppercase rounded-full mb-3 border border-white/20">
              METHODOLOGY
            </span>
            <h3 className="font-montserrat font-extrabold text-2xl sm:text-3xl text-white mb-3">
              How Recruitment Works
            </h3>
            <p className="text-white/70 text-sm font-inter">
              Clear coordination from the initial requirement to client feedback.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {RECRUITMENT_PROCESS_STEPS.map((s, idx) => (
              <div
                key={s.step}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors duration-200 flex flex-col justify-between relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-8 h-8 rounded-lg bg-[#0EA5E9] text-white font-montserrat font-extrabold text-xs flex items-center justify-center">
                      {s.step.padStart(2, '0')}
                    </span>
                    {idx < RECRUITMENT_PROCESS_STEPS.length - 1 && (
                      <ArrowRight size={14} className="text-white/30 hidden lg:block" />
                    )}
                  </div>
                  <h4 className="font-montserrat font-bold text-white text-sm mb-2">
                    {s.title}
                  </h4>
                  <p className="text-white/65 text-xs font-inter leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-white/60 text-xs font-inter mt-6">
            {PROCESS_DISCLAIMER}
          </p>
        </motion.div>

      </div>
    </section>
  );
}
