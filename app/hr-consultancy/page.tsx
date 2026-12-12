import type { Metadata } from 'next';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import {
  DivisionAboutSection,
  DivisionCandidatesAndFAQSection,
  DivisionContactAndFooter,
  DivisionHeader,
  DivisionIndustriesSection,
  DivisionServicesSection,
} from '@/components/DivisionSharedSections';
import { BRAND } from '@/lib/shared-content';

export const metadata: Metadata = {
  title: 'Dreams Global HR Consultancy | Recruitment & HR Support UAE',
  description:
    'UAE-based, ISO 9001:2015 certified Dreams Global HR Consultancy provides local and overseas blue-collar and white-collar recruitment and HR support.',
};

const ACCENT = '#243B93';

export default function HRConsultancyPage() {
  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900 font-inter flex flex-col justify-between">
      <DivisionHeader divisionTitle={BRAND.hrConsultancyName} accentColor={ACCENT} />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative bg-slate-950 text-white overflow-hidden py-20 lg:py-24">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
              alt="Dreams Global HR Consultancy"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60" />
          </div>

          <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#243B93] text-white text-xs font-montserrat font-bold tracking-wider uppercase mb-6 shadow-sm">
                <span>{BRAND.location}</span>
                <span>•</span>
                <span>ISO 9001:2015 Certified</span>
              </div>

              <h1 className="font-montserrat font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 leading-tight">
                Dreams Global <br />
                <span className="text-[#38BDF8]">HR Consultancy</span>
              </h1>

              <p className="text-[#38BDF8] font-montserrat font-bold text-sm sm:text-base mb-4">
                Recruitment and HR support for UAE employers
              </p>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed mb-4 font-inter">
                We provide local and overseas recruitment for blue-collar and white-collar roles, covering professional, skilled, semi-skilled and unskilled personnel. We also coordinate HR support services according to your requirements.
              </p>

              <p className="inline-flex items-center gap-2 text-emerald-300 text-sm font-montserrat font-semibold mb-8">
                <ShieldCheck size={17} />
                {BRAND.isoLine}
              </p>

              <div className="flex flex-wrap gap-4 items-center mb-8">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#243B93] text-white font-montserrat font-bold text-sm rounded-xl hover:bg-[#1a2d7a] transition-all shadow-md hover:-translate-y-0.5"
                >
                  Discuss Your Requirements
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#hr-support"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-slate-900 font-montserrat font-bold text-sm rounded-xl hover:bg-slate-100 transition-all shadow-md"
                >
                  View Services
                </a>
              </div>

              <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-200 font-montserrat font-semibold">
                <span>UAE-Based</span>
                <span className="text-[#38BDF8]">|</span>
                <span>Local &amp; Overseas Recruitment</span>
                <span className="text-[#38BDF8]">|</span>
                <span>Blue-Collar &amp; White-Collar Roles</span>
                <span className="text-[#38BDF8]">|</span>
                <span>ISO 9001:2015 Certified</span>
              </div>
            </div>
          </div>
        </section>

        <DivisionAboutSection
          aboutParagraph="Dreams Global HR Consultancy is based in the United Arab Emirates and is part of Dreams Global Group. We work with employers to understand their staffing needs, source suitable candidates and coordinate recruitment and HR support within the agreed scope."
          accentColor={ACCENT}
        />

        <DivisionServicesSection accentColor={ACCENT} />

        <DivisionIndustriesSection accentColor={ACCENT} />

        <DivisionCandidatesAndFAQSection accentColor={ACCENT} />

        <DivisionContactAndFooter
          divisionName={BRAND.hrConsultancyName}
          sourcePage={BRAND.hrConsultancyName}
          accentColor={ACCENT}
          isIsoCertified
          otherDivisionLabel={BRAND.recruitmentAgencyName}
          otherDivisionHref="/recruitment-agency"
        />
      </main>
    </div>
  );
}
