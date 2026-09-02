'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { MapPin, Phone, Mail, Globe, Send, CheckCircle2, AlertCircle, Loader2, Upload, UserPlus, Building, X } from 'lucide-react';

const COUNTRY_CODES = [
  { dial: '+971', name: 'UAE', iso: 'ae', min: 7, max: 9 },
  { dial: '+91', name: 'India', iso: 'in', min: 10, max: 10 },
  { dial: '+92', name: 'Pakistan', iso: 'pk', min: 10, max: 10 },
  { dial: '+880', name: 'Bangladesh', iso: 'bd', min: 10, max: 10 },
  { dial: '+977', name: 'Nepal', iso: 'np', min: 9, max: 10 },
  { dial: '+233', name: 'Ghana', iso: 'gh', min: 9, max: 9 },
  { dial: '+256', name: 'Uganda', iso: 'ug', min: 9, max: 9 },
  { dial: '+254', name: 'Kenya', iso: 'ke', min: 9, max: 9 },
  { dial: '+255', name: 'Tanzania', iso: 'tz', min: 9, max: 9 },
  { dial: '+257', name: 'Burundi', iso: 'bi', min: 8, max: 8 },
  { dial: '+966', name: 'Saudi Arabia', iso: 'sa', min: 9, max: 9 },
  { dial: '+974', name: 'Qatar', iso: 'qa', min: 8, max: 8 },
  { dial: '+965', name: 'Kuwait', iso: 'kw', min: 8, max: 8 },
  { dial: '+973', name: 'Bahrain', iso: 'bh', min: 8, max: 8 },
  { dial: '+968', name: 'Oman', iso: 'om', min: 8, max: 8 },
];

const INDUSTRIES_LIST = [
  'Facilities Management',
  'Construction and Architecture',
  'Hospitality',
  'Catering and Food Services',
  'Power, Gas, Water Treatment and Petrochemicals',
  'Manufacturing and Production',
  'Logistics, Warehousing and Transportation',
  'Heavy Equipment, Automotive and Mechanical Trades',
  'Electrical, Welding and Industrial Trades',
  'Garments and Textiles',
  'ICT and BPO',
  'Administration, Finance and Management',
  'Medical and Healthcare',
  'Other Industry',
];

const SERVICES_LIST = [
  'Overseas Recruitment',
  'UAE Local Recruitment',
  'Bulk Manpower Recruitment',
  'White-Collar Recruitment',
  'Project Mobilisation',
  'Candidate Screening and Shortlisting',
  'Interview and Trade-Test Coordination',
  'Recruitment Documentation Coordination',
  'Workforce Planning',
  'Executive and Professional Search',
  'HR Consultancy',
  'Post-Placement Support',
];

const SOURCE_COUNTRIES = [
  'India',
  'Nepal',
  'Pakistan',
  'Bangladesh',
  'Ghana',
  'Uganda',
  'Kenya',
  'Tanzania',
  'Burundi',
  'UAE Local Sourcing',
  'Multiple Countries',
];

function FieldError({ msg }: { msg: string }) {
  if (!msg) return null;
  return (
    <p className="flex items-center gap-1 mt-1 text-xs text-[#E53935] font-inter">
      <AlertCircle size={11} className="flex-shrink-0" />
      {msg}
    </p>
  );
}

