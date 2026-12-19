'use client';

import { Mail, CheckCircle2, Award } from 'lucide-react';

const areasOfExperience = [
  'Overseas & Local Recruitment and cross-border sourcing',
  'Integrated Facilities Management, building maintenance and operations',
  'Business development and strategic client relationships',
  'Sales management, commercial negotiation and opportunity development',
  'Recruitment strategy for Blue-Collar & White-Collar Roles',
  'Team leadership, partner coordination and customer-focused service',
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-montserrat font-bold tracking-[0.18em] uppercase text-[#243B93] mb-3">
            Executive Leadership
          </div>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl tracking-tight mb-4">
            Experienced Leadership. Personal Accountability.
          </h2>
          <p className="text-[#475569] text-base sm:text-lg font-inter leading-relaxed text-left">
            Direct, hands-on leadership guided by approximately three decades of cross-sector professional experience, with a practical understanding of Integrated Facilities Management, business development, operations and recruitment.
          </p>
        </div>

        {/* Executive Showcase */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="grid lg:grid-cols-12 items-stretch">
            {/* Left Column: Executive Summary */}
            <div className="lg:col-span-4 bg-[#0B1536] p-7 sm:p-9 flex flex-col justify-between text-white">
              <div>
                <div className="text-[11px] font-montserrat font-bold tracking-[0.18em] uppercase text-[#38BDF8] mb-6">
                  Managing Director
                </div>

                <div className="w-28 h-28 rounded-xl bg-white border border-white/20 flex items-center justify-center mb-6 overflow-hidden p-2.5">
                  <img
                    src="/WhatsApp_Image_2026-06-14_at_14.00.12.jpeg"
                    alt="Indira Dutt, Managing Director, Dreams Global Group"
                    loading="lazy"
                    className="w-full h-full object-contain object-center"
                    onError={(e) => {
                      e.currentTarget.src = '/WhatsApp_Image_2026-06-14_at_14.00.12_(2).jpeg';
                    }}
                  />
                </div>

                <h3 className="font-montserrat font-extrabold text-white text-2xl sm:text-3xl mb-1">
                  Indira Dutt
                </h3>
                <div className="text-[#38BDF8] font-montserrat font-semibold text-sm mb-1">
                  Managing Director | Dreams Global Group
                </div>
                <div className="text-slate-300 font-inter text-xs mb-6">
                  United Arab Emirates
                </div>

                <a
                  href="mailto:indira@dreamsglobalhr.com"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/15 text-white rounded-lg text-xs font-montserrat font-semibold transition-colors border border-white/15"
                >
                  <Mail size={14} className="text-[#38BDF8]" />
                  indira@dreamsglobalhr.com
                </a>
              </div>

              <div className="pt-6 mt-6 border-t border-white/15">
                <div className="text-lg font-montserrat font-extrabold text-white">
                  Approximately 3 Decades
                </div>
                <div className="text-xs font-inter text-slate-300">
                  Cross-Sector Professional Experience
                </div>
              </div>
            </div>

            {/* Right Column: Executive Biography */}
            <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="text-[#243B93] text-xs font-montserrat font-bold tracking-[0.16em] uppercase mb-3">
                  Executive Profile &amp; Experience
                </div>

                <div className="space-y-3.5 text-[#475569] font-inter text-xs sm:text-sm leading-relaxed mb-7 text-left">
                  <p className="font-semibold text-[#0F172A]">
                    Indira Dutt leads Dreams Global HR Consultancy and Dreams Global Recruitment Agency in the United Arab Emirates. Her professional journey spans approximately three decades across business development, sales, negotiation, operations management, Integrated Facilities Management, building maintenance, construction, recruitment and related service-led industries.
                  </p>
                  <p>
                    Her experience in facilities management and operational services provides a practical understanding of the workforce requirements of businesses across technical, operational and professional sectors.
                  </p>
                  <p>
                    Since establishing Dreams Global HR Consultancy in December 2018, she has developed cross-border sourcing relationships across South Asia and Africa. She remains personally involved in key client relationships, commercial discussions, recruitment campaigns and service decisions.
                  </p>
                  <p>
                    Her approach combines clear communication, integrity, resilience, team leadership, negotiation and long-term relationship management. She believes trust is earned through consistent action and transparent communication.
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-6">
                  <h4 className="font-montserrat font-bold text-[#0F172A] text-sm sm:text-base mb-4 flex items-center gap-2">
                    <Award size={17} className="text-[#243B93]" />
                    <span>Areas of Core Expertise</span>
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {areasOfExperience.map((area) => (
                      <div
                        key={area}
                        className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F8FAFC] border border-slate-200/80"
                      >
                        <CheckCircle2 size={15} className="text-[#243B93] flex-shrink-0 mt-0.5" />
                        <span className="text-[#334155] text-xs font-inter leading-snug font-medium">
                          {area}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
