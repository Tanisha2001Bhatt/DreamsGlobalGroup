'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, GraduationCap, CheckCircle2, Quote, Award, Sparkles, Building2, Globe2, Briefcase } from 'lucide-react';

const areasOfExperience = [
  'International manpower recruitment and cross-border sourcing',
  'Business development and strategic client relationships',
  'Sales management, commercial negotiation and opportunity development',
  'Operations, facilities management and building-maintenance services',
  'Recruitment strategy for blue-collar, technical and professional roles',
  'Team leadership, partner coordination and customer-focused service',
];

export default function Leadership() {
  const ref = useRef(null);
  // Triggers animation ONCE when user scrolls down from top of website
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="leadership" className="py-10 sm:py-14 bg-[#F8FAFC]" ref={ref}>
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-[#243B93]/8 text-[#243B93] text-xs font-montserrat font-bold tracking-widest uppercase rounded-full mb-4 border border-[#243B93]/20">
            EXECUTIVE LEADERSHIP
          </span>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-4">
            Experienced Leadership. Personal Accountability.
          </h2>
          <p className="text-[#64748B] text-base lg:text-lg max-w-3xl mx-auto font-inter leading-relaxed">
            Direct, hands-on leadership guided by nearly three decades of cross-sector operational and recruitment experience across the UAE and international markets.
          </p>
        </motion.div>

        {/* Senior Executive Feature Showcase */}
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200/90"
          >
            <div className="grid lg:grid-cols-12 items-stretch">
              
              {/* Left Column — Executive Profile Card (5 Columns) */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#0B1536] via-[#1a2d7a] to-[#243B93] p-8 sm:p-10 flex flex-col justify-between text-white relative overflow-hidden">
                
                {/* Subtle Ambient Background Highlight */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#38BDF8]/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  
                  {/* Verified Executive Seal */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs font-montserrat font-bold text-[#38BDF8] border border-white/15 mb-8">
                    <Sparkles size={14} className="text-[#38BDF8]" />
                    <span>MANAGING DIRECTOR &amp; FOUNDER</span>
                  </div>

                  {/* Logo / Profile Avatar Badge */}
                  <div className="w-36 h-36 rounded-3xl bg-white border-4 border-white/20 flex items-center justify-center mb-6 overflow-hidden shadow-2xl p-3.5 mx-auto lg:mx-0">
                    <img
                      src="/WhatsApp_Image_2026-06-14_at_14.00.12.jpeg"
                      alt="Indira Dutt – Managing Director"
                      className="w-full h-full object-contain object-center"
                      onError={(e) => {
                        e.currentTarget.src = "/DG_Logo.png";
                      }}
                    />
                  </div>

                  {/* Executive Name & Title */}
                  <div className="text-center lg:text-left mb-6">
                    <h3 className="font-montserrat font-extrabold text-white text-3xl mb-1">
                      Indira Dutt
                    </h3>
                    <div className="text-[#38BDF8] font-montserrat font-bold text-sm tracking-wide mb-1">
                      Managing Director
                    </div>
                    <div className="text-white/70 font-inter text-xs">
                      Dreams Global Group • UAE
                    </div>
                  </div>

                  {/* Contact Email Button */}
                  <div className="text-center lg:text-left mb-8">
                    <a
                      href="mailto:indira@dreamsglobalhr.com"
                      className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-montserrat font-bold transition-all border border-white/20 shadow-sm"
                    >
                      <Mail size={15} className="text-[#38BDF8]" />
                      indira@dreamsglobalhr.com
                    </a>
                  </div>

                  {/* Stat Highlights Bar */}
                  <div className="grid grid-cols-2 gap-3 mb-8 pt-6 border-t border-white/15">
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 text-center">
                      <div className="text-xl font-montserrat font-extrabold text-white">30+ Yrs</div>
                      <div className="text-[11px] font-inter text-white/70">Cross-Sector Experience</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 text-center">
                      <div className="text-xl font-montserrat font-extrabold text-[#38BDF8]">10,000+</div>
                      <div className="text-[11px] font-inter text-white/70">Placements Directed</div>
                    </div>
                  </div>

                </div>

                {/* Qualification Card */}
                <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
                  <div className="flex items-center gap-2 text-[#38BDF8] font-montserrat font-bold text-xs mb-1.5">
                    <GraduationCap size={16} />
                    <span>ACADEMIC BACKGROUND</span>
                  </div>
                  <p className="text-white text-xs font-inter leading-relaxed font-medium">
                    Bachelor of Arts (BA) in English Language &amp; Literature<br />
                    <span className="text-white/70 font-normal">University of Mumbai</span>
                  </p>
                </div>

              </div>

              {/* Right Column — Executive Biography & Impact (7 Columns) */}
              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
                
                <div>
                  
                  {/* Lead Highlight Quote Banner */}
                  <div className="bg-[#243B93]/5 border-l-4 border-[#243B93] rounded-r-2xl p-5 mb-8 relative">
                    <Quote size={24} className="text-[#243B93]/20 absolute top-3 right-4" />
                    <div className="text-[#243B93] text-xs font-montserrat font-extrabold uppercase tracking-wider mb-1.5">
                      LEADERSHIP COMMITMENT
                    </div>
                    <blockquote className="text-[#0F172A] font-inter italic text-sm sm:text-base leading-relaxed font-semibold">
                      &ldquo;Every manpower requirement represents two responsibilities: helping the employer build a dependable workforce and helping the candidate understand the opportunity clearly. We must respect both.&rdquo;
                    </blockquote>
                  </div>

                  <div className="text-[#243B93] text-xs font-montserrat font-bold tracking-widest uppercase mb-3">
                    EXECUTIVE PROFILE &amp; EXPERIENCE
                  </div>
                  
                  {/* Paragraph Copy - 100% PDF Exact Text */}
                  <div className="space-y-4 text-[#475569] font-inter text-xs sm:text-sm leading-relaxed mb-8">
                    <p className="font-semibold text-[#0F172A]">
                      Indira Dutt is the Managing Director of Dreams Global Group&apos;s recruitment and HR consultancy operations in the United Arab Emirates. Her professional journey spans nearly three decades across business development, sales, negotiation, operations management, facilities management, building maintenance, construction, recruitment, staffing solutions and other service-led industries in the UAE and international markets.
                    </p>
                    <p>
                      Before establishing Dreams Global, Indira held business-development and management responsibilities in facilities management, maintenance, air-conditioning and related operational services. Her work involved identifying opportunities, developing client relationships, preparing practical service solutions, leading negotiations and supporting business growth across the UAE. This experience gave her a close understanding of the sectors that depend heavily on reliable technical and blue-collar manpower.
                    </p>
                    <p>
                      Since founding Dreams Global, she has led international manpower recruitment operations and developed cross-border sourcing networks across South Asia and Africa. Under her direction, the business has expanded from its original Sharjah HR consultancy operation to business operations in Abu Dhabi and Dubai, while supporting more than 10,000 placements across blue-collar, technical, support and professional categories.
                    </p>
                    <p>
                      Known for her energetic and hands-on leadership style, Indira remains personally involved in client relationships, commercial discussions, major recruitment campaigns and service decisions. Her approach combines direct communication with negotiation, team leadership and long-term relationship management. She has built Dreams Global around integrity, responsiveness, resilience and the belief that trust is earned through consistent action.
                    </p>
                  </div>

                  {/* Areas of Experience */}
                  <div className="border-t border-slate-100 pt-6 mb-4">
                    <h4 className="font-montserrat font-extrabold text-[#0F172A] text-sm sm:text-base mb-4 flex items-center gap-2">
                      <Award size={18} className="text-[#243B93]" />
                      <span>Areas of Core Expertise</span>
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {areasOfExperience.map((area, i) => (
                        <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                          <CheckCircle2 size={16} className="text-[#243B93] flex-shrink-0 mt-0.5" />
                          <span className="text-[#374151] text-xs font-inter leading-tight font-medium">{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
