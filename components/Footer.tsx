'use client';

import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  FileDown,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import DGLogo from './DGLogo';
import {
  BRAND,
  COMPLIANCE_REGULATORY_NOTE,
  INDUSTRIES_25_FULL,
} from '@/lib/shared-content';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Group', href: '#group-structure' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Global Reach', href: '#global-presence' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  { label: 'Overseas Recruitment', href: '#services' },
  { label: 'Local Recruitment', href: '#services' },
  { label: 'Blue-Collar Recruitment', href: '#services' },
  { label: 'White-Collar Recruitment', href: '#services' },
  { label: 'Bulk Manpower Recruitment', href: '#services' },
  { label: 'Coordinated HR Support', href: '#services' },
];

export default function Footer() {
  const openIndustry = (id: string) => {
    const el = document.getElementById('industries');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    window.dispatchEvent(new CustomEvent('dgg:open-industry', { detail: id }));
  };

  return (
    <footer className="bg-[#0B1536] text-slate-300 border-t border-white/10">
      <div className="w-full px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        {/* Top Brand & Quick Action Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3.5">
            <DGLogo size="sm" />
            <div>
              <div className="text-white font-montserrat font-extrabold text-lg sm:text-xl tracking-tight">
                {BRAND.groupName}
              </div>
              <div className="text-[11px] font-montserrat font-bold tracking-widest uppercase text-[#38BDF8]">
                {BRAND.tagline}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BRAND.brochurePdfHref}
              download="Dreams-Global-Company-Profile.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-montserrat font-bold transition-colors"
            >
              <FileDown className="w-4 h-4 text-[#38BDF8]" />
              Download Company Profile (PDF)
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#243B93] hover:bg-[#1a2d7a] text-white text-xs font-montserrat font-bold shadow-sm transition-colors"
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
            <p className="text-xs sm:text-[13px] text-slate-300 font-inter leading-relaxed">
              Dreams Global Group brings together Dreams Global HR Consultancy and Dreams Global Recruitment Agency in the UAE. We provide{' '}
              <strong className="text-white">Overseas &amp; Local Recruitment</strong> for{' '}
              <strong className="text-white">Blue-Collar &amp; White-Collar Roles</strong>, together with coordinated HR support across 25 industry sectors. Based in the UAE, connected globally.
            </p>

            <div className="pt-2">
              <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-white mb-2.5">
                Group Companies
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://dreamsglobalhr.com"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#243B93]/35 hover:bg-[#243B93]/60 border border-[#243B93]/50 text-xs font-montserrat font-medium text-white transition-colors"
                >
                  Dreams Global HR Consultancy
                  <ArrowUpRight className="w-3 h-3 text-[#38BDF8]" />
                </a>
                <a
                  href="https://dreamsglobalrecruitment.com"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C62828]/25 hover:bg-[#C62828]/45 border border-[#C62828]/45 text-xs font-montserrat font-medium text-white transition-colors"
                >
                  Dreams Global Recruitment Agency
                  <ArrowUpRight className="w-3 h-3 text-[#38BDF8]" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2 & 3: Quick Links + Services (side-by-side on mobile, 2+3 cols on lg) */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-5 lg:grid-cols-5 lg:gap-8">
            <div className="lg:col-span-2">
              <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-white mb-3.5">
                Quick Links
              </div>
              <ul className="space-y-2 text-xs font-inter">
                {quickLinks.map((link) => (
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
              <ul className="space-y-2 text-xs font-inter">
                {services.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 4: Contact Details */}
          <div className="lg:col-span-3">
            <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-white mb-3.5">
              Contact Details
            </div>
            <ul className="space-y-2.5 text-xs font-inter text-slate-300">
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
                onClick={() => openIndustry(ind.id)}
                className="text-[11px] font-inter text-left px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/15 border border-white/5 text-slate-300 hover:text-white transition-colors"
              >
                {ind.title}
              </button>
            ))}
          </div>
        </div>

        {/* Regulatory Disclaimer */}
        <div className="mt-6 p-4 rounded-xl bg-white/[0.04] border-l-4 border-[#38BDF8]">
          <p className="text-[11px] font-inter italic text-slate-300 leading-relaxed">
            {COMPLIANCE_REGULATORY_NOTE}
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>&copy; 2026 Dreams Global Group. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy-policy"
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
  );
}
