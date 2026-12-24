'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import DGLogo from '@/components/DGLogo';
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Building2,
  ShieldCheck,
  Target,
  Eye,
  Heart,
  CheckCircle2,
  Users,
  Briefcase,
  FileCheck2,
  ClipboardCheck,
  Phone,
  Mail,
  MapPin,
  Search,
  ChevronRight,
  ChevronDown,
  FileDown,
  Award,
  Sparkles,
  UserCheck,
  Globe,
  Clock,
  Layers,
  Headphones,
  Scale,
  HeartHandshake,
  TrendingUp,
} from 'lucide-react';
import {
  BRAND,
  VISION_TEXT,
  MISSION_TEXT,
  CORE_VALUES,
  RECRUITMENT_SERVICES_8,
  RECRUITMENT_ADVISORY_5,
  HR_SUPPORT_INTRO,
  HR_SUPPORT_SERVICES,
  RECRUITMENT_PROCESS_STEPS,
  PROCESS_DISCLAIMER,
  WHY_CHOOSE_11,
  FOR_CANDIDATES,
  FAQS,
  COMPLIANCE_REGULATORY_NOTE,
} from '@/lib/shared-content';
import {
  INDUSTRIES_25_FULL,
  WORKFORCE_SOLUTIONS_NOTE,
  type IndustrySector,
} from '@/lib/industries-data';
import GlobalPresence from '@/components/GlobalPresence';
import EmployerEnquiryForm from '@/components/EmployerEnquiryForm';
import IndustryModal from '@/components/IndustryModal';
import PrivacyPolicyModal from '@/components/PrivacyPolicyModal';
import { getIndustryVectorIcon } from '@/lib/industry-icons';

export interface DivisionConfig {
  name: string;
  shortName: string;
  slug: string;
  isIsoCertified: boolean;
  sisterName: string;
  sisterHref: string;
  accentColor: string;
  accentHover: string;
  badgeBg: string;
  badgeText: string;
  aboutIntro: string;
  aboutHighlights: { title: string; detail: string }[];
  contactSummary: string;
}

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#about' },
  { label: 'Recruitment', href: '#recruitment' },
  { label: 'HR Support', href: '#hr-support' },
  { label: 'Industries', href: '#industries' },
  { label: 'Global Reach', href: '#global-presence' },
  { label: 'For Candidates', href: '#candidates' },
  { label: 'Contact', href: '#contact' },
];

const CORE_VALUE_ICONS = [
  ShieldCheck,
  HeartHandshake,
  Award,
  ClipboardCheck,
  Users,
  TrendingUp,
];

const WHY_ICONS = [
  Building2,
  Users,
  Globe,
  Layers,
  Award,
  Scale,
  ClipboardCheck,
  Clock,
  Headphones,
  ShieldCheck,
  Target,
];

