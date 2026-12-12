'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';
import DGLogo from './DGLogo';
import { BRAND } from '@/lib/shared-content';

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
  'Local Recruitment',
  'Overseas Recruitment',
  'Blue-Collar Recruitment',
  'White-Collar Recruitment',
  'Visa & PRO Services',
  'HR Support Services',
];

const industries = [
  'Facilities Management',
  'Hospitality & Catering',
  'Construction & Fit-Out',
  'Oil, Gas & Utilities',
  'Marine & Ports',
  'Manufacturing & Automotive',
  'Warehousing & Aviation',
  'Garments & Retail',
  'Medical & Pharmaceuticals',
  'Education, ICT & BPO',
  'Administration & Banking',
];

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white overflow-hidden">
      {/* Main Footer Content */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Col 1 & 2 – About & Logo */}
          <div className="lg:col-span-2 min-w-0">
            <div className="mb-4">
              <DGLogo variant="light" size="sm" />
            </div>
            <div className="text-xs font-montserrat font-bold text-[#0EA5E9] tracking-wider uppercase mb-4">
              {BRAND.tagline}
            </div>
            <p className="text-white/60 text-xs sm:text-sm font-inter leading-relaxed mb-6">
              Dreams Global Group brings together Dreams Global HR Consultancy and Dreams Global Recruitment Agency in the United Arab Emirates. Both provide local and overseas recruitment for blue-collar and white-collar roles, along with HR support services across 25 industry sectors.
            </p>
            
            {/* Footer Contact Details */}
            <div className="space-y-2.5 border-t border-white/10 pt-5">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-[#0EA5E9] mt-0.5 flex-shrink-0" />
                <span className="text-white/70 text-xs font-inter leading-relaxed">
                  {BRAND.location}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={15} className="text-[#0EA5E9] mt-0.5 flex-shrink-0" />
                <div className="text-white/70 text-xs font-inter flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a href={BRAND.recruitmentPhoneHref} className="hover:text-white">{BRAND.recruitmentPhone}</a>
                  <span>|</span>
                  <a href={BRAND.officePhoneHref} className="hover:text-white">{BRAND.officePhone}</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={15} className="text-[#0EA5E9] mt-0.5 flex-shrink-0" />
                <div className="text-white/70 text-xs font-inter flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
                  <a href={`mailto:${BRAND.primaryEmail}`} className="hover:text-white transition-colors break-all">
                    {BRAND.primaryEmail}
                  </a>
                  <span>|</span>
                  <a href={`mailto:${BRAND.secondaryEmail}`} className="hover:text-white transition-colors break-all">
                    {BRAND.secondaryEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Globe size={15} className="text-[#0EA5E9] flex-shrink-0" />
                <span className="text-white/70 text-xs font-inter">{BRAND.website}</span>
              </div>
            </div>
          </div>

          {/* Col 3 – Quick Links */}
          <div>
            <h4 className="font-montserrat font-bold text-white text-sm mb-4 tracking-wide uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 text-xs font-inter hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-[#243B93] rounded-full group-hover:bg-[#0EA5E9] transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 – Our Services */}
          <div>
            <h4 className="font-montserrat font-bold text-white text-sm mb-4 tracking-wide uppercase">
              Our Services
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-white/60 text-xs font-inter hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-[#E53935] rounded-full group-hover:bg-[#0EA5E9] transition-colors" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5 – Industries & Group Companies */}
          <div className="min-w-0">
            <h4 className="font-montserrat font-bold text-white text-sm mb-4 tracking-wide uppercase">
              Industries
            </h4>
            <ul className="space-y-1.5 mb-6">
              {industries.map((industry) => (
                <li key={industry}>
                  <a
                    href="#industries"
                    className="text-white/60 text-[11px] font-inter hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-[#0EA5E9] rounded-full group-hover:bg-[#E53935] transition-colors" />
                    {industry}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="font-montserrat font-bold text-white text-xs mb-3 tracking-wide uppercase">
              Group Companies
            </h4>
            <div className="space-y-2">
              <Link
                href="/hr-consultancy"
                className="block bg-[#243B93]/30 border border-[#243B93]/40 rounded-lg px-3 py-2 text-[11px] font-montserrat font-semibold text-white/80 hover:text-white hover:bg-[#243B93]/50 transition-all duration-200"
              >
                Dreams Global HR Consultancy
              </Link>
              <Link
                href="/recruitment-agency"
                className="block bg-[#E53935]/20 border border-[#E53935]/30 rounded-lg px-3 py-2 text-[11px] font-montserrat font-semibold text-white/80 hover:text-white hover:bg-[#E53935]/40 transition-all duration-200"
              >
                Dreams Global Recruitment Agency
              </Link>
            </div>
          </div>

        </div>

        {/* Footer Compliance Line */}
        <div className="mt-12 pt-6 border-t border-white/10 text-center">
          <p className="text-white/50 text-xs font-inter max-w-3xl mx-auto leading-relaxed">
            Services are provided through the relevant Dreams Global business operation and are subject to applicable laws, regulations and regulatory approvals.
          </p>
        </div>
      </div>

      {/* Bottom Bar – Legal Links & Copyright */}
      <div className="border-t border-white/8 bg-[#090D16]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs font-inter text-center sm:text-left">
              © 2026 Dreams Global Group. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-xs text-white/40 font-inter">
              <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span>|</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms of Use</span>
              <span>|</span>
              <span className="hover:text-white cursor-pointer transition-colors">Candidate Disclaimer</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
