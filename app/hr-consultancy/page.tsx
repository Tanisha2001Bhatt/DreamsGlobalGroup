'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Phone, Award, ShieldCheck, Briefcase, BarChart3, Building2, CheckCircle2, ArrowRight, MapPin, ChevronRight } from 'lucide-react';
import DGLogo from '@/components/DGLogo';

const capabilities = [
  {
    icon: Briefcase,
    title: 'Strategic HR Advisory',
    description: 'Providing tailored advisory on human resource frameworks, role definitions, organizational structures, and workforce policies.',
  },
  {
    icon: BarChart3,
    title: 'Workforce Planning & Sourcing Priority',
    description: 'Helping employers define headcount requirements, skill categorisation, deployment schedules, and country sourcing strategies.',
  },
  {
    icon: ShieldCheck,
    title: 'ISO 9001:2015 Certified Quality Standards',
    description: 'Operating under an officially certified Quality Management System applicable to Providing HR Consultancy Services.',
  },
  {
    icon: Building2,
    title: 'Sharjah & Abu Dhabi Operations',
    description: 'Serving UAE enterprises through our established business operations in Sharjah SAIF Zone (Est. Dec 2018) and Abu Dhabi.',
  },
];

const advisoryServices = [
  'Human Resource Advisory & Organizational Structuring',
  'Workforce Planning & Role Specifications',
  'Compliance & UAE Labor Regulatory Advisory',
  'Performance Management Systems',
  'Employee Policy & Terms Definition',
  'Long-Term HR Support & Client Advisory',
];

