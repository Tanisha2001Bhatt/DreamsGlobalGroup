'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Phone, Users, Globe2, Truck, UserCheck, ArrowRight, MapPin, ChevronRight, Building2, CheckCircle2 } from 'lucide-react';
import DGLogo from '@/components/DGLogo';

const capabilities = [
  {
    icon: Globe2,
    title: 'Overseas Blue-Collar Recruitment',
    description: 'Specialised bulk sourcing of skilled, semi-skilled, and unskilled workforce from India, Nepal, Pakistan, Bangladesh, Ghana, and Uganda.',
  },
  {
    icon: UserCheck,
    title: 'UAE Local Recruitment Sourcing',
    description: 'Identifying and recruiting pre-screened candidates immediately available in the UAE for urgent deployment requirements.',
  },
  {
    icon: Users,
    title: 'Bulk Manpower Sourcing Campaigns',
    description: 'Executing large-scale recruitment drives for construction, facilities management, hospitality, garments, and industrial operations.',
  },
  {
    icon: Truck,
    title: 'End-to-End Mobilisation Support',
    description: 'Phased deployment coordination including trade testing, document clearance, medicals, visas, and flight arrangements.',
  },
];

const primaryCountries = [
  { name: 'India', iso: 'in' },
  { name: 'Nepal', iso: 'np' },
  { name: 'Pakistan', iso: 'pk' },
  { name: 'Bangladesh', iso: 'bd' },
  { name: 'Ghana', iso: 'gh' },
  { name: 'Uganda', iso: 'ug' },
];

const recruitmentServices = [
  'Overseas Blue-Collar & Technical Recruitment',
  'UAE Local Candidate Sourcing & Replacement',
  'Bulk Manpower Campaign Execution',
  'Specialised White-Collar & Executive Search',
  'Candidate Screening & Suitability Shortlisting',
  'Interview & Practical Trade-Test Coordination',
];

