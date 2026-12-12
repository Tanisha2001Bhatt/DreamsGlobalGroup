'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, Calendar, Building2, Globe2, Building, Award } from 'lucide-react';

const stats = [
  {
    value: '10,000+',
    label: 'Successful Placements',
    desc: 'Candidate placements across blue-collar, technical and professional roles',
    icon: Users,
    color: '#243B93',
  },
  {
    value: 'Since 2018',
    label: 'UAE-Based Operations',
    desc: 'Serving UAE and regional employers with dedicated operations',
    icon: Calendar,
    color: '#E53935',
  },
  {
    value: '25',
    label: 'Industry Sectors Served',
    desc: 'Recruitment and HR support across 25 operational, technical and professional sectors',
    icon: Building2,
    color: '#0EA5E9',
  },
  {
    value: '7',
    label: 'International Sourcing Markets',
    desc: 'Sourcing across India, Nepal, Pakistan, Bangladesh, Sri Lanka, Uganda and Ghana plus UAE local recruitment',
    icon: Globe2,
    color: '#243B93',
  },
  {
    value: 'UAE',
    label: 'United Arab Emirates Operations',
    desc: 'Supporting employers across the United Arab Emirates since 2018',
    icon: Building,
    color: '#E53935',
  },
  {
    value: 'Nearly 3 Decades',
    label: "Managing Director's Experience",
    desc: 'Leadership in business development, operations, FM and recruitment',
    icon: Award,
    color: '#0EA5E9',
  },
];

export default function TrustImpact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.2 });

  return (
    <section id="trust-impact" className="py-10 sm:py-14 bg-[#F8FAFC]" ref={ref}>
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-[#243B93]/8 text-[#243B93] text-xs font-montserrat font-bold tracking-widest uppercase rounded-full mb-3 border border-[#243B93]/20">
            TRUST AND IMPACT
          </span>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-3">
            Numbers That Define Our Journey
          </h2>
          <p className="text-[#64748B] text-sm sm:text-base max-w-2xl mx-auto font-inter leading-relaxed">
            Our progress reflects years of recruitment activity, expanding sourcing relationships and continued service to employers across diverse industries.
          </p>
        </motion.div>

        {/* 6 Compact Statistic Cards Grid with Micro-Animations */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {stats.map((stat, i) => {
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: 'easeOut' }}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-[#243B93]/30 transition-all duration-200 flex flex-col justify-between group cursor-default"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: `${stat.color}12` }}
                    >
                      <stat.icon size={20} style={{ color: stat.color }} />
                    </div>

                    <span className="text-[10px] font-montserrat font-bold text-slate-400 uppercase tracking-wider">
                      0{i + 1}
                    </span>
                  </div>

                  <div
                    className="font-montserrat font-extrabold text-2xl sm:text-3xl mb-1 leading-tight tracking-tight"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>

                  <h3 className="font-montserrat font-bold text-[#0F172A] text-sm sm:text-base mb-1.5 group-hover:text-[#243B93] transition-colors">
                    {stat.label}
                  </h3>

                  <p className="text-[#64748B] text-xs font-inter leading-relaxed font-normal">
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
