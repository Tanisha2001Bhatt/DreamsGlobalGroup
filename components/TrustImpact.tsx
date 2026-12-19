'use client';

import { Calendar, Building2, Globe2, Building, Award } from 'lucide-react';

const stats = [
  {
    value: 'Since 2018',
    label: 'Original HR Consultancy',
    desc: 'Our original HR consultancy was established in SAIF Zone, Sharjah, in December 2018.',
    icon: Calendar,
  },
  {
    value: '25',
    label: 'Industry Sectors',
    desc: 'Industry sectors covering professional, technical, operational and support needs.',
    icon: Building2,
  },
  {
    value: '7',
    label: 'Overseas Sourcing Markets',
    desc: 'Overseas sourcing markets, complemented by UAE-based candidate sourcing.',
    icon: Globe2,
  },
  {
    value: 'UAE',
    label: 'United Arab Emirates',
    desc: 'Recruitment coordination based in the United Arab Emirates.',
    icon: Building,
  },
  {
    value: 'Approximately 3 Decades',
    label: "Managing Director's Experience",
    desc: "Managing Director's cross-sector professional experience.",
    icon: Award,
  },
];

export default function TrustImpact() {
  return (
    <section id="trust-impact" className="py-12 sm:py-16 bg-white border-b border-slate-200">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-montserrat font-bold tracking-[0.18em] uppercase text-[#243B93] mb-3">
            Trust &amp; Impact
          </div>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl tracking-tight mb-3">
            Built on Experience and Accountability
          </h2>
          <p className="text-[#475569] text-sm sm:text-base font-inter leading-relaxed text-left">
            Our progress reflects years of recruitment coordination, expanding sourcing relationships and continued service to employers across diverse industries.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="bg-[#F8FAFC] rounded-xl p-6 border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 text-[#243B93] flex items-center justify-center">
                    <stat.icon size={18} />
                  </div>
                  <span className="text-[11px] font-montserrat font-bold text-slate-400">
                    0{i + 1}
                  </span>
                </div>
                <div className="font-montserrat font-extrabold text-[#0F172A] text-xl sm:text-2xl mb-1 leading-tight">
                  {stat.value}
                </div>
                <div className="font-montserrat font-bold text-[#243B93] text-xs sm:text-sm mb-1.5">
                  {stat.label}
                </div>
                <p className="text-[#475569] text-xs font-inter leading-relaxed text-left">
                  {stat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
