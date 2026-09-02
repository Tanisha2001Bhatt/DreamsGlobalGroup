'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';
import DGLogo from './DGLogo';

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
  'Overseas Recruitment',
  'UAE Local Recruitment',
  'Bulk Manpower Recruitment',
  'White-Collar Recruitment',
  'Project Mobilisation',
  'HR Consultancy',
];

const industries = [
  'Facilities Management',
  'Construction',
  'Hospitality',
  'Catering',
  'Power and Petrochemicals',
  'Manufacturing',
  'Logistics',
  'Garments and Textiles',
  'ICT and BPO',
  'Administration',
  'Healthcare',
];

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Col 1 & 2 – About & Logo */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <DGLogo variant="light" size="sm" />
            </div>
            <div className="text-xs font-montserrat font-bold text-[#0EA5E9] tracking-wider uppercase mb-4">
              Follow Our Dreams
            </div>
            <p className="text-white/60 text-xs sm:text-sm font-inter leading-relaxed mb-6">
              Dreams Global Group is a UAE-based recruitment and HR services group specialising in overseas and local blue-collar recruitment, bulk manpower requirements and specialised white-collar search. Since 2018, we have connected employers with skilled, semi-skilled, unskilled and professional talent across diverse industries.
            </p>
            
            {/* Footer Contact Details */}
            <div className="space-y-2.5 border-t border-white/10 pt-5">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-[#0EA5E9] mt-0.5 flex-shrink-0" />
                <span className="text-white/70 text-xs font-inter leading-relaxed">
                  Dubai, United Arab Emirates
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-[#0EA5E9] flex-shrink-0" />
                <div className="text-white/70 text-xs font-inter space-x-2">
                  <a href="tel:+97143464819" className="hover:text-white">+971 4 346 4819</a>
                  <span>|</span>
                  <a href="tel:+971527071599" className="hover:text-white">+971 52 707 1599</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-[#0EA5E9] flex-shrink-0" />
                <a href="mailto:info@dreamsglobalhr.com" className="text-white/70 text-xs font-inter hover:text-white transition-colors">
                  info@dreamsglobalhr.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Globe size={15} className="text-[#0EA5E9] flex-shrink-0" />
                <span className="text-white/70 text-xs font-inter">www.dreamsglobalgroup.com</span>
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
          <div>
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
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
