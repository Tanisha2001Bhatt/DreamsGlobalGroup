'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Users, Globe2, Layers, Brain, UserCheck, MessageSquare, Rocket, ShieldCheck, Award, Handshake, HeartHandshake
} from 'lucide-react';

const benefits = [
  {
    icon: Users,
    title: 'Blue-Collar & White-Collar Recruitment',
    desc: 'Practical understanding of professional, skilled, semi-skilled and unskilled workforce requirements across 25 industry sectors.',
    color: '#243B93',
  },
  {
    icon: Globe2,
    title: 'Local & Overseas Sourcing Network',
    desc: 'Sourcing candidates locally in the UAE and internationally across 7 markets: India, Nepal, Pakistan, Bangladesh, Sri Lanka, Uganda and Ghana.',
    color: '#E53935',
  },
  {
    icon: Layers,
    title: 'Bulk Recruitment Capability',
    desc: 'Structured sourcing, screening and interview campaigns for multi-category and large-volume manpower requirements.',
    color: '#0EA5E9',
  },
  {
    icon: Brain,
    title: 'Industry Understanding',
    desc: 'Recruitment aligned with the work environment, trade, experience, skill level and employer\'s actual operating needs.',
    color: '#243B93',
  },
  {
    icon: UserCheck,
    title: 'Direct Management Involvement',
    desc: 'Senior management remains involved in important requirements, commercial discussions and assignment progress.',
    color: '#E53935',
  },
  {
    icon: MessageSquare,
    title: 'Transparent Communication',
    desc: 'Clear discussion of market availability, candidate response, salary competitiveness, documentation and achievable timelines.',
    color: '#0EA5E9',
  },
  {
    icon: Rocket,
    title: 'Fast and Practical Mobilisation Planning',
    desc: 'Sourcing and selection plans structured around the employer\'s required categories, priorities and joining schedule.',
    color: '#243B93',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance Awareness',
    desc: 'Recruitment activity coordinated with attention to relevant UAE requirements and source-country recruitment procedures.',
    color: '#E53935',
  },
  {
    icon: Award,
    title: 'Quality Management',
    desc: 'Dreams Global HR Consultancy is ISO 9001:2015 certified for its quality management system.',
    color: '#0EA5E9',
  },
  {
    icon: Handshake,
    title: 'Long-Term Client Relationships',
    desc: 'Our aim is to understand recurring workforce needs and remain dependable beyond a single recruitment assignment.',
    color: '#243B93',
  },
  {
    icon: HeartHandshake,
    title: 'Ethical Candidate Engagement',
    desc: 'Candidates receive clear communication about the role, remuneration, working conditions and recruitment process.',
    color: '#E53935',
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="why-choose-us" className="py-10 sm:py-14 bg-white" ref={ref}>
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-[#243B93]/8 text-[#243B93] text-xs font-montserrat font-semibold tracking-widest uppercase rounded-full mb-4 border border-[#243B93]/20">
            WHY CHOOSE US
          </span>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-4">
            Built Around the Practical Demands of Recruitment
          </h2>
          <p className="text-[#64748B] text-base lg:text-lg max-w-3xl mx-auto font-inter leading-relaxed">
            Employers need a recruitment partner that understands workforce availability, project timelines, candidate expectations and the importance of clear communication. Dreams Global combines multi-country sourcing with direct management involvement and sector-specific recruitment experience.
          </p>
        </motion.div>

        {/* 11 Benefit Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => {
            const isBlue = i % 2 === 0;
            const cardClass = isBlue
              ? 'group bg-[#F8FAFC] border border-gray-100 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#243B93]/30 hover:shadow-[0_8px_25px_rgba(36,59,147,0.1)] flex flex-col justify-between'
              : 'group bg-[#F8FAFC] border border-gray-100 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E53935]/30 hover:shadow-[0_8px_25px_rgba(229,57,53,0.1)] flex flex-col justify-between';

            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className={cardClass}
              >
                <div>
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: `${b.color}14` }}
                  >
                    <b.icon size={20} style={{ color: b.color }} />
                  </div>
                  <h3 className="font-montserrat font-bold text-[#0F172A] text-base mb-2 leading-snug">
                    {b.title}
                  </h3>
                  <p className="text-[#64748B] text-xs sm:text-sm font-inter leading-relaxed">
                    {b.desc}
                  </p>
                </div>
                <div
                  className="mt-5 h-0.5 w-8 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: b.color }}
                />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