export default function RecruitmentAgencyPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-inter flex flex-col justify-between">
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <DGLogo size="sm" />
            <span className="hidden md:inline-block text-slate-300">|</span>
            <div className="hidden md:flex items-center gap-2 text-xs font-montserrat font-medium text-slate-500">
              <Link href="/" className="hover:text-[#E53935]">Home</Link>
              <span>/</span>
              <Link href="/#group-structure" className="hover:text-[#E53935]">Group</Link>
              <span>/</span>
              <span className="text-slate-800 font-semibold">Dreams Global Recruitment Agency</span>
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-montserrat font-bold text-[#E53935] hover:text-[#c62828] bg-slate-100 border border-slate-200 px-4 py-2 rounded-xl transition-all"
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
              src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
              alt="Global Workforce & Manpower Deployment"
              className="w-full h-full object-cover object-center"
            />
            {/* Directional gradient: Dark on left for text contrast, clear on right for image visibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              
              {/* Division Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#E53935] text-white text-xs font-montserrat font-bold tracking-wider uppercase mb-6 shadow-sm">
                <span>Division 02</span>
                <span>•</span>
                <span>Dubai Head Office</span>
              </div>

              {/* Title */}
              <h1 className="font-montserrat font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-6 leading-tight">
                Dreams Global <br />
                <span className="text-[#F87171]">Recruitment Agency</span>
              </h1>

              {/* Lead Paragraph */}
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed mb-8 font-inter">
                Based in Dubai at Atrium Center, Bur Dubai, Dreams Global Recruitment Agency specialises in overseas and local blue-collar recruitment, bulk manpower requirements, project mobilisation, and specialized white-collar search across South Asia and Africa.
              </p>

              {/* Primary Sourcing Markets */}
              <div className="flex flex-wrap items-center gap-2.5 mb-8">
                <span className="text-xs font-montserrat font-bold text-slate-300 uppercase tracking-wider mr-1">Primary Sourcing Markets:</span>
                {primaryCountries.map((c) => (
                  <span key={c.name} className="inline-flex items-center gap-1.5 bg-slate-800/90 border border-slate-700 px-3 py-1 rounded-lg text-xs font-inter text-white font-medium">
                    <img
                      src={`https://flagcdn.com/20x15/${c.iso}.png`}
                      alt={c.name}
                      className="w-4 h-3 object-cover rounded-2xs"
                    />
                    {c.name}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 items-center">
                <a
                  href="#recruitment-form"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E53935] text-white font-montserrat font-bold text-sm rounded-xl hover:bg-[#c62828] transition-all shadow-md hover:-translate-y-0.5"
                >
                  Request Manpower Bulk Requisition
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#capabilities"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-slate-900 font-montserrat font-bold text-sm rounded-xl hover:bg-slate-100 transition-all shadow-md"
                >
                  View Recruitment Services
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Key Stats Bar */}
        <section className="bg-white border-b border-slate-200 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#E53935]/10 flex items-center justify-center text-[#E53935] flex-shrink-0">
                  <Building2 size={20} />
                </div>
                <div>
                  <div className="font-montserrat font-bold text-xs text-slate-900 uppercase">Dubai Head Office</div>
                  <div className="text-slate-500 text-xs font-inter">Atrium Center, Bur Dubai</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#E53935]/10 flex items-center justify-center text-[#E53935] flex-shrink-0">
                  <Globe2 size={20} />
                </div>
                <div>
                  <div className="font-montserrat font-bold text-xs text-slate-900 uppercase">6 Primary Markets</div>
                  <div className="text-slate-500 text-xs font-inter">India, Nepal, Pakistan, Bangladesh, Ghana, Uganda</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#E53935]/10 flex items-center justify-center text-[#E53935] flex-shrink-0">
                  <Users size={20} />
                </div>
                <div>
                  <div className="font-montserrat font-bold text-xs text-slate-900 uppercase">Bulk Manpower</div>
                  <div className="text-slate-500 text-xs font-inter">Skilled, Semi-Skilled &amp; Unskilled</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#E53935]/10 flex items-center justify-center text-[#E53935] flex-shrink-0">
                  <Truck size={20} />
                </div>
                <div>
                  <div className="font-montserrat font-bold text-xs text-slate-900 uppercase">Fast Mobilisation</div>
                  <div className="text-slate-500 text-xs font-inter">Trade Testing &amp; Visa Logistics</div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Division Core Capabilities */}
        <section id="capabilities" className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-montserrat font-bold text-[#E53935] uppercase tracking-wider">Recruitment Pillars</span>
              <h2 className="font-montserrat font-bold text-2xl sm:text-3xl text-slate-900 mt-1 mb-3">
                Core Recruitment Capabilities
              </h2>
              <p className="text-slate-600 text-sm font-inter">
                Providing UAE employers with dependable overseas recruitment, local sourcing, trade testing, and project mobilisation.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {capabilities.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200 flex gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#E53935]/8 text-[#E53935] flex items-center justify-center flex-shrink-0">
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
                Full Scope of Recruitment Solutions
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {recruitmentServices.map((srv, i) => (
                  <div key={i} className="flex items-center gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
                    <CheckCircle2 size={18} className="text-[#E53935] flex-shrink-0" />
                    <span className="text-xs font-inter font-medium text-slate-700">{srv}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Office Location & Contact Section */}
        <section id="recruitment-form" className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              <div>
                <span className="text-xs font-montserrat font-bold text-[#E53935] uppercase tracking-wider">Division Contact</span>
                <h2 className="font-montserrat font-bold text-2xl sm:text-3xl text-slate-900 mt-1 mb-4">
                  Connect With Recruitment Desk
                </h2>
                <p className="text-slate-600 text-sm font-inter leading-relaxed mb-8">
                  For bulk overseas manpower requirements, local UAE recruitment, or executive search campaigns, contact our Dubai operations desk.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <MapPin size={20} className="text-[#E53935] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-montserrat font-bold text-xs text-slate-900 uppercase">Dubai Head Office</div>
                      <div className="text-slate-600 text-xs font-inter mt-0.5">Atrium Center, Office 207, 2nd Floor, Khalid Bin Al Waleed Road, Bur Dubai, Dubai, UAE</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm font-inter">
                  <a href="mailto:info@dreamsglobalhr.com" className="inline-flex items-center gap-2 text-[#E53935] font-semibold hover:underline">
                    <Mail size={16} />
                    info@dreamsglobalhr.com
                  </a>
                  <a href="tel:+971527071599" className="inline-flex items-center gap-2 text-[#E53935] font-semibold hover:underline">
                    <Phone size={16} />
                    +971 52 707 1599 (Mobile/WhatsApp)
                  </a>
                </div>
              </div>

              {/* Action Box */}
              <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl">
                <h3 className="font-montserrat font-bold text-xl mb-2">Request Manpower Requisition</h3>
                <p className="text-slate-300 text-xs font-inter mb-6">
                  Submit your manpower vacancies or bulk recruitment demand directly to our team.
                </p>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-xs font-montserrat font-semibold text-slate-300 mb-1">Company / Enterprise</label>
                    <input type="text" placeholder="Your Company Name" className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-[#F87171]" />
                  </div>
                  <div>
                    <label className="block text-xs font-montserrat font-semibold text-slate-300 mb-1">Contact Email / Phone</label>
                    <input type="text" placeholder="email@company.com / +971..." className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-[#F87171]" />
                  </div>
                  <div>
                    <label className="block text-xs font-montserrat font-semibold text-slate-300 mb-1">Manpower Requirement Details</label>
                    <textarea rows={3} placeholder="Categories, number of vacancies, target joining dates, preferred sourcing country..." className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-[#F87171]"></textarea>
                  </div>
                </div>

                <Link
                  href="/#contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E53935] text-white font-montserrat font-bold text-xs sm:text-sm rounded-xl hover:bg-[#c62828] transition-all shadow-md"
                >
                  Submit Requisition Requirement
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
          <p>© 2026 Dreams Global Recruitment Agency. All rights reserved.</p>
          <div className="flex items-center gap-2 text-slate-300 font-montserrat font-semibold">
            <Building2 size={14} className="text-[#F87171]" />
            <span>Atrium Center, Bur Dubai, Dubai, United Arab Emirates</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