export default function HRConsultancyPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-inter flex flex-col justify-between">
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <DGLogo size="sm" />
            <span className="hidden md:inline-block text-slate-300">|</span>
            <div className="hidden md:flex items-center gap-2 text-xs font-montserrat font-medium text-slate-500">
              <Link href="/" className="hover:text-[#243B93]">Home</Link>
              <span>/</span>
              <Link href="/#group-structure" className="hover:text-[#243B93]">Group</Link>
              <span>/</span>
              <span className="text-slate-800 font-semibold">Dreams Global HR Consultancy</span>
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-montserrat font-bold text-[#243B93] hover:text-[#1a2d7a] bg-slate-100 border border-slate-200 px-4 py-2 rounded-xl transition-all"
          >
            <ArrowLeft size={16} />
            Return to Dreams Global Group
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        
        {/* Human Corporate Hero Banner with Real Professional Imagery */}
        <section className="relative bg-slate-950 text-white overflow-hidden py-20 lg:py-24">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
              alt="Corporate HR Advisory Consultation"
              className="w-full h-full object-cover object-center"
            />
            {/* Directional gradient: Dark on left for text contrast, clear on right for image visibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              
              {/* Division Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#243B93] text-white text-xs font-montserrat font-bold tracking-wider uppercase mb-6 shadow-sm">
                <span>Division 01</span>
                <span>•</span>
                <span>Sharjah &amp; Abu Dhabi</span>
              </div>

              {/* Title */}
              <h1 className="font-montserrat font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-6 leading-tight">
                Dreams Global <br />
                <span className="text-[#38BDF8]">HR Consultancy</span>
              </h1>

              {/* Lead Paragraph */}
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed mb-8 font-inter">
                Established in Sharjah on 18 December 2018 with expanded business operations in Abu Dhabi, Dreams Global HR Consultancy provides professional HR consultancy, workforce planning, organizational structuring, and strategic human resource advisory services for enterprises across the UAE.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 items-center">
                <a
                  href="#advisory-form"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#243B93] text-white font-montserrat font-bold text-sm rounded-xl hover:bg-[#1a2d7a] transition-all shadow-md hover:-translate-y-0.5"
                >
                  Request HR Advisory
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#capabilities"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-slate-900 font-montserrat font-bold text-sm rounded-xl hover:bg-slate-100 transition-all shadow-md"
                >
                  View Division Capabilities
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Accreditation & Stats Bar */}
        <section className="bg-white border-b border-slate-200 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#243B93]/10 flex items-center justify-center text-[#243B93] flex-shrink-0">
                  <Award size={20} />
                </div>
                <div>
                  <div className="font-montserrat font-bold text-xs text-slate-900 uppercase">ISO 9001:2015</div>
                  <div className="text-slate-500 text-xs font-inter">Quality Management Certified</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#243B93]/10 flex items-center justify-center text-[#243B93] flex-shrink-0">
                  <Building2 size={20} />
                </div>
                <div>
                  <div className="font-montserrat font-bold text-xs text-slate-900 uppercase">Est. 18 Dec 2018</div>
                  <div className="text-slate-500 text-xs font-inter">Sharjah SAIF Zone &amp; Abu Dhabi</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#243B93]/10 flex items-center justify-center text-[#243B93] flex-shrink-0">
                  <Briefcase size={20} />
                </div>
                <div>
                  <div className="font-montserrat font-bold text-xs text-slate-900 uppercase">HR Consultancy</div>
                  <div className="text-slate-500 text-xs font-inter">Strategic Advisory &amp; Structuring</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#243B93]/10 flex items-center justify-center text-[#243B93] flex-shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div className="font-montserrat font-bold text-xs text-slate-900 uppercase">UAE Enterprise Partner</div>
                  <div className="text-slate-500 text-xs font-inter">Compliance &amp; Policy Advisory</div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Division Core Capabilities */}
        <section id="capabilities" className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-montserrat font-bold text-[#243B93] uppercase tracking-wider">Division Specialities</span>
              <h2 className="font-montserrat font-bold text-2xl sm:text-3xl text-slate-900 mt-1 mb-3">
                Core HR Advisory Capabilities
              </h2>
              <p className="text-slate-600 text-sm font-inter">
                Supporting employers with practical, compliant, and structured human resource advisory solutions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {capabilities.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200 flex gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#243B93]/8 text-[#243B93] flex items-center justify-center flex-shrink-0">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-montserrat font-bold text-slate-900 text-base mb-2">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed font-inter">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Structured Capabilities List */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs">
              <h3 className="font-montserrat font-bold text-slate-900 text-lg mb-6">
                Full Scope of Consultancy Services
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {advisoryServices.map((srv, i) => (
                  <div key={i} className="flex items-center gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
                    <CheckCircle2 size={18} className="text-[#243B93] flex-shrink-0" />
                    <span className="text-xs font-inter font-medium text-slate-700">{srv}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Office Location & Contact Section */}
        <section id="advisory-form" className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              <div>
                <span className="text-xs font-montserrat font-bold text-[#243B93] uppercase tracking-wider">Division Contact</span>
                <h2 className="font-montserrat font-bold text-2xl sm:text-3xl text-slate-900 mt-1 mb-4">
                  Connect With HR Consultancy Desk
                </h2>
                <p className="text-slate-600 text-sm font-inter leading-relaxed mb-8">
                  For strategic HR advisory, workforce planning, and organizational structuring requirements in Sharjah, Abu Dhabi, or across the UAE, contact our executive team.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <MapPin size={20} className="text-[#243B93] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-montserrat font-bold text-xs text-slate-900 uppercase">Sharjah SAIF Zone Office</div>
                      <div className="text-slate-600 text-xs font-inter mt-0.5">Sharjah Airport International Free Zone (SAIF Zone), Executive Office, Sharjah, UAE</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <MapPin size={20} className="text-[#243B93] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-montserrat font-bold text-xs text-slate-900 uppercase">Abu Dhabi Operations</div>
                      <div className="text-slate-600 text-xs font-inter mt-0.5">Dreams Global HR Consultancy Business Operation, Abu Dhabi, UAE</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm font-inter">
                  <a href="mailto:info@dreamsglobalhr.com" className="inline-flex items-center gap-2 text-[#243B93] font-semibold hover:underline">
                    <Mail size={16} />
                    info@dreamsglobalhr.com
                  </a>
                  <a href="tel:+97143464819" className="inline-flex items-center gap-2 text-[#243B93] font-semibold hover:underline">
                    <Phone size={16} />
                    +971 4 346 4819
                  </a>
                </div>
              </div>

              {/* Action Box */}
              <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl">
                <h3 className="font-montserrat font-bold text-xl mb-2">Request HR Consultancy Advisory</h3>
                <p className="text-slate-300 text-xs font-inter mb-6">
                  Submit your advisory query or workforce requirement directly to our team.
                </p>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-xs font-montserrat font-semibold text-slate-300 mb-1">Company / Organization</label>
                    <input type="text" placeholder="Your Company Name" className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-[#38BDF8]" />
                  </div>
                  <div>
                    <label className="block text-xs font-montserrat font-semibold text-slate-300 mb-1">Contact Email / Phone</label>
                    <input type="text" placeholder="email@company.com / +971..." className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-[#38BDF8]" />
                  </div>
                  <div>
                    <label className="block text-xs font-montserrat font-semibold text-slate-300 mb-1">Advisory Requirement</label>
                    <textarea rows={3} placeholder="Brief details of your HR advisory or workforce planning needs..." className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-[#38BDF8]"></textarea>
                  </div>
                </div>

                <Link
                  href="/#contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#243B93] text-white font-montserrat font-bold text-xs sm:text-sm rounded-xl hover:bg-[#1a2d7a] transition-all shadow-md"
                >
                  Submit Advisory Requirement
                  <ChevronRight size={16} />
                </Link>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-6 px-4">
        <div className="max-w-7xl mx-auto text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-inter">
          <p>© 2026 Dreams Global HR Consultancy. All rights reserved.</p>
          <div className="flex items-center gap-2 text-slate-300 font-montserrat font-semibold">
            <Award size={14} className="text-[#38BDF8]" />
            <span>ISO 9001:2015 Certified Quality Management System</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
