'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  UserPlus,
} from 'lucide-react';
import EmployerEnquiryForm from '@/components/EmployerEnquiryForm';
import { BRAND, FOR_CANDIDATES } from '@/lib/shared-content';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="py-10 sm:py-14 bg-white" ref={ref}>
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-[#243B93]/8 text-[#243B93] text-xs font-montserrat font-semibold tracking-widest uppercase rounded-full mb-4 border border-[#243B93]/20">
            GET IN TOUCH
          </span>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-4">
            Let&apos;s Discuss Your Requirements
          </h2>
          <p className="text-[#64748B] text-base max-w-2xl mx-auto font-inter leading-relaxed">
            Tell us the roles you need to fill, the number of vacancies, work location, employment package and preferred timeline. We&apos;ll discuss suitable recruitment and HR support for your business.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact + For Candidates */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-5">
              <h3 className="font-montserrat font-extrabold text-[#0F172A] text-lg">
                Direct Contact Details
              </h3>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-[#243B93] rounded-xl flex items-center justify-center text-white flex-shrink-0">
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
                <div className="w-10 h-10 bg-[#243B93] rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  <Phone size={18} />
                </div>
                <div className="space-y-1 text-sm font-inter">
                  <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-400">
                    Phone Numbers
                  </div>
                  <div>
                    <span className="text-slate-500">Recruitment enquiries: </span>
                    <a
                      href={BRAND.recruitmentPhoneHref}
                      className="font-semibold text-[#0F172A] hover:text-[#243B93]"
                    >
                      {BRAND.recruitmentPhone}
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-500">Office: </span>
                    <a
                      href={BRAND.officePhoneHref}
                      className="font-semibold text-[#0F172A] hover:text-[#243B93]"
                    >
                      {BRAND.officePhone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-[#243B93] rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div className="space-y-1 text-sm font-inter">
                  <div className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-slate-400">
                    Email Addresses
                  </div>
                  <div>
                    <a
                      href={`mailto:${BRAND.primaryEmail}`}
                      className="font-semibold text-[#243B93] hover:underline"
                    >
                      {BRAND.primaryEmail}
                    </a>
                  </div>
                  <div>
                    <a
                      href={`mailto:${BRAND.secondaryEmail}`}
                      className="font-semibold text-[#243B93] hover:underline"
                    >
                      {BRAND.secondaryEmail}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-[#243B93] rounded-xl flex items-center justify-center text-white flex-shrink-0">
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

            {/* For Candidates Single CV Path */}
            <div className="bg-gradient-to-br from-[#0F172A] via-[#1a2d7a] to-[#243B93] text-white rounded-3xl p-6 sm:p-7 shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center text-[#38BDF8]">
                  <UserPlus size={19} />
                </div>
                <h3 className="font-montserrat font-extrabold text-lg">
                  {FOR_CANDIDATES.heading}
                </h3>
              </div>
              <p className="text-slate-200 text-xs sm:text-sm font-inter leading-relaxed mb-4">
                {FOR_CANDIDATES.description}
              </p>
              <div className="text-xs text-slate-300 font-inter space-y-1 mb-5">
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
                  <strong className="text-white">Suggested subject:</strong>{' '}
                  {FOR_CANDIDATES.suggestedSubject}
                </div>
              </div>
              <a
                href={FOR_CANDIDATES.mailtoHref}
                className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#E53935] hover:bg-[#c62828] text-white text-xs sm:text-sm font-montserrat font-bold rounded-xl transition-colors shadow-md"
              >
                <Mail size={16} />
                {FOR_CANDIDATES.buttonLabel}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Employer Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm"
          >
            <EmployerEnquiryForm sourcePage="Dreams Global Group" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
