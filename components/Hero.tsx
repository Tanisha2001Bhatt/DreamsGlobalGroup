'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Globe, Building2, Calendar, ShieldCheck } from 'lucide-react';

const stats = [
  { value: 'Since 2018', label: 'Original HR Consultancy', icon: Calendar },
  { value: '7', label: 'Overseas Sourcing Markets', icon: Globe },
  { value: '25', label: 'Industry Sectors', icon: Building2 },
  { value: 'UAE-Based', label: 'Recruitment Coordination', icon: ShieldCheck },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex flex-col justify-between bg-[#0B1536] text-white overflow-hidden"
    >
      {/* Editorial Background Photography + Directional Corporate Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
          alt="Corporate leadership team discussing workforce planning"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1536] via-[#0B1536]/88 to-[#0B1536]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1536] via-transparent to-[#0B1536]/50" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center pt-28 pb-10 sm:pt-32 sm:pb-12">
        <div className="w-full w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-4"
            >
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#38BDF8] text-xs font-montserrat font-bold tracking-[0.15em] uppercase">
                UAE-BASED RECRUITMENT AND HR SUPPORT GROUP
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-montserrat font-extrabold text-white leading-[1.08] tracking-tight mb-3"
              style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)' }}
            >
              Based in the UAE. <span className="text-[#38BDF8]">Connected Globally.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="text-white font-montserrat font-bold text-base sm:text-lg mb-5"
            >
              <strong>Overseas &amp; Local Recruitment</strong> for <strong>Blue-Collar &amp; White-Collar Roles</strong>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="space-y-3 text-slate-200 font-inter text-sm sm:text-base leading-[1.7] mb-8 max-w-2xl"
            >
              <p>
                Dreams Global Group brings together <strong>Dreams Global HR Consultancy</strong> and <strong>Dreams Global Recruitment Agency</strong>. We provide <strong>Overseas &amp; Local Recruitment</strong> for <strong>Blue-Collar &amp; White-Collar Roles</strong>, covering professional, skilled, semi-skilled and unskilled personnel across 25 industry sectors, together with coordinated HR support services.
              </p>
              <p>
                Our primary markets are the UAE and other GCC countries. Through our international sourcing network, we also welcome recruitment enquiries from Europe, Russia, Southeast Asia, East Asia and Oceania.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="flex flex-wrap gap-3.5"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#243B93] text-white font-montserrat font-bold text-sm rounded-lg hover:bg-[#1a2d7a] transition-colors shadow-sm"
              >
                Discuss Your Requirements
                <ArrowRight size={16} />
              </a>
              <a
                href="#group-structure"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#0F172A] font-montserrat font-bold text-sm rounded-lg hover:bg-slate-100 transition-colors shadow-sm"
              >
                Explore Our Group
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Corporate KPI Strip */}
      <div className="relative z-10 bg-[#070D1E]/95 border-t border-white/10">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-4 py-5 px-4 sm:px-6">
                <div className="w-10 h-10 rounded-lg bg-[#243B93]/60 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <stat.icon size={18} className="text-[#38BDF8]" />
                </div>
                <div>
                  <div className="font-montserrat font-extrabold text-white text-lg sm:text-xl leading-none">
                    {stat.value}
                  </div>
                  <div className="text-slate-300 text-xs font-inter mt-1 leading-tight">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
