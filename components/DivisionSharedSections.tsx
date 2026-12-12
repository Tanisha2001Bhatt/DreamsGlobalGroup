'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Eye,
  FileCheck2,
  Globe2,
  HelpCircle,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  Users,
  Briefcase,
  ClipboardCheck,
  Wallet,
  UserPlus,
  X,
  Globe,
} from 'lucide-react';
import DGLogo from '@/components/DGLogo';
import EmployerEnquiryForm from '@/components/EmployerEnquiryForm';
import {
  BRAND,
  CORE_VALUES,
  FAQS,
  FOR_CANDIDATES,
  HR_SUPPORT_INTRO,
  HR_SUPPORT_SERVICES,
  INDUSTRIES_25,
  MISSION_TEXT,
  PROCESS_DISCLAIMER,
  RECRUITMENT_CAPABILITIES,
  RECRUITMENT_INTRO,
  RECRUITMENT_PROCESS_STEPS,
  SOURCING_MARKETS,
  VISION_TEXT,
  WHERE_WE_SOURCE_TEXT,
} from '@/lib/shared-content';

const hrIcons = [FileCheck2, Wallet, Users, UserPlus, ClipboardCheck];
const recruitmentIcons = [UserCheck, Globe2, Briefcase, Sparkles];

export function DivisionHeader({
  divisionTitle,
  accentColor,
}: {
  divisionTitle: string;
  accentColor: string;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#top' },
    { label: 'About Us', href: '#about-us' },
    { label: 'HR Support', href: '#hr-support' },
    { label: 'Recruitment', href: '#recruitment' },
    { label: 'Industries', href: '#industries' },
    { label: 'For Candidates', href: '#for-candidates' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200/80 shadow-sm">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group">
            <DGLogo size="sm" />
            <div className="hidden sm:flex flex-col">
              <span className="font-montserrat font-extrabold text-sm sm:text-base text-[#0F172A] leading-tight group-hover:text-[#243B93] transition-colors">
                {divisionTitle}
              </span>
              <span className="font-inter italic text-[11px] font-bold text-[#E53935] tracking-wide leading-tight">
                {BRAND.tagline}
              </span>
            </div>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-[13px] font-montserrat font-bold text-[#0F172A] hover:text-[#243B93] hover:bg-[#243B93]/5 rounded-lg transition-all duration-200 whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            style={{ backgroundColor: accentColor }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-white text-xs font-montserrat font-extrabold rounded-xl hover:opacity-90 transition-all shadow-sm whitespace-nowrap"
          >
            Dreams Global Group
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-gray-300 text-[#0F172A] hover:text-[#243B93] hover:border-[#243B93] transition-colors"
            aria-label="Toggle division menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 py-3 space-y-1 shadow-xl">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-sm font-montserrat font-bold text-[#0F172A] hover:bg-[#243B93]/5 hover:text-[#243B93] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export function DivisionAboutSection({
  aboutParagraph,
  accentColor,
}: {
  aboutParagraph: string;
  accentColor: string;
}) {
  return (
    <section id="about-us" className="py-10 sm:py-14 bg-[#F8FAFC]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span
            style={{
              color: accentColor,
              borderColor: `${accentColor}30`,
              backgroundColor: `${accentColor}10`,
            }}
            className="inline-block px-4 py-1.5 text-xs font-montserrat font-bold tracking-widest uppercase rounded-full mb-4 border"
          >
            ABOUT US
          </span>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-5">
            A Trusted Partner in Workforce Recruitment
          </h2>
          <p className="text-[#475569] font-inter text-base sm:text-lg leading-relaxed">
            {aboutParagraph}
          </p>
        </div>

        {/* Vision & Mission Bento Cards (Matching Group About.tsx) */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex">
            <div className="bg-gradient-to-br from-[#0B1536] via-[#1a2d7a] to-[#243B93] text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-white/10 flex flex-col justify-between relative overflow-hidden w-full">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#38BDF8]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-3.5 mb-7">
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
                <blockquote className="text-gray-100 text-base sm:text-lg font-inter leading-relaxed font-normal mb-6">
                  &ldquo;{VISION_TEXT}&rdquo;
                </blockquote>
              </div>
              <div className="relative z-10 pt-5 border-t border-white/15 flex items-center gap-3 text-xs font-montserrat font-bold text-white/90">
                <div className="w-2 h-2 rounded-full bg-[#38BDF8]" />
                <span>UAE-Based Recruitment &amp; HR Support</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 w-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3.5 mb-7">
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
                <p className="text-[#475569] text-base font-inter leading-relaxed font-medium">
                  {MISSION_TEXT}
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-slate-100 text-[#0F172A] text-xs font-montserrat font-semibold">
                  Careful Sourcing
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-[#0F172A] text-xs font-montserrat font-semibold">
                  Clear Communication
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-[#0F172A] text-xs font-montserrat font-semibold">
                  Coordinated Support
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values (Matching Group About.tsx) */}
        <div>
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1.5 bg-[#243B93]/8 text-[#243B93] text-xs font-montserrat font-bold tracking-widest uppercase rounded-full mb-3 border border-[#243B93]/20">
              GUIDING PRINCIPLES
            </span>
            <h3 className="font-montserrat font-extrabold text-[#0F172A] text-2xl sm:text-3xl lg:text-4xl">
              Our Core Values
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className="bg-white rounded-2xl p-7 border border-slate-200/90 shadow-sm hover:border-[#243B93]/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-montserrat font-bold text-[#243B93] text-lg mb-2 flex items-center justify-between">
                    <span>{val.title}</span>
                    <span className="text-xs font-montserrat font-semibold text-[#243B93]/40">
                      0{idx + 1}
                    </span>
                  </h4>
                  <p className="text-[#64748B] text-xs sm:text-sm font-inter leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Short Leadership Panel */}
        <div className="bg-gradient-to-br from-[#0B1536] via-[#1a2d7a] to-[#243B93] text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-[#38BDF8] text-xs font-montserrat font-bold uppercase tracking-wider border border-white/15 mb-3">
              Our Leadership
            </span>
            <p className="text-slate-100 font-inter text-sm sm:text-base leading-relaxed">
              Indira Dutt leads Dreams Global HR Consultancy and Dreams Global Recruitment Agency. She brings nearly three decades of cross-sector experience, with a background in Integrated Facilities Management, business development and operations. She remains involved in key client discussions and recruitment assignments.
            </p>
          </div>
          <Link
            href="/#leadership"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#243B93] font-montserrat font-extrabold text-xs sm:text-sm rounded-xl hover:bg-gray-100 transition-all shadow-md flex-shrink-0"
          >
            Meet Our Managing Director
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function DivisionServicesSection({ accentColor }: { accentColor: string }) {
  return (
    <>
      {/* HR Support Services + Recruitment (Matching Group Services.tsx card style) */}
      <section id="hr-support" className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* HR Support Services */}
          <div>
            <div className="text-center mb-12">
              <span
                style={{
                  color: accentColor,
                  borderColor: `${accentColor}30`,
                  backgroundColor: `${accentColor}10`,
                }}
                className="inline-block px-4 py-1.5 text-xs font-montserrat font-semibold tracking-widest uppercase rounded-full mb-4 border"
              >
                HR SUPPORT SERVICES
              </span>
              <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-4">
                Coordinated HR Support
              </h2>
              <p className="text-[#64748B] text-base lg:text-lg max-w-3xl mx-auto font-inter leading-relaxed">
                {HR_SUPPORT_INTRO}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {HR_SUPPORT_SERVICES.map((item, i) => {
                const Icon = hrIcons[i % hrIcons.length];
                const cardColor = i % 2 === 0 ? '#243B93' : '#E53935';
                return (
                  <div
                    key={item.title}
                    className="group bg-[#F8FAFC] border border-gray-100 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#243B93]/30 hover:shadow-[0_8px_30px_rgba(36,59,147,0.12)] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                          style={{ backgroundColor: `${cardColor}14` }}
                        >
                          <Icon size={20} style={{ color: cardColor }} />
                        </div>
                        <span className="text-xs font-montserrat font-bold text-gray-300 group-hover:text-[#243B93] transition-colors">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="font-montserrat font-bold text-[#0F172A] text-base mb-2 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[#64748B] text-xs sm:text-sm font-inter leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <div
                      className="mt-4 h-0.5 w-8 rounded-full transition-all duration-300 group-hover:w-16"
                      style={{ backgroundColor: cardColor }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recruitment Capabilities */}
          <div id="recruitment">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-[#E53935]/8 text-[#E53935] text-xs font-montserrat font-semibold tracking-widest uppercase rounded-full mb-4 border border-[#E53935]/20">
                RECRUITMENT
              </span>
              <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-4">
                Local &amp; Overseas Recruitment Capabilities
              </h2>
              <p className="text-[#64748B] text-base lg:text-lg max-w-3xl mx-auto font-inter leading-relaxed">
                {RECRUITMENT_INTRO}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
              {RECRUITMENT_CAPABILITIES.map((cap, i) => {
                const Icon = recruitmentIcons[i % recruitmentIcons.length];
                const cardColor = i % 2 === 0 ? accentColor : '#0EA5E9';
                return (
                  <div
                    key={cap.title}
                    className="group bg-[#F8FAFC] border border-gray-100 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#243B93]/30 hover:shadow-[0_8px_30px_rgba(36,59,147,0.12)] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                          style={{ backgroundColor: `${cardColor}14` }}
                        >
                          <Icon size={20} style={{ color: cardColor }} />
                        </div>
                        <span className="text-xs font-montserrat font-bold text-gray-300 group-hover:text-[#243B93] transition-colors">
                          0{i + 1}
                        </span>
                      </div>
                      <h3 className="font-montserrat font-bold text-[#0F172A] text-base mb-2 leading-snug">
                        {cap.title}
                      </h3>
                      <p className="text-[#64748B] text-xs sm:text-sm font-inter leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                    <div
                      className="mt-4 h-0.5 w-8 rounded-full transition-all duration-300 group-hover:w-16"
                      style={{ backgroundColor: cardColor }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Where We Source (Matching Group GlobalPresence dark style) */}
            <div className="bg-[#0F172A] text-white rounded-3xl p-7 sm:p-10 shadow-xl border border-white/10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <span className="inline-block px-3.5 py-1 bg-white/10 text-[#38BDF8] text-xs font-montserrat font-bold tracking-widest uppercase rounded-full mb-3 border border-white/15">
                    WHERE WE SOURCE
                  </span>
                  <h3 className="font-montserrat font-extrabold text-xl sm:text-2xl text-white mb-2">
                    UAE Local &amp; 7 International Sourcing Markets
                  </h3>
                  <p className="text-white/75 font-inter text-sm sm:text-base max-w-2xl leading-relaxed">
                    {WHERE_WE_SOURCE_TEXT}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-2 rounded-xl text-xs font-inter font-semibold">
                    <img src="https://flagcdn.com/20x15/ae.png" alt="UAE flag" width={20} height={15} className="rounded-xs" />
                    UAE (Local)
                  </span>
                  {SOURCING_MARKETS.map((m) => (
                    <span
                      key={m.name}
                      className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-2 rounded-xl text-xs font-inter font-semibold"
                    >
                      <img
                        src={`https://flagcdn.com/20x15/${m.iso}.png`}
                        alt={`${m.name} flag`}
                        width={20}
                        height={15}
                        className="rounded-xs"
                      />
                      {m.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* How Recruitment Works (Matching Group Services.tsx dark gradient container) */}
          <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#243B93] rounded-3xl p-8 sm:p-12 text-white shadow-2xl">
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
          </div>
        </div>
      </section>
    </>
  );
}

export function DivisionIndustriesSection({ accentColor }: { accentColor: string }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="industries" className="py-10 sm:py-14 bg-[#F8FAFC]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span
            style={{
              color: accentColor,
              borderColor: `${accentColor}30`,
              backgroundColor: `${accentColor}10`,
            }}
            className="inline-block px-4 py-1.5 text-xs font-montserrat font-semibold tracking-widest uppercase rounded-full mb-4 border"
          >
            25 INDUSTRY SECTORS
          </span>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-4">
            Industries We Serve
          </h2>
          <p className="text-[#64748B] text-base lg:text-lg max-w-3xl mx-auto font-inter leading-relaxed">
            Explore the sectors we serve and examples of the roles we recruit for across blue-collar, technical and white-collar categories.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {INDUSTRIES_25.map((sector, idx) => {
            const isOpen = expandedId === sector.id;
            const cardAccent = idx % 3 === 0 ? '#243B93' : idx % 3 === 1 ? '#E53935' : '#0EA5E9';
            return (
              <div
                key={sector.id}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:border-[#243B93]/35 hover:shadow-md transition-all duration-200 p-5"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : sector.id)}
                  className="w-full flex items-center justify-between gap-3 text-left sm:cursor-default"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-montserrat font-extrabold"
                      style={{ backgroundColor: `${cardAccent}14`, color: cardAccent }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <h3 className="font-montserrat font-bold text-[#0F172A] text-sm sm:text-base leading-snug">
                      {sector.title}
                    </h3>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`sm:hidden text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#243B93]' : ''
                    }`}
                  />
                </button>
                <p
                  className={`mt-3 text-xs sm:text-sm text-[#64748B] font-inter leading-relaxed ${
                    isOpen ? 'block' : 'hidden sm:block'
                  }`}
                >
                  {sector.rolesSummary}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <a
            href="#contact"
            style={{ backgroundColor: accentColor }}
            className="inline-flex items-center gap-2 px-8 py-4 text-white font-montserrat font-bold text-sm rounded-xl hover:opacity-95 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Building2 size={16} />
            Discuss Your Requirements
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function DivisionCandidatesAndFAQSection({ accentColor }: { accentColor: string }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="for-candidates" className="py-10 sm:py-14 bg-white border-b border-gray-100">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* For Candidates (Matching Group CallToAction gradient style) */}
        <div className="relative bg-gradient-to-br from-[#243B93] via-[#1a2d7a] to-[#0F172A] text-white rounded-3xl p-8 sm:p-12 shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#38BDF8] text-xs font-montserrat font-bold uppercase tracking-widest border border-white/20 mb-4">
                {FOR_CANDIDATES.heading}
              </span>
              <h2 className="font-montserrat font-extrabold text-2xl sm:text-3xl lg:text-4xl mb-3">
                Looking for a Job in the UAE?
              </h2>
              <p className="text-white/80 font-inter text-sm sm:text-base leading-relaxed mb-5">
                {FOR_CANDIDATES.description}
              </p>
              <div className="text-xs sm:text-sm text-slate-300 font-inter space-y-1">
                <div>
                  <strong className="text-white">Email your CV:</strong>{' '}
                  <a href={`mailto:${BRAND.primaryEmail}`} className="underline hover:text-white">
                    {BRAND.primaryEmail}
                  </a>{' '}
                  |{' '}
                  <a href={`mailto:${BRAND.secondaryEmail}`} className="underline hover:text-white">
                    {BRAND.secondaryEmail}
                  </a>
                </div>
                <div>
                  <strong className="text-white">Suggested email subject:</strong>{' '}
                  {FOR_CANDIDATES.suggestedSubject}
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={FOR_CANDIDATES.mailtoHref}
                className="inline-flex items-center gap-2 px-7 py-4 bg-[#E53935] hover:bg-[#c62828] text-white font-montserrat font-bold text-sm rounded-xl shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <Mail size={18} />
                {FOR_CANDIDATES.buttonLabel}
              </a>
            </div>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#243B93]/8 text-[#243B93] text-xs font-montserrat font-bold tracking-widest uppercase rounded-full mb-3 border border-[#243B93]/20">
              <HelpCircle size={14} style={{ color: accentColor }} />
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-montserrat font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#0F172A]">
              Common Questions from Employers &amp; Candidates
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`bg-[#F8FAFC] rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen ? 'border-[#243B93]/40 shadow-md' : 'border-gray-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-montserrat font-bold text-sm sm:text-base text-[#0F172A]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-gray-400 flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#243B93]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#475569] font-inter leading-relaxed border-t border-gray-200/70 pt-3 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DivisionContactAndFooter({
  divisionName,
  sourcePage,
  accentColor,
  isIsoCertified = false,
  otherDivisionLabel,
  otherDivisionHref,
}: {
  divisionName: string;
  sourcePage: string;
  accentColor: string;
  isIsoCertified?: boolean;
  otherDivisionLabel: string;
  otherDivisionHref: string;
}) {
  return (
    <>
      <section id="contact" className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span
              style={{
                color: accentColor,
                borderColor: `${accentColor}30`,
                backgroundColor: `${accentColor}10`,
              }}
              className="inline-block px-4 py-1.5 text-xs font-montserrat font-semibold tracking-widest uppercase rounded-full mb-4 border"
            >
              GET IN TOUCH
            </span>
            <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-4">
              Let&apos;s Discuss Your Requirements
            </h2>
            <p className="text-[#64748B] text-base max-w-2xl mx-auto font-inter leading-relaxed">
              Tell us the roles you need to fill, the number of vacancies, work location, employment package and preferred timeline. We&apos;ll discuss suitable recruitment and HR support for your business.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-5">
                <h3 className="font-montserrat font-extrabold text-[#0F172A] text-lg">
                  Direct Contact Details
                </h3>

                <div className="flex items-start gap-3.5">
                  <div
                    style={{ backgroundColor: accentColor }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0"
                  >
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-400">
                      Location
                    </div>
                    <div className="text-sm font-montserrat font-bold text-[#0F172A]">
                      Based in the {BRAND.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div
                    style={{ backgroundColor: accentColor }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0"
                  >
                    <Phone size={18} />
                  </div>
                  <div className="space-y-1 text-sm font-inter">
                    <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-400">
                      Phone Numbers
                    </div>
                    <div>
                      <span className="text-slate-500">Recruitment enquiries: </span>
                      <a href={BRAND.recruitmentPhoneHref} className="font-semibold text-[#0F172A] hover:underline">
                        {BRAND.recruitmentPhone}
                      </a>
                    </div>
                    <div>
                      <span className="text-slate-500">Office: </span>
                      <a href={BRAND.officePhoneHref} className="font-semibold text-[#0F172A] hover:underline">
                        {BRAND.officePhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div
                    style={{ backgroundColor: accentColor }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0"
                  >
                    <Mail size={18} />
                  </div>
                  <div className="space-y-1 text-sm font-inter">
                    <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-400">
                      Email Addresses
                    </div>
                    <div>
                      <a href={`mailto:${BRAND.primaryEmail}`} className="font-semibold text-[#243B93] hover:underline">
                        {BRAND.primaryEmail}
                      </a>
                    </div>
                    <div>
                      <a href={`mailto:${BRAND.secondaryEmail}`} className="font-semibold text-[#243B93] hover:underline">
                        {BRAND.secondaryEmail}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div
                    style={{ backgroundColor: accentColor }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0"
                  >
                    <Globe size={18} />
                  </div>
                  <div>
                    <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-400">
                      Website
                    </div>
                    <div className="text-sm font-inter font-semibold text-[#0F172A]">
                      {BRAND.website}
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-montserrat font-bold rounded-xl transition-colors shadow-sm"
                  >
                    <MessageCircle size={17} />
                    Chat on WhatsApp ({BRAND.recruitmentPhone})
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <EmployerEnquiryForm sourcePage={sourcePage} accentColor={accentColor} />
            </div>
          </div>
        </div>
      </section>

      {/* Footer matching Group Footer.tsx */}
      <footer className="bg-[#0F172A] text-white overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="lg:col-span-2 min-w-0">
              <div className="mb-4">
                <DGLogo variant="light" size="sm" />
              </div>
              <div className="text-xs font-montserrat font-bold text-[#0EA5E9] tracking-wider uppercase mb-3">
                {BRAND.tagline}
              </div>
              <p className="text-white/60 text-xs sm:text-sm font-inter leading-relaxed mb-5 max-w-md">
                {divisionName} provides local and overseas recruitment for blue-collar and white-collar roles, along with HR support services across 25 industry sectors.
              </p>
              {isIsoCertified && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-montserrat font-semibold mb-5">
                  <ShieldCheck size={14} />
                  {BRAND.isoBadge}
                </div>
              )}
              <div className="space-y-2 border-t border-white/10 pt-4 text-xs text-white/70 font-inter">
                <div>{BRAND.location}</div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a href={BRAND.recruitmentPhoneHref} className="hover:text-white">
                    {BRAND.recruitmentPhone}
                  </a>
                  <span>|</span>
                  <a href={BRAND.officePhoneHref} className="hover:text-white">
                    {BRAND.officePhone}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
                  <a href={`mailto:${BRAND.primaryEmail}`} className="hover:text-white break-all">
                    {BRAND.primaryEmail}
                  </a>
                  <span>|</span>
                  <a href={`mailto:${BRAND.secondaryEmail}`} className="hover:text-white break-all">
                    {BRAND.secondaryEmail}
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-montserrat font-bold text-white text-sm mb-4 tracking-wide uppercase">
                Page Sections
              </h4>
              <ul className="space-y-2 text-xs text-white/60 font-inter">
                <li><a href="#about-us" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#hr-support" className="hover:text-white transition-colors">HR Support Services</a></li>
                <li><a href="#recruitment" className="hover:text-white transition-colors">Recruitment</a></li>
                <li><a href="#industries" className="hover:text-white transition-colors">Industries We Serve</a></li>
                <li><a href="#for-candidates" className="hover:text-white transition-colors">For Candidates</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div className="min-w-0">
              <h4 className="font-montserrat font-bold text-white text-sm mb-4 tracking-wide uppercase">
                Dreams Global Group
              </h4>
              <div className="space-y-2.5">
                <Link
                  href="/"
                  className="block bg-white/10 border border-white/15 rounded-lg px-3.5 py-2.5 text-xs font-montserrat font-semibold text-white/85 hover:text-white hover:bg-white/20 transition-all"
                >
                  Dreams Global Group
                </Link>
                <Link
                  href={otherDivisionHref}
                  className="block bg-[#243B93]/30 border border-[#243B93]/40 rounded-lg px-3.5 py-2.5 text-xs font-montserrat font-semibold text-white/85 hover:text-white hover:bg-[#243B93]/50 transition-all"
                >
                  {otherDivisionLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/8 bg-[#090D16]">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs font-inter">
              © 2026 {divisionName}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-white/50 font-inter">
              <Link href="/" className="hover:text-white">Dreams Global Group</Link>
              <span>|</span>
              <Link href={otherDivisionHref} className="hover:text-white">{otherDivisionLabel}</Link>
              <span>|</span>
              <a href="#contact" className="hover:text-white">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
