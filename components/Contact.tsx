'use client';

import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  UserPlus,
  Download,
} from 'lucide-react';
import EmployerEnquiryForm from '@/components/EmployerEnquiryForm';
import PrivacyPolicyModal from '@/components/PrivacyPolicyModal';
import { BRAND, FOR_CANDIDATES } from '@/lib/shared-content';

export default function Contact() {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  return (
    <section id="contact" className="py-12 sm:py-16 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="text-xs font-montserrat font-bold tracking-[0.18em] uppercase text-[#243B93] mb-3">
            Get in Touch
          </div>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl tracking-tight mb-4">
            Let&apos;s Discuss Your Requirements
          </h2>
          <p className="text-[#475569] text-base max-w-3xl mx-auto font-inter leading-relaxed mb-2">
            We would appreciate the opportunity to support your current and upcoming workforce requirements, whether for individual vacancies, specialised positions, new projects or large-scale recruitment campaigns.
          </p>
          <p className="text-[#475569] text-sm sm:text-base max-w-3xl mx-auto font-inter leading-relaxed">
            Kindly share the <strong>roles, number of vacancies, work location, employment package and preferred recruitment timeline</strong>, so we can discuss suitable recruitment and HR support.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact + For Candidates */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-7 border border-slate-200 space-y-5">
              <h3 className="font-montserrat font-extrabold text-[#0F172A] text-lg">
                Direct Contact Details
              </h3>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-[#243B93] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-400">
                    Location
                  </div>
                  <div className="text-sm font-montserrat font-bold text-[#0F172A]">
                    {BRAND.location}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-[#243B93] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <Phone size={18} />
                </div>
                <div className="space-y-1 text-sm font-inter">
                  <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-400">
                    Phone Numbers
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="text-slate-500">Recruitment Enquiries:</span>
                    <a
                      href={BRAND.recruitmentPhoneHref}
                      className="font-semibold text-[#0F172A] hover:text-[#243B93] whitespace-nowrap"
                    >
                      {BRAND.recruitmentPhone}
                    </a>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="text-slate-500">Office:</span>
                    <a
                      href={BRAND.officePhoneHref}
                      className="font-semibold text-[#0F172A] hover:text-[#243B93] whitespace-nowrap"
                    >
                      {BRAND.officePhone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-[#243B93] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div className="space-y-1 text-[13px] sm:text-sm font-inter min-w-0">
                  <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-400">
                    Email
                  </div>
                  <div>
                    <a
                      href={`mailto:${BRAND.primaryEmail}`}
                      className="font-semibold text-[#243B93] hover:underline whitespace-nowrap"
                    >
                      {BRAND.primaryEmail}
                    </a>
                  </div>
                  <div>
                    <a
                      href={`mailto:${BRAND.secondaryEmail}`}
                      className="font-semibold text-[#243B93] hover:underline whitespace-nowrap"
                    >
                      {BRAND.secondaryEmail}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-[#243B93] rounded-lg flex items-center justify-center text-white flex-shrink-0">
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

              <div className="pt-2 space-y-2.5">
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-3 sm:px-5 py-3 bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-montserrat font-bold rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle size={17} className="shrink-0" />
                  <span>
                    Chat on WhatsApp:{' '}
                    <span className="whitespace-nowrap">{BRAND.recruitmentPhone}</span>
                  </span>
                </a>
                <a
                  href={BRAND.brochurePdfHref}
                  download="Dreams-Global-Company-Profile.pdf"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 bg-white border border-slate-300 hover:border-[#243B93] text-[#0F172A] hover:text-[#243B93] text-xs sm:text-sm font-montserrat font-bold rounded-lg transition-colors"
                >
                  <Download size={16} />
                  Download Company Profile
                </a>
              </div>
            </div>

            {/* For Candidates (Separate from Employer Enquiries) */}
            <div className="bg-[#0B1536] text-white rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/10 border border-white/15 rounded-lg flex items-center justify-center text-[#38BDF8]">
                  <UserPlus size={19} />
                </div>
                <div>
                  <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-[#38BDF8]">
                    {FOR_CANDIDATES.heading}
                  </div>
                  <h3 className="font-montserrat font-extrabold text-lg">
                    {FOR_CANDIDATES.subheading}
                  </h3>
                </div>
              </div>
              <p className="text-slate-200 text-xs sm:text-sm font-inter leading-relaxed mb-4 text-left">
                {FOR_CANDIDATES.description}
              </p>
              <div className="text-xs text-slate-300 font-inter space-y-1 mb-5">
                <div>
                  <strong className="text-white">Email your CV:</strong>{' '}
                  <a href={`mailto:${BRAND.primaryEmail}`} className="underline hover:text-white break-all">
                    {BRAND.primaryEmail}
                  </a>{' '}
                  or{' '}
                  <a href={`mailto:${BRAND.secondaryEmail}`} className="underline hover:text-white break-all">
                    {BRAND.secondaryEmail}
                  </a>
                </div>
                <div>
                  <strong className="text-white">Suggested subject:</strong>{' '}
                  {FOR_CANDIDATES.suggestedSubject}
                </div>
              </div>
              <div className="mb-4 space-y-2">
                <a
                  href={FOR_CANDIDATES.mailtoHref}
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#C62828] hover:bg-[#a91f1f] text-white text-xs sm:text-sm font-montserrat font-bold rounded-lg transition-colors"
                >
                  <Mail size={16} />
                  {FOR_CANDIDATES.buttonLabel}
                </a>
                <p className="text-[11px] text-slate-300 font-inter text-center">
                  Please read our{' '}
                  <button
                    type="button"
                    onClick={() => setShowPrivacyModal(true)}
                    className="text-[#38BDF8] underline underline-offset-2 hover:text-white"
                  >
                    Privacy Policy
                  </button>{' '}
                  to see how we use the information you submit.
                </p>
              </div>
              <p className="bg-white/10 border-l-2 border-[#38BDF8] rounded-r-lg px-3.5 py-2.5 text-[11px] text-slate-200 font-inter italic leading-relaxed">
                {FOR_CANDIDATES.disclaimer}
              </p>
            </div>
          </div>

          {/* Right Column: Employer Enquiry Form */}
          <div className="lg:col-span-7 bg-[#F8FAFC] rounded-2xl p-6 sm:p-8 border border-slate-200">
            <EmployerEnquiryForm sourcePage="Dreams Global Group" />
          </div>
        </div>
      </div>
      <PrivacyPolicyModal
        open={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
        variant="group"
      />
    </section>
  );
}