export function DivisionHeader({ config }: { config: DivisionConfig }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('#top');
  const clickLockUntilRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      if (Date.now() < clickLockUntilRef.current) return;

      const sections = NAV_LINKS.map((l) => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (window.scrollY >= top - 180) {
            setActive(`#${sections[i]}`);
            break;
          }
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    setActive(href);
    clickLockUntilRef.current = Date.now() + 900;

    const scrollToTarget = () => {
      if (href === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        const headerHeight = 102;
        const targetY = el.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
      }
    };

    if (wasMobileOpen) {
      window.setTimeout(scrollToTarget, 220);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200'
        : 'bg-white border-b border-slate-200/80'
        }`}
    >
      {/* Top Utility Bar */}
      <div className="bg-[#0B1536] text-slate-300 text-[11px] border-b border-white/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3 h-3 text-[#38BDF8]" />
              {BRAND.location}
            </span>
            <a
              href={BRAND.recruitmentPhoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-[#38BDF8]" />
              {BRAND.recruitmentPhone}
            </a>
            <a
              href={`mailto:${BRAND.primaryEmail}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3 text-[#38BDF8]" />
              {BRAND.primaryEmail}
            </a>
          </div>
          <a
            href="https://dreamsglobalgroup.com"
            className="inline-flex items-center gap-1 font-semibold text-[#38BDF8] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Dreams Global Group
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[68px] gap-3">
          {/* Top-left logo/name returns to THIS company's Home (#top) */}
          <a
            href="#top"
            onClick={(e) => handleNav(e, '#top')}
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243B93] rounded-lg"
          >
            <DGLogo size="sm" />
            <div className="flex flex-col leading-tight">
              <span className="font-montserrat font-extrabold text-xs sm:text-sm xl:text-[15px] text-[#0B1536] tracking-tight group-hover:text-[#243B93] transition-colors whitespace-nowrap">
                {config.name}
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-[#C62828] uppercase">
                {BRAND.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation: Home | About Us | Recruitment | HR Support | Industries | Global Reach | For Candidates | Contact */}
          <nav
            aria-label={`${config.name} navigation`}
            className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-1 flex-1 min-w-0"
          >
            {NAV_LINKS.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  className={`relative px-1.5 xl:px-2.5 py-2 text-[11px] xl:text-[12px] 2xl:text-[13px] rounded-lg transition-all duration-200 whitespace-nowrap ${isActive
                    ? 'text-[#243B93] bg-[#243B93]/10 font-extrabold'
                    : 'font-semibold text-slate-700 hover:text-[#243B93] hover:bg-[#243B93]/5'
                    }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#243B93] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleNav(e, '#contact')}
              className="inline-flex items-center gap-1.5 px-3 xl:px-4 py-2 text-[11px] xl:text-xs font-bold text-white rounded-lg shadow-sm transition-colors whitespace-nowrap"
              style={{ backgroundColor: config.accentColor }}
            >
              Discuss Requirements
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243B93]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-200 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1.5 w-full">
              {NAV_LINKS.map((item) => {
                const isActive = active === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNav(e, item.href)}
                    className={`block px-3 py-2.5 text-sm rounded-lg transition-colors ${isActive
                      ? 'text-[#243B93] bg-[#243B93]/10 font-bold'
                      : 'font-semibold text-slate-700 hover:text-[#243B93] hover:bg-slate-50'
                      }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col sm:flex-row gap-2.5">
                <a
                  href="https://dreamsglobalgroup.com"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#243B93] bg-slate-100 rounded-lg"
                >
                  Dreams Global Group
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleNav(e, '#contact')}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white rounded-lg"
                  style={{ backgroundColor: config.accentColor }}
                >
                  Discuss Your Requirements
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function DivisionAboutSection({ config }: { config: DivisionConfig }) {
  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200 scroll-mt-28">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-[#243B93] text-xs font-bold tracking-wider uppercase">
              <Building2 className="w-3.5 h-3.5" />
              About {config.name}
            </div>
            <h2 className="font-montserrat text-3xl sm:text-4xl font-extrabold text-[#0B1536] tracking-tight">
              UAE-Based Workforce &amp; Recruitment Partner
            </h2>
            <p className="text-slate-700 text-base leading-relaxed">
              {config.aboutIntro}
            </p>
            <p className="text-slate-700 text-base leading-relaxed">
              Operating within the Dreams Global Group alongside{' '}
              <Link
                href={config.sisterHref}
                className="font-semibold text-[#243B93] underline underline-offset-4 hover:text-[#C62828]"
              >
                {config.sisterName}
              </Link>
              , we support employers with{' '}
              <strong className="text-[#0B1536]">Overseas &amp; Local Recruitment</strong>{' '}
              for{' '}
              <strong className="text-[#0B1536]">Blue-Collar &amp; White-Collar Roles</strong>{' '}
              across professional, skilled, semi-skilled and unskilled personnel, complemented by coordinated HR support services.
            </p>
            <p className="text-slate-700 text-base leading-relaxed">
              We take time to understand the role, the workplace and the people involved. We coordinate candidate sourcing, screening, shortlisting and interviews, with documentation, mobilisation, deployment and follow-up support as applicable to each assignment.
            </p>
            <p className="text-slate-700 text-base leading-relaxed">
              We source candidates from India, Nepal, Pakistan, Bangladesh, Sri Lanka, Uganda and Ghana, complemented by our UAE-based talent pool. Our recruitment approach is tailored to each client&rsquo;s workforce requirements and business goals.
            </p>

            {/* Compact Our Strengths Panel */}
            <div className="pt-2">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <h3 className="font-montserrat font-extrabold text-[#0B1536] text-base mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#243B93]" />
                  Our Strengths
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#243B93] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#0B1536]">Overseas &amp; Local Recruitment</strong> for{' '}
                      <strong className="text-[#0B1536]">Blue-Collar &amp; White-Collar Roles</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#243B93] shrink-0 mt-0.5" />
                    <span>Professional, skilled, semi-skilled and unskilled personnel across 25 industries</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#243B93] shrink-0 mt-0.5" />
                    <span>Seven overseas sourcing markets and a UAE-based talent pool</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#243B93] shrink-0 mt-0.5" />
                    <span>Individual vacancies, specialist positions and bulk recruitment campaigns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#243B93] shrink-0 mt-0.5" />
                    <span>Direct management involvement and coordinated HR support</span>
                  </li>
                  {config.isIsoCertified && (
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#243B93] shrink-0 mt-0.5" />
                      <span className="font-semibold text-[#0B1536]">
                        Dreams Global HR Consultancy is ISO 9001:2015 certified.
                      </span>
                    </li>
                  )}
                </ul>
              </div>
            </div>

          </div>

          {/* Right: Entity Credentials & Scope */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-[#0B1536] text-white shadow-lg">
              <h3 className="font-montserrat font-bold text-lg mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#38BDF8]" />
                Entity Credentials &amp; Scope
              </h3>
              <ul className="space-y-3.5">
                {config.aboutHighlights.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                    <div>
                      <div className="text-sm font-bold text-white">{item.title}</div>
                      <div className="text-xs text-slate-300 leading-relaxed">{item.detail}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="text-xs text-slate-300">
                  Led by <strong className="text-white whitespace-nowrap">Indira Dutt</strong>, Managing Director
                </div>
                <Link
                  href="/#leadership"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#38BDF8] hover:text-white whitespace-nowrap"
                >
                  Meet Our Managing Director
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Vision, Mission & 6 Core Values aligned on the same row */}
        <div className="mt-8 grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col">
              <div className="flex items-center gap-2 text-[#243B93] font-bold text-sm uppercase tracking-wider mb-3">
                <Eye className="w-4 h-4" />
                Our Vision
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{VISION_TEXT}</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col">
              <div className="flex items-center gap-2 text-[#C62828] font-bold text-sm uppercase tracking-wider mb-3">
                <Target className="w-4 h-4" />
                Our Mission
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{MISSION_TEXT}</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 h-full">
              <h3 className="font-montserrat font-bold text-base text-[#0B1536] mb-3 flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#C62828]" />
                Our 6 Core Values
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CORE_VALUES.map((val, idx) => {
                  const Icon = CORE_VALUE_ICONS[idx % CORE_VALUE_ICONS.length];
                  return (
                    <div
                      key={val.title}
                      className="p-3 rounded-lg bg-white border border-slate-200 flex items-start gap-2.5"
                    >
                      <div className="w-7 h-7 rounded-lg bg-[#243B93]/10 text-[#243B93] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#243B93]">{val.title}</div>
                        <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                          {val.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Dreams Global? (11 points) */}
        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold tracking-wider uppercase text-[#243B93]">
                Why Employers Partner With Us
              </span>
              <h3 className="font-montserrat text-2xl sm:text-3xl font-extrabold text-[#0B1536] mt-1">
                Why Choose Dreams Global?
              </h3>
            </div>
            <span className="sm:hidden text-[11px] font-montserrat font-bold text-[#243B93] shrink-0">
              Swipe &rarr;
            </span>
          </div>
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
            {WHY_CHOOSE_11.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="min-w-[80vw] sm:min-w-0 snap-start p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#243B93]/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-[#243B93]/10 text-[#243B93] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="font-montserrat font-bold text-sm text-[#0B1536]">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {config.isIsoCertified && (
            <div className="mt-6 p-4 rounded-xl bg-slate-100 border-l-4 border-[#243B93] flex items-start gap-3">
              <Award className="w-5 h-5 text-[#243B93] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed">
                {BRAND.isoLine}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function DivisionServicesSection({ config }: { config: DivisionConfig }) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="w-full px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 1. Recruitment Services (#recruitment) - MUST appear before HR Support */}
        <div id="recruitment" className="scroll-mt-28">
          <div className="max-w-3xl mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#243B93]">
              <Users className="w-3.5 h-3.5" />
              Core Recruitment Division
            </span>
            <h2 className="font-montserrat text-3xl sm:text-4xl font-extrabold text-[#0B1536] mt-1">
              <strong className="font-extrabold">Overseas &amp; Local Recruitment</strong>
            </h2>
            <p className="text-slate-700 text-base mt-3 leading-relaxed">
              Structured sourcing, trade evaluation and mobilisation for{' '}
              <strong className="text-[#0B1536]">Blue-Collar &amp; White-Collar Roles</strong>{' '}
              across professional, skilled, semi-skilled and unskilled personnel.
            </p>
          </div>

          {/* 8 Recruitment Services */}
          <div className="flex justify-end sm:hidden mb-2">
            <span className="text-[11px] font-montserrat font-bold text-[#243B93]">
              Swipe &rarr;
            </span>
          </div>
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
            {RECRUITMENT_SERVICES_8.map((srv, idx) => (
              <div
                key={srv.title}
                className="min-w-[80vw] sm:min-w-0 snap-start p-5 rounded-xl bg-white border border-slate-200 shadow-sm hover:border-[#243B93]/40 transition-colors flex flex-col"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold text-[#243B93] bg-[#243B93]/10 px-2.5 py-1 rounded-md">
                    0{idx + 1}
                  </span>
                  <Briefcase className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="font-montserrat font-bold text-base text-[#0B1536] mb-2">
                  {srv.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {srv.desc}
                </p>
              </div>
            ))}
          </div>

          {/* 5 Recruitment Advisory & Support (Checklist Layout) */}
          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <h3 className="font-montserrat font-bold text-xl text-[#0B1536] mb-5 flex items-center gap-2.5">
              <ClipboardCheck className="w-5 h-5 text-[#243B93]" />
              Recruitment Advisory &amp; Support
            </h3>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">
              {RECRUITMENT_ADVISORY_5.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 pb-4 border-b border-slate-100 last:border-b-0"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#243B93] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-montserrat font-bold text-sm text-[#0B1536] mb-1">
                      {item.title}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 10-Step Recruitment Process */}
          <div className="mt-10 p-5 sm:p-8 rounded-2xl bg-[#0B1536] text-white">
            <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
              <div className="max-w-3xl">
                <span className="text-xs font-bold tracking-wider uppercase text-[#38BDF8]">
                  End-to-End Delivery Workflow
                </span>
                <h3 className="font-montserrat font-bold text-xl sm:text-2xl mt-1">
                  How Recruitment Works (10-Step Process)
                </h3>
              </div>
              <span className="sm:hidden text-[11px] font-montserrat font-bold text-[#38BDF8] shrink-0">
                Swipe &rarr;
              </span>
            </div>
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-3 -mx-2 px-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-5 sm:gap-4">
              {RECRUITMENT_PROCESS_STEPS.map((step) => (
                <div
                  key={step.step}
                  className="min-w-[76vw] sm:min-w-0 snap-start relative p-4 rounded-xl bg-white/[0.06] border border-white/10 hover:border-[#38BDF8]/40 transition-colors flex flex-col"
                >
                  <div className="flex items-start gap-2.5 mb-2.5">
                    <span className="w-7 h-7 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[#38BDF8] text-xs font-extrabold flex items-center justify-center shrink-0">
                      {step.step}
                    </span>
                    <div className="text-sm font-montserrat font-bold text-white leading-snug pt-0.5">
                      {step.title}
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-xl bg-white/[0.06] border border-white/15 border-l-4 border-l-[#38BDF8] text-slate-200">
              <p className="text-xs sm:text-sm italic leading-relaxed">
                {PROCESS_DISCLAIMER}
              </p>
            </div>
          </div>
        </div>

        {/* 2. Coordinated HR Support Services (#hr-support) */}
        <div id="hr-support" className="scroll-mt-28 pt-4 border-t border-slate-200">
          <div className="max-w-3xl mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#C62828]">
              <FileCheck2 className="w-3.5 h-3.5" />
              Workforce Advisory &amp; Compliance
            </span>
            <h2 className="font-montserrat text-3xl sm:text-4xl font-extrabold text-[#0B1536] mt-1">
              Coordinated HR Support
            </h2>
            <p className="text-slate-700 text-base mt-3 leading-relaxed">
              {HR_SUPPORT_INTRO}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HR_SUPPORT_SERVICES.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm hover:border-[#243B93]/40 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-[#243B93]/10 text-[#243B93] flex items-center justify-center mb-3">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="font-montserrat font-bold text-base text-[#0B1536] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl bg-white border border-slate-200">
            <div className="text-sm text-slate-700">
              Planning a workforce mobilisation or HR advisory mandate for{' '}
              <strong className="text-[#0B1536]">{config.name}</strong>?
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold text-white transition-colors"
              style={{ backgroundColor: config.accentColor }}
            >
              Discuss Your Requirements
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DivisionIndustriesSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<IndustrySector | null>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const filtered = INDUSTRIES_25_FULL.filter((ind) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    if (ind.title.toLowerCase().includes(q)) return true;
    if (ind.cardSummary.toLowerCase().includes(q)) return true;
    return ind.roleGroups.some(
      (grp) =>
        grp.category.toLowerCase().includes(q) ||
        grp.roles.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    if (selectedIndustry && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [selectedIndustry]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndustry(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<string>;
      const match = INDUSTRIES_25_FULL.find(
        (i) => i.id === custom.detail || i.title === custom.detail
      );
      if (match) setSelectedIndustry(match);
    };
    window.addEventListener('dgg:open-industry', handler);
    return () => window.removeEventListener('dgg:open-industry', handler);
  }, []);

  return (
    <section id="industries" className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200 scroll-mt-28">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-wider uppercase text-[#243B93]">
              25 Specialized Sectors
            </span>
            <h2 className="font-montserrat text-3xl sm:text-4xl font-extrabold text-[#0B1536] mt-1">
              Industries We Serve
            </h2>
            <p className="text-slate-700 text-base mt-2 leading-relaxed">
              Select any industry sector to view approved role categories covering{' '}
              <strong className="text-[#0B1536]">Blue-Collar &amp; White-Collar Roles</strong>.
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 25 industries or roles..."
              aria-label="Search 25 industries or roles"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-[#0B1536] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#243B93]"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
          {filtered.map((ind, idx) => {
            const SectorIcon = getIndustryVectorIcon(ind.title);
            const hiddenOnMobile = !showAllMobile && !searchQuery.trim() && idx >= 6;
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedIndustry(ind)}
                className={`${hiddenOnMobile ? 'hidden sm:flex' : 'flex'
                  } text-left p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#243B93] hover:bg-white hover:shadow-md transition-all flex-col justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243B93]`}
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-[#243B93]/10 text-[#243B93] group-hover:bg-[#243B93] group-hover:text-white flex items-center justify-center mb-2.5 transition-colors">
                    <SectorIcon className="w-4 h-4" />
                  </div>
                  <h3 className="font-montserrat font-bold text-sm text-[#0B1536] group-hover:text-[#243B93] leading-snug mb-1.5">
                    {ind.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {ind.cardSummary}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-bold text-[#243B93]">
                  <span>View Roles</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>

        {!searchQuery.trim() && filtered.length > 6 && (
          <div className="sm:hidden mt-5 text-center">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#243B93] text-white text-xs font-montserrat font-bold shadow-sm"
            >
              {showAllMobile
                ? 'Show Fewer Sectors'
                : `Explore All 25 Industries (${filtered.length - 6} more)`}
            </button>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-200 mt-4">
            <p className="text-sm text-slate-600">
              No industry sectors matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-2 text-xs font-bold text-[#243B93] underline"
            >
              Reset search filter
            </button>
          </div>
        )}

        {/* Always-visible Workforce Solutions scope note */}
        <div className="mt-8 p-4 rounded-xl bg-slate-100 border-l-4 border-[#243B93]">
          <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed">
            {WORKFORCE_SOLUTIONS_NOTE}
          </p>
        </div>
      </div>

      {/* Accessible Master-Detail Modal for Expanded Role Categories */}
      <IndustryModal
        sector={selectedIndustry}
        onClose={() => setSelectedIndustry(null)}
      />
    </section>
  );
}

export function DivisionGlobalReachSection() {
  return <GlobalPresence />;
}

export function DivisionCandidatesAndFAQSection({
  slug = 'hr-consultancy',
}: {
  slug?: string;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const privacyVariant =
    slug === 'recruitment-agency' ? 'recruitment-agency' : 'hr-consultancy';

  return (
    <section
      id="candidates"
      className="py-12 sm:py-16 lg:py-20 bg-slate-50 border-b border-slate-200 scroll-mt-28"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 space-y-14">
        {/* For Candidates */}
        <div className="p-6 sm:p-10 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#243B93]">
                <UserCheck className="w-4 h-4" />
                {FOR_CANDIDATES.heading}
              </span>
              <h2 className="font-montserrat text-2xl sm:text-3xl font-extrabold text-[#0B1536]">
                {FOR_CANDIDATES.subheading}
              </h2>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {FOR_CANDIDATES.description}
              </p>
              <div className="text-xs sm:text-sm text-slate-700 space-y-1 pt-1">
                <div>
                  <strong className="text-[#0B1536]">Email your CV:</strong>{' '}
                  <a
                    href={`mailto:${BRAND.primaryEmail}`}
                    className="text-[#243B93] font-semibold underline break-all"
                  >
                    {BRAND.primaryEmail}
                  </a>{' '}
                  or{' '}
                  <a
                    href={`mailto:${BRAND.secondaryEmail}`}
                    className="text-[#243B93] font-semibold underline break-all"
                  >
                    {BRAND.secondaryEmail}
                  </a>
                </div>
                <div>
                  <strong className="text-[#0B1536]">Suggested subject:</strong>{' '}
                  {FOR_CANDIDATES.suggestedSubject}
                </div>
              </div>
              <div className="mt-4 p-4 rounded-xl bg-slate-100 border-l-4 border-[#243B93]">
                <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed">
                  {FOR_CANDIDATES.disclaimer}
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-2.5">
              <a
                href={FOR_CANDIDATES.mailtoHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#243B93] hover:bg-[#1B2D73] text-white text-sm font-bold shadow-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                {FOR_CANDIDATES.buttonLabel}
              </a>
              <p className="text-xs text-slate-600 text-center leading-relaxed">
                Please read our{' '}
                <button
                  type="button"
                  onClick={() => setShowPrivacyModal(true)}
                  className="font-semibold text-[#243B93] underline underline-offset-2 hover:text-[#C62828]"
                >
                  Privacy Policy
                </button>{' '}
                to see how we use the information you submit.
              </p>
            </div>
          </div>
        </div>

        {/* Frequently Asked Questions (6 questions) */}
        <div>
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-bold tracking-wider uppercase text-[#243B93]">
              Employer &amp; Candidate Guidance
            </span>
            <h2 className="font-montserrat text-2xl sm:text-3xl font-extrabold text-[#0B1536] mt-1">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl bg-white border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-montserrat font-bold text-sm sm:text-base text-[#0B1536]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#243B93] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-slate-700 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <PrivacyPolicyModal
        open={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
        variant={privacyVariant}
      />
    </section>
  );
}

export function DivisionContactAndFooter({ config }: { config: DivisionConfig }) {
  return (
    <>
      {/* Contact & Employer Enquiry */}
      <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-white scroll-mt-28">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold tracking-wider uppercase text-[#243B93]">
                  Employer Enquiries
                </span>
                <h2 className="font-montserrat text-3xl sm:text-4xl font-extrabold text-[#0B1536] mt-1">
                  Contact {config.name}
                </h2>
                <p className="text-slate-700 text-base mt-3 leading-relaxed">
                  Connect with {config.name} in the United Arab Emirates to discuss{' '}
                  <strong className="text-[#0B1536]">Overseas &amp; Local Recruitment</strong>{' '}
                  for <strong className="text-[#0B1536]">Blue-Collar &amp; White-Collar Roles</strong>{' '}
                  or coordinated HR support services.
                </p>
              </div>

              <div className="divide-y divide-slate-200/80 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#243B93]/10 text-[#243B93] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-500">
                      UAE Head Office
                    </div>
                    <div className="text-sm font-semibold text-[#0B1536] mt-0.5">
                      {BRAND.location}
                    </div>
                  </div>
                </div>

                <div className="p-5 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#243B93]/10 text-[#243B93] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-500">
                      Phone &amp; WhatsApp
                    </div>
                    <div className="text-sm text-[#0B1536] flex flex-wrap items-baseline gap-x-1.5">
                      <span className="font-medium text-slate-600">Recruitment Enquiries:</span>
                      <a
                        href={BRAND.recruitmentPhoneHref}
                        className="font-bold hover:text-[#243B93] transition-colors whitespace-nowrap"
                      >
                        {BRAND.recruitmentPhone}
                      </a>
                    </div>
                    <div className="text-sm text-[#0B1536] flex flex-wrap items-baseline gap-x-1.5">
                      <span className="font-medium text-slate-600">Office:</span>
                      <a
                        href={BRAND.officePhoneHref}
                        className="font-bold hover:text-[#243B93] transition-colors whitespace-nowrap"
                      >
                        {BRAND.officePhone}
                      </a>
                    </div>
                    <div className="pt-1">
                      <a
                        href={BRAND.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#15803D]/10 hover:bg-[#15803D]/15 text-xs font-bold text-[#15803D] transition-colors whitespace-nowrap"
                      >
                        Chat on WhatsApp ({BRAND.recruitmentPhone})
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-5 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#243B93]/10 text-[#243B93] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-500">
                      Official Emails
                    </div>
                    <a
                      href={`mailto:${BRAND.primaryEmail}`}
                      className="text-[13px] sm:text-sm font-semibold text-[#0B1536] hover:text-[#243B93] block whitespace-nowrap transition-colors"
                    >
                      {BRAND.primaryEmail}
                    </a>
                    <a
                      href={`mailto:${BRAND.secondaryEmail}`}
                      className="text-[13px] sm:text-sm font-semibold text-[#0B1536] hover:text-[#243B93] block whitespace-nowrap transition-colors"
                    >
                      {BRAND.secondaryEmail}
                    </a>
                  </div>
                </div>

                <div className="p-5 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#243B93]/10 text-[#243B93] flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-500">
                      Group Website
                    </div>
                    <a
                      href={`https://${BRAND.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#0B1536] hover:text-[#243B93] mt-0.5 inline-block transition-colors"
                    >
                      {BRAND.website}
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={BRAND.brochurePdfHref}
                download
                className="inline-flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-[#243B93]/8 hover:bg-[#243B93] text-[#243B93] hover:text-white text-sm font-montserrat font-bold transition-colors border border-[#243B93]/20"
              >
                <FileDown className="w-4 h-4" />
                Download Company Profile (PDF)
              </a>
            </div>

            {/* Right Employer Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm">
                <EmployerEnquiryForm sourcePage={config.name} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company-Specific Executive Footer */}
      <footer className="bg-[#0B1536] text-slate-300 border-t border-white/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          {/* Top Brand & Quick Action Strip */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3.5">
              <DGLogo size="sm" />
              <div>
                <div className="text-white font-montserrat font-extrabold text-lg sm:text-xl tracking-tight">
                  {config.name}
                </div>
                <div className="text-[11px] font-montserrat font-bold tracking-widest uppercase text-[#38BDF8]">
                  {BRAND.tagline}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BRAND.brochurePdfHref}
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-montserrat font-bold transition-colors"
              >
                <FileDown className="w-4 h-4 text-[#38BDF8]" />
                Download Company Profile (PDF)
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-white text-xs font-montserrat font-bold shadow-sm transition-colors"
                style={{ backgroundColor: config.accentColor }}
              >
                Discuss Your Requirements
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Main 4-Column Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 py-10 border-b border-white/10">
            {/* Col 1: About & Group Companies */}
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                {config.name} provides{' '}
                <strong className="text-white">Overseas &amp; Local Recruitment</strong> for{' '}
                <strong className="text-white">Blue-Collar &amp; White-Collar Roles</strong>,
                together with coordinated HR support services across 25 industry sectors. Based in the UAE, connected globally.
              </p>

              {config.isIsoCertified && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[11px] italic text-slate-200">
                  <Award className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                  <span>{BRAND.isoLine}</span>
                </div>
              )}

              <div className="pt-2">
                <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-white mb-2.5">
                  Group Companies
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://dreamsglobalgroup.com"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    Dreams Global Group
                    <ArrowUpRight className="w-3 h-3 text-[#38BDF8]" />
                  </a>
                  <Link
                    href={config.sisterHref}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    {config.sisterName}
                    <ArrowUpRight className="w-3 h-3 text-[#38BDF8]" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Col 2 & 3: Quick Links + Services (side-by-side on mobile, 2+3 cols on lg) */}
            <div className="grid grid-cols-2 gap-6 lg:col-span-5 lg:grid-cols-5 lg:gap-8">
              <div className="lg:col-span-2">
                <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-white mb-3.5">
                  Quick Links
                </div>
                <ul className="space-y-2 text-xs">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-slate-300 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3">
                <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-white mb-3.5">
                  Services
                </div>
                <ul className="space-y-2 text-xs">
                  {[
                    { label: 'Overseas Recruitment', href: '#recruitment' },
                    { label: 'Local Recruitment', href: '#recruitment' },
                    { label: 'Blue-Collar Recruitment', href: '#recruitment' },
                    { label: 'White-Collar Recruitment', href: '#recruitment' },
                    { label: 'Bulk Manpower Recruitment', href: '#recruitment' },
                    { label: 'Coordinated HR Support', href: '#hr-support' },
                  ].map((srv) => (
                    <li key={srv.label}>
                      <a
                        href={srv.href}
                        className="text-slate-300 hover:text-white transition-colors"
                      >
                        {srv.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Col 4: Direct Contact */}
            <div className="lg:col-span-3">
              <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-white mb-3.5">
                Contact Details
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                  <span>{BRAND.location}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                  <a href={BRAND.recruitmentPhoneHref} className="hover:text-white transition-colors">
                    {BRAND.recruitmentPhone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                  <a href={BRAND.officePhoneHref} className="hover:text-white transition-colors">
                    {BRAND.officePhone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                  <a href={`mailto:${BRAND.primaryEmail}`} className="hover:text-white transition-colors break-all">
                    {BRAND.primaryEmail}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                  <a href={`mailto:${BRAND.secondaryEmail}`} className="hover:text-white transition-colors break-all">
                    {BRAND.secondaryEmail}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                  <a
                    href={`https://${BRAND.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {BRAND.website}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Full-Width 25 Industries Directory Band */}
          <div className="py-7 border-b border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
              <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-white">
                Industries We Serve (25 Sectors)
              </div>
              <a
                href="#industries"
                className="inline-flex items-center gap-1 text-[11px] font-montserrat font-bold text-[#38BDF8] hover:text-white transition-colors"
              >
                All 25 Industries
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto sm:max-h-none sm:overflow-visible pr-1 sm:pr-0">
              {INDUSTRIES_25_FULL.map((ind) => (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent('dgg:open-industry', { detail: ind.id })
                    );
                    document
                      .getElementById('industries')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-[11px] text-left px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/15 border border-white/5 text-slate-300 hover:text-white transition-colors"
                >
                  {ind.title}
                </button>
              ))}
            </div>
          </div>

          {/* Regulatory Disclaimer */}
          <div className="mt-6 p-4 rounded-xl bg-white/[0.04] border-l-4 border-[#38BDF8]">
            <p className="text-[11px] italic text-slate-300 leading-relaxed">
              {COMPLIANCE_REGULATORY_NOTE}
            </p>
          </div>

          {/* Copyright */}
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <div>&copy; 2026 {config.name}. All rights reserved.</div>
            <div className="flex items-center gap-4">
              <Link
                href={`${config.slug}/privacy-policy`}
                className="hover:text-white underline underline-offset-4 transition-colors"
              >
                Privacy Policy
              </Link>
              <span className="text-slate-600">|</span>
              <div className="font-montserrat font-semibold text-slate-300">{BRAND.tagline}</div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