function inputCls(err?: string) {
  return `w-full px-3.5 py-2.5 bg-white border rounded-xl text-xs sm:text-sm font-inter text-[#0F172A] placeholder:text-gray-400 focus:outline-none transition-colors ${
    err
      ? 'border-[#E53935] focus:border-[#E53935] focus:ring-2 focus:ring-[#E53935]/15'
      : 'border-gray-200 focus:border-[#243B93] focus:ring-2 focus:ring-[#243B93]/15'
  }`;
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [cvSubmitted, setCvSubmitted] = useState(false);

  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0]);
  const [file, setFile] = useState<File | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    designation: '',
    businessEmail: '',
    phoneDigits: '',
    projectLocation: '',
    industry: '',
    serviceRequired: '',
    vacancies: '',
    targetJoiningDate: '',
    preferredSourcingCountry: '',
    requirementDetails: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string) => {
    switch (name) {
      case 'fullName':
        return value.trim().length >= 2 ? '' : 'Full name is required.';
      case 'businessEmail':
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
          ? ''
          : 'Valid business email is required.';
      case 'phoneDigits':
        return value.replace(/\D/g, '').length >= countryCode.min
          ? ''
          : `Minimum ${countryCode.min} digits required for ${countryCode.name}.`;
      case 'requirementDetails':
        return value.trim().length >= 10 ? '' : 'Please provide at least 10 characters detailing your requirement.';
      default:
        return '';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    const newErrors: Record<string, string> = {
      fullName: validateField('fullName', form.fullName),
      businessEmail: validateField('businessEmail', form.businessEmail),
      phoneDigits: validateField('phoneDigits', form.phoneDigits),
      requirementDetails: validateField('requirementDetails', form.requirementDetails),
    };

    setErrors(newErrors);
    setTouched({ fullName: true, businessEmail: true, phoneDigits: true, requirementDetails: true });

    if (Object.values(newErrors).some(Boolean)) return;

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          companyName: form.companyName.trim(),
          designation: form.designation.trim(),
          businessEmail: form.businessEmail.trim(),
          phoneWhatsApp: `${countryCode.dial} ${form.phoneDigits.trim()}`,
          projectLocation: form.projectLocation.trim(),
          industry: form.industry,
          serviceRequired: form.serviceRequired,
          vacancies: form.vacancies.trim(),
          targetJoiningDate: form.targetJoiningDate,
          preferredSourcingCountry: form.preferredSourcingCountry,
          requirementDetails: form.requirementDetails.trim(),
          fileName: file ? file.name : '',
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setServerError(data.error || 'Failed to submit requisition. Please try again.');
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError('Network connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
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
            Contact Dreams Global Group
          </h2>
          <p className="text-[#64748B] text-base max-w-2xl mx-auto font-inter leading-relaxed">
            Tell us about your workforce requirement and our recruitment team will contact you to discuss the next steps. Candidates may use the separate candidate registration option to submit their CVs for suitable opportunities.
          </p>
        </motion.div>

        {/* Office Location Cards (Dubai, Sharjah, Abu Dhabi) */}
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {/* Dubai */}
          <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 bg-[#243B93] rounded-xl flex items-center justify-center text-white flex-shrink-0 mt-0.5">
              <Building size={18} />
            </div>
            <div>
              <div className="text-[#243B93] text-xs font-montserrat font-extrabold uppercase tracking-wider mb-0.5">
                Dubai
              </div>
              <h4 className="font-montserrat font-bold text-[#0F172A] text-sm">
                Recruitment Agency and Group Coordination
              </h4>
              <p className="text-[#64748B] text-xs font-inter mt-1">
                Atrium Center, Bur Dubai, Dubai, UAE
              </p>
            </div>
          </div>

          {/* Sharjah */}
          <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 bg-[#E53935] rounded-xl flex items-center justify-center text-white flex-shrink-0 mt-0.5">
              <Building size={18} />
            </div>
            <div>
              <div className="text-[#E53935] text-xs font-montserrat font-extrabold uppercase tracking-wider mb-0.5">
                Sharjah
              </div>
              <h4 className="font-montserrat font-bold text-[#0F172A] text-sm">
                HR Consultancy - SAIF Zone
              </h4>
              <p className="text-[#64748B] text-xs font-inter mt-1">
                Established Dec 2018 | SAIF Zone, Sharjah
              </p>
            </div>
          </div>

          {/* Abu Dhabi */}
          <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 bg-[#0EA5E9] rounded-xl flex items-center justify-center text-white flex-shrink-0 mt-0.5">
              <Building size={18} />
            </div>
            <div>
              <div className="text-[#0EA5E9] text-xs font-montserrat font-extrabold uppercase tracking-wider mb-0.5">
                Abu Dhabi
              </div>
              <h4 className="font-montserrat font-bold text-[#0F172A] text-sm">
                HR Consultancy
              </h4>
              <p className="text-[#64748B] text-xs font-inter mt-1">
                Licensed for Human Resources Consultancy
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          
          {/* Left Column – Main Contact Details & Candidate CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Main Contact Card */}
            <div className="bg-gradient-to-br from-[#243B93] to-[#1a2d7a] rounded-2xl p-7 text-white shadow-xl">
              <h3 className="font-montserrat font-extrabold text-xl mb-1">
                Dreams Global Recruitment Agency
              </h3>
              <p className="text-white/70 text-xs font-inter mb-6">
                Group Operations & Head Office
              </p>

              <div className="space-y-4 border-t border-white/15 pt-5 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#0EA5E9] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-montserrat font-bold text-white text-xs">Address</div>
                    <address className="not-italic text-white/80 font-inter text-xs leading-relaxed mt-0.5">
                      Atrium Center, Office 207, 2nd Floor,<br />
                      Khalid Bin Al Waleed Road,<br />
                      Bur Dubai, Dubai, United Arab Emirates
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-[#0EA5E9] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-montserrat font-bold text-white text-xs">Telephone & Mobile</div>
                    <div className="text-white/80 font-inter text-xs mt-0.5 space-y-0.5">
                      <a href="tel:+97143464819" className="block hover:text-white">+971 4 346 4819 (Landline)</a>
                      <a href="tel:+971527071599" className="block hover:text-white">+971 52 707 1599 (Mobile & WhatsApp)</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-[#0EA5E9] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-montserrat font-bold text-white text-xs">Email Addresses</div>
                    <div className="text-white/80 font-inter text-xs mt-0.5 space-y-0.5">
                      <a href="mailto:info@dreamsglobalhr.com" className="block hover:text-white">info@dreamsglobalhr.com</a>
                      <a href="mailto:indira@dreamsglobalhr.com" className="block hover:text-white">indira@dreamsglobalhr.com</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe size={18} className="text-[#0EA5E9] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-montserrat font-bold text-white text-xs">Website</div>
                    <span className="text-white/80 font-inter text-xs">www.dreamsglobalgroup.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Candidate Call to Action Card */}
            <div className="bg-[#F8FAFC] border-2 border-[#E53935]/20 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 bg-[#E53935]/10 rounded-xl flex items-center justify-center text-[#E53935]">
                  <UserPlus size={20} />
                </div>
                <h4 className="font-montserrat font-bold text-[#0F172A] text-base">
                  Looking for an Opportunity?
                </h4>
              </div>
              <p className="text-[#64748B] text-xs font-inter leading-relaxed mb-4">
                Submit your CV for suitable current or future requirements. Submission does not guarantee selection or employment. Please provide accurate information and do not submit original identity documents unless requested through an authorised recruitment process.
              </p>
              <button
                onClick={() => setCvModalOpen(true)}
                className="w-full py-3 bg-[#E53935] text-white font-montserrat font-bold text-xs rounded-xl hover:bg-[#c62828] transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                Submit Your CV
              </button>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden h-48 bg-gray-100 border border-gray-200 shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.2748851929257!2d55.29183!3d25.2609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f432b0f4e1b5b%3A0x0!2sBur%20Dubai%2C%20Dubai!5e0!3m2!1sen!2sae!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Dreams Global Group Bur Dubai Office Location"
              />
            </div>
          </motion.div>

          {/* Right Column – 13-Field Employer Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-md">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="font-montserrat font-bold text-[#0F172A] text-xl mb-2">
                    Requisition Submitted Successfully
                  </h3>
                  <p className="text-[#64748B] text-sm font-inter max-w-md mx-auto leading-relaxed mb-6">
                    Thank you for sharing your manpower requirement. Our recruitment team will review the details and contact you within 24 business hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        fullName: '', companyName: '', designation: '', businessEmail: '', phoneDigits: '',
                        projectLocation: '', industry: '', serviceRequired: '', vacancies: '',
                        targetJoiningDate: '', preferredSourcingCountry: '', requirementDetails: ''
                      });
                      setFile(null);
                      setErrors({});
                      setTouched({});
                    }}
                    className="px-6 py-2.5 bg-[#243B93] text-white text-xs font-montserrat font-bold rounded-xl hover:bg-[#1a2d7a] transition-colors"
                  >
                    Submit Another Requirement
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-6 border-b border-gray-200 pb-4">
                    <h3 className="font-montserrat font-extrabold text-[#0F172A] text-xl sm:text-2xl mb-1">
                      Employer Enquiry Form
                    </h3>
                    <p className="text-[#64748B] text-xs font-inter">
                      Submit your manpower requirement details directly to our UAE recruitment desk.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {/* Row 1: Full name + Company name */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                          1. Full Name <span className="text-[#E53935]">*</span>
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          value={form.fullName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Your full name"
                          className={inputCls(errors.fullName && touched.fullName ? errors.fullName : '')}
                        />
                        {touched.fullName && <FieldError msg={errors.fullName} />}
                      </div>

                      <div>
                        <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                          2. Company Name
                        </label>
                        <input
                          type="text"
                          name="companyName"
                          value={form.companyName}
                          onChange={handleChange}
                          placeholder="Your company name"
                          className={inputCls()}
                        />
                      </div>
                    </div>

                    {/* Row 2: Designation + Business email */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                          3. Designation
                        </label>
                        <input
                          type="text"
                          name="designation"
                          value={form.designation}
                          onChange={handleChange}
                          placeholder="e.g. HR Manager / Operations Director"
                          className={inputCls()}
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                          4. Business Email <span className="text-[#E53935]">*</span>
                        </label>
                        <input
                          type="email"
                          name="businessEmail"
                          value={form.businessEmail}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="official@company.com"
                          className={inputCls(errors.businessEmail && touched.businessEmail ? errors.businessEmail : '')}
                        />
                        {touched.businessEmail && <FieldError msg={errors.businessEmail} />}
                      </div>
                    </div>

                    {/* Row 3: Phone & WhatsApp + Country/Project Location */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                          5. Telephone & WhatsApp Number <span className="text-[#E53935]">*</span>
                        </label>
                        <div className="flex gap-2">
                          <select
                            value={countryCode.dial}
                            onChange={(e) => {
                              const found = COUNTRY_CODES.find(c => c.dial === e.target.value);
                              if (found) setCountryCode(found);
                            }}
                            className="bg-white border border-gray-200 rounded-xl px-2 text-xs font-inter text-[#0F172A] focus:outline-none cursor-pointer"
                          >
                            {COUNTRY_CODES.map(c => (
                              <option key={c.dial} value={c.dial}>{c.dial} ({c.name})</option>
                            ))}
                          </select>
                          <input
                            type="tel"
                            name="phoneDigits"
                            value={form.phoneDigits}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Phone number"
                            className={`flex-1 ${inputCls(errors.phoneDigits && touched.phoneDigits ? errors.phoneDigits : '')}`}
                          />
                        </div>
                        {touched.phoneDigits && <FieldError msg={errors.phoneDigits} />}
                      </div>

                      <div>
                        <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                          6. Country and Project Location
                        </label>
                        <input
                          type="text"
                          name="projectLocation"
                          value={form.projectLocation}
                          onChange={handleChange}
                          placeholder="e.g. Dubai / Abu Dhabi / Riyadh"
                          className={inputCls()}
                        />
                      </div>
                    </div>

                    {/* Row 4: Industry + Service Required */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                          7. Industry
                        </label>
                        <select
                          name="industry"
                          value={form.industry}
                          onChange={handleChange}
                          className={inputCls()}
                        >
                          <option value="">Select industry sector</option>
                          {INDUSTRIES_LIST.map(ind => (
                            <option key={ind} value={ind}>{ind}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                          8. Service Required
                        </label>
                        <select
                          name="serviceRequired"
                          value={form.serviceRequired}
                          onChange={handleChange}
                          className={inputCls()}
                        >
                          <option value="">Select service required</option>
                          {SERVICES_LIST.map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 5: Vacancies + Target joining date */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                          9. Job Categories & Vacancies Count
                        </label>
                        <input
                          type="text"
                          name="vacancies"
                          value={form.vacancies}
                          onChange={handleChange}
                          placeholder="e.g. 50 Electricians, 20 Plumbers"
                          className={inputCls()}
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                          10. Target Joining Date
                        </label>
                        <input
                          type="text"
                          name="targetJoiningDate"
                          value={form.targetJoiningDate}
                          onChange={handleChange}
                          placeholder="e.g. Immediate / Next month"
                          className={inputCls()}
                        />
                      </div>
                    </div>

                    {/* Row 6: Preferred sourcing country */}
                    <div>
                      <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                        11. Preferred Sourcing Country, If Any
                      </label>
                      <select
                        name="preferredSourcingCountry"
                        value={form.preferredSourcingCountry}
                        onChange={handleChange}
                        className={inputCls()}
                      >
                        <option value="">Select preferred sourcing market</option>
                        {SOURCE_COUNTRIES.map(sc => (
                          <option key={sc} value={sc}>{sc}</option>
                        ))}
                      </select>
                    </div>

                    {/* Row 7: Requirement details */}
                    <div>
                      <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                        12. Requirement Details <span className="text-[#E53935]">*</span>
                      </label>
                      <textarea
                        name="requirementDetails"
                        value={form.requirementDetails}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        rows={4}
                        placeholder="Detail candidate profile, salary budget, duty hours, benefits, and specifications..."
                        className={inputCls(errors.requirementDetails && touched.requirementDetails ? errors.requirementDetails : '')}
                      />
                      {touched.requirementDetails && <FieldError msg={errors.requirementDetails} />}
                    </div>

                    {/* Row 8: Upload Manpower Requisition or Job Description */}
                    <div>
                      <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
                        13. Upload Manpower Requisition or Job Description
                      </label>
                      <div className="relative border-2 border-dashed border-gray-200 rounded-xl p-4 bg-white hover:border-[#243B93]/40 transition-colors flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Upload size={18} className="text-[#243B93]" />
                          <div>
                            <div className="text-xs font-montserrat font-semibold text-[#0F172A]">
                              {file ? file.name : 'Choose file to attach (PDF, DOCX, XLSX)'}
                            </div>
                            <div className="text-[10px] text-gray-400 font-inter">
                              {file ? `${(file.size / 1024).toFixed(1)} KB` : 'Maximum file size: 10MB'}
                            </div>
                          </div>
                        </div>
                        <input
                          type="file"
                          onChange={handleFileChange}
                          accept=".pdf,.doc,.docx,.xls,.xlsx"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Server Error Display */}
                    {serverError && (
                      <div className="flex items-center gap-2 p-3 bg-red-50 text-[#E53935] text-xs font-inter rounded-xl border border-red-200">
                        <AlertCircle size={14} className="flex-shrink-0" />
                        {serverError}
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-[#243B93] text-white font-montserrat font-bold text-sm rounded-xl hover:bg-[#1a2d7a] transition-all duration-200 hover:shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <><Loader2 size={18} className="animate-spin" /> Submitting Requisition...</>
                      ) : (
                        <><Send size={18} /> Send Requirement</>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>

        </div>
      </div>

      {/* Candidate CV Modal */}
      {cvModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative shadow-2xl">
            <button
              onClick={() => setCvModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-[#E53935]/10 text-[#E53935] rounded-full flex items-center justify-center mx-auto mb-3">
                <UserPlus size={24} />
              </div>
              <h3 className="font-montserrat font-extrabold text-[#0F172A] text-lg mb-1">
                Candidate CV Registration
              </h3>
              <p className="text-xs text-[#64748B] font-inter">
                Submit your CV to Dreams Global Recruitment Agency database.
              </p>
            </div>

            {cvSubmitted ? (
              <div className="text-center py-6">
                <CheckCircle2 size={40} className="text-green-600 mx-auto mb-3" />
                <h4 className="font-montserrat font-bold text-sm text-[#0F172A] mb-1">CV Received</h4>
                <p className="text-xs text-[#64748B] font-inter mb-4">
                  Thank you for submitting your profile. Our recruitment officers will contact you when a matching position opens.
                </p>
                <button
                  onClick={() => {
                    setCvSubmitted(false);
                    setCvModalOpen(false);
                  }}
                  className="px-5 py-2 bg-[#243B93] text-white text-xs font-montserrat font-semibold rounded-xl"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setCvSubmitted(true); }} className="space-y-3">
                <div>
                  <label className="block text-[10px] font-montserrat font-bold uppercase text-[#475569] mb-1">Full Name *</label>
                  <input required type="text" placeholder="Candidate full name" className={inputCls()} />
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat font-bold uppercase text-[#475569] mb-1">Email / Phone *</label>
                  <input required type="text" placeholder="Email or WhatsApp number" className={inputCls()} />
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat font-bold uppercase text-[#475569] mb-1">Current Profession / Trade *</label>
                  <input required type="text" placeholder="e.g. Electrician, Mason, Waiter, Nurse" className={inputCls()} />
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat font-bold uppercase text-[#475569] mb-1">Attach Resume / CV *</label>
                  <input required type="file" accept=".pdf,.doc,.docx" className="w-full text-xs text-[#475569]" />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#E53935] text-white font-montserrat font-bold text-xs rounded-xl hover:bg-[#c62828] transition-colors mt-2"
                >
                  Submit Your CV
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
