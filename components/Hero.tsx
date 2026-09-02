'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Users, Building2, Globe, Calendar } from 'lucide-react';

const stats = [
  { value: '10,000+', label: 'Successful Placements', icon: Users },
  { value: 'Since 2018', label: 'Serving Employers from the UAE', icon: Calendar },
  { value: '6', label: 'Primary Sourcing Countries', icon: Globe },
  { value: '3', label: 'UAE Business Operations', icon: Building2 },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col bg-[#0F172A] text-white overflow-hidden">
      {/* Background Image + Perfect Gradient Overlay (Dark behind text on left, clear on right) */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
          alt="Global business leadership"
          className="w-full h-full object-cover object-center"
        />
        {/* Directional gradient overlay: Dark solid on left for text readability, subtle & transparent on right so the background image is vibrant */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/85 to-[#0F172A]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-[#0F172A]/60" />
      </div>


      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center pt-24 pb-4">
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 pt-6 pb-2">
          <div className="max-w-3xl">
            
            {/* Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#0EA5E9]/50 bg-[#0EA5E9]/20 backdrop-blur-md mb-5 shadow-md"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9] animate-pulse" />
              <span className="text-[#38BDF8] text-xs font-montserrat font-bold tracking-[0.15em] uppercase">
                UAE-BASED RECRUITMENT AND WORKFORCE SOLUTIONS GROUP
              </span>
            </motion.div>

            {/* Headline - Ultra Bold Bright White */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="font-montserrat font-extrabold text-white leading-[1.1] mb-5 drop-shadow-lg"
              style={{ fontSize: 'clamp(2.3rem, 5vw, 3.8rem)' }}
            >
              Connecting Employers With the{' '}
              <span className="text-[#38BDF8]">Workforce</span> They Need
            </motion.h1>

            {/* Supporting Paragraph - High Contrast */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white font-inter text-base sm:text-lg leading-[1.75] mb-6 max-w-2xl drop-shadow font-medium"
            >
              Dreams Global Group specialises in overseas and local blue-collar recruitment, bulk manpower requirements and specialised white-collar recruitment. From our UAE operations, we source skilled, semi-skilled, unskilled and professional candidates from India, Nepal, Pakistan, Bangladesh, Ghana and Uganda.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-5"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#243B93] text-white font-montserrat font-bold text-sm rounded-xl hover:bg-[#1a2d7a] transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
              >
                Request Manpower
                <ArrowRight size={16} />
              </a>
              <a
                href="#group-structure"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#243B93] font-montserrat font-extrabold text-sm rounded-xl hover:bg-gray-100 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
              >
                Explore Our Group
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E53935] text-white font-montserrat font-bold text-sm rounded-xl hover:bg-[#c62828] transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
              >
                Recruitment Services
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-black/40 border border-white/40 text-white font-montserrat font-bold text-sm rounded-xl hover:bg-white/20 hover:border-white transition-all duration-200 backdrop-blur-md"
              >
                Contact Us
              </a>
            </motion.div>

            {/* Optional Trust Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-3.5 border-t border-white/25 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-white font-montserrat font-bold tracking-wide drop-shadow"
            >
              <span>Overseas Recruitment</span>
              <span className="text-[#38BDF8]">•</span>
              <span>UAE Local Recruitment</span>
              <span className="text-[#38BDF8]">•</span>
              <span>Bulk Manpower</span>
              <span className="text-[#38BDF8]">•</span>
              <span>White-Collar Search</span>
              <span className="text-[#38BDF8]">•</span>
              <span>HR Consultancy</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Homepage Statistics Bar */}
      <div className="relative z-10 bg-[#070D1E]/90 backdrop-blur-md border-t border-white/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                className={`flex items-center gap-4 py-5 px-6 ${
                  i < 3 ? 'sm:border-r border-white/15' : ''
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-[#243B93]/80 border border-[#38BDF8]/30 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <stat.icon size={20} className="text-[#38BDF8]" />
                </div>
                <div>
                  <div className="font-montserrat font-extrabold text-white text-lg sm:text-xl leading-none">
                    {stat.value}
                  </div>
                  <div className="text-gray-300 text-xs font-inter mt-1 leading-tight font-medium">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
