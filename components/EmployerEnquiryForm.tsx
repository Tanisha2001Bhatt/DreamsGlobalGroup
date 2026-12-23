'use client';

import { useState, useRef, useEffect } from 'react';
import PrivacyPolicyModal from '@/components/PrivacyPolicyModal';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Upload,
  X,
  FileText,
  ChevronDown,
  Check,
} from 'lucide-react';
import {
  FORM_CONFIRMATION_MESSAGE,
  FORM_INDUSTRIES_OPTIONS,
  FORM_SERVICES_OPTIONS,
  FORM_SOURCING_OPTIONS,
} from '@/lib/shared-content';

export const COUNTRY_CODES = [
  { dial: '+971', name: 'UAE', min: 7, max: 9 },
  { dial: '+966', name: 'Saudi Arabia', min: 9, max: 9 },
  { dial: '+968', name: 'Oman', min: 8, max: 8 },
  { dial: '+974', name: 'Qatar', min: 8, max: 8 },
  { dial: '+973', name: 'Bahrain', min: 8, max: 8 },
  { dial: '+965', name: 'Kuwait', min: 8, max: 8 },
  { dial: '+91', name: 'India', min: 10, max: 10 },
  { dial: '+977', name: 'Nepal', min: 9, max: 10 },
  { dial: '+92', name: 'Pakistan', min: 10, max: 10 },
  { dial: '+880', name: 'Bangladesh', min: 10, max: 10 },
  { dial: '+94', name: 'Sri Lanka', min: 9, max: 9 },
  { dial: '+256', name: 'Uganda', min: 9, max: 9 },
  { dial: '+233', name: 'Ghana', min: 9, max: 9 },
  { dial: '+44', name: 'United Kingdom', min: 10, max: 10 },
  { dial: '+49', name: 'Germany', min: 10, max: 11 },
  { dial: '+40', name: 'Romania', min: 9, max: 9 },
  { dial: '+48', name: 'Poland', min: 9, max: 9 },
  { dial: '+7', name: 'Russia', min: 10, max: 10 },
  { dial: '+60', name: 'Malaysia', min: 9, max: 10 },
  { dial: '+65', name: 'Singapore', min: 8, max: 8 },
  { dial: '+81', name: 'Japan', min: 10, max: 10 },
  { dial: '+82', name: 'South Korea', min: 9, max: 10 },
  { dial: '+61', name: 'Australia', min: 9, max: 9 },
  { dial: '+64', name: 'New Zealand', min: 8, max: 10 },
  { dial: '+1', name: 'USA / Canada', min: 10, max: 10 },
];

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx', '.xls', '.xlsx'];
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
]);

function isValidEmailFormat(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254 || trimmed.includes('..')) return false;
  const parts = trimmed.split('@');
  if (parts.length !== 2) return false;
  const [local] = parts;
  if (!local || local.startsWith('.') || local.endsWith('.')) return false;
  return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(trimmed);
}

function validateAttachment(selectedFile: File): string {
  const lower = selectedFile.name.toLowerCase();
  if (!ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
    return 'Invalid file format. Please attach a PDF, DOC, DOCX, XLS, or XLSX file.';
  }
  if (selectedFile.type && !ALLOWED_MIME_TYPES.has(selectedFile.type)) {
    return 'Unsupported file MIME type. Only PDF, Word, and Excel documents are accepted.';
  }
  if (selectedFile.size <= 0) {
    return 'The selected file is empty. Please choose a valid document.';
  }
  if (selectedFile.size > MAX_FILE_SIZE_BYTES) {
    return 'File size exceeds 5 MB. Please attach a smaller document.';
  }
  return '';
}

function FieldError({ msg }: { msg: string }) {
  if (!msg) return null;
  return (
    <p className="flex items-center gap-1 mt-1 text-xs text-[#E53935] font-inter" role="alert">
      <AlertCircle size={12} className="flex-shrink-0" />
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

interface DropdownOption {
  value: string;
  label: string;
}

function FormDropdown({
  value,
  placeholder,
  options,
  onChange,
  accentColor = '#243B93',
  buttonClassName = '',
  menuClassName = '',
  ariaLabel,
  allowClear = true,
}: {
  value: string;
  placeholder: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  accentColor?: string;
  buttonClassName?: string;
  menuClassName?: string;
  ariaLabel?: string;
  allowClear?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const allItems: DropdownOption[] = allowClear
    ? [{ value: '', label: placeholder }, ...options]
    : options;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        const currentIdx = allItems.findIndex((item) => item.value === value);
        setActiveIndex(currentIdx >= 0 ? currentIdx : 0);
      } else {
        setActiveIndex((prev) => (prev + 1) % allItems.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(allItems.length - 1);
      } else {
        setActiveIndex((prev) => (prev - 1 + allItems.length) % allItems.length);
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (open && activeIndex >= 0 && activeIndex < allItems.length) {
        e.preventDefault();
        onChange(allItems[activeIndex].value);
        setOpen(false);
      }
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
    }
  };

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          const currentIdx = allItems.findIndex((item) => item.value === value);
          setActiveIndex(currentIdx >= 0 ? currentIdx : 0);
        }}
        onKeyDown={handleKeyDown}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        className={`${inputCls()} flex items-center justify-between gap-2 text-left ${buttonClassName}`}
      >
        <span className={selectedOption ? 'text-[#0F172A] truncate' : 'text-gray-400 truncate'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          size={16}
          style={open ? { color: accentColor } : undefined}
          className={`text-slate-400 flex-shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className={`absolute left-0 right-0 top-full mt-1.5 z-40 max-h-60 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl py-1 ${menuClassName}`}
        >
          {allItems.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isFocused = idx === activeIndex;
            const isPlaceholderItem = allowClear && idx === 0;
            return (
              <li key={opt.value || '__clear__'}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  style={
                    isSelected && !isPlaceholderItem
                      ? { backgroundColor: `${accentColor}15`, color: accentColor }
                      : undefined
                  }
                  className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm font-inter flex items-center justify-between gap-2 transition-colors ${
                    isPlaceholderItem
                      ? 'text-slate-400 hover:bg-slate-50'
                      : isSelected
                      ? 'font-semibold'
                      : isFocused
                      ? 'bg-slate-100 text-[#0F172A]'
                      : 'text-[#0F172A] hover:bg-slate-50'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && !isPlaceholderItem && (
                    <Check size={14} style={{ color: accentColor }} className="flex-shrink-0" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function MultiServiceDropdown({
  selected,
  onChange,
  accentColor = '#243B93',
}: {
  selected: string[];
  onChange: (next: string[]) => void;
  accentColor?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const toggle = (item: string) => {
    if (selected.includes(item)) {
      onChange(selected.filter((s) => s !== item));
    } else {
      onChange([...selected, item]);
    }
  };

  const displayLabel =
    selected.length === 0
      ? 'Select one or more services'
      : selected.length === 1
      ? selected[0]
      : `${selected.length} services selected`;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Role or Service Required"
        className={`${inputCls()} flex items-center justify-between gap-2 text-left`}
      >
        <span className={selected.length > 0 ? 'text-[#0F172A] truncate' : 'text-gray-400 truncate'}>
          {displayLabel}
        </span>
        <ChevronDown
          size={16}
          style={open ? { color: accentColor } : undefined}
          className={`text-slate-400 flex-shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-multiselectable="true"
          className="absolute left-0 right-0 top-full mt-1.5 z-40 max-h-64 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl py-1"
        >
          {FORM_SERVICES_OPTIONS.map((opt) => {
            const isSelected = selected.includes(opt);
            return (
              <li key={opt}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => toggle(opt)}
                  style={
                    isSelected
                      ? { backgroundColor: `${accentColor}12`, color: accentColor }
                      : undefined
                  }
                  className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm font-inter flex items-center justify-between gap-2 transition-colors ${
                    isSelected ? 'font-semibold' : 'text-[#0F172A] hover:bg-slate-50'
                  }`}
                >
                  <span className="truncate">{opt}</span>
                  {isSelected && (
                    <Check size={14} style={{ color: accentColor }} className="flex-shrink-0" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

interface EmployerEnquiryFormProps {
  sourcePage: string;
  accentColor?: string;
}

export default function EmployerEnquiryForm({
  sourcePage,
  accentColor = '#243B93',
}: EmployerEnquiryFormProps) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [fileError, setFileError] = useState('');
  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0]);
  const [file, setFile] = useState<File | null>(null);
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [otherServiceText, setOtherServiceText] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const privacyVariant = sourcePage.includes('HR Consultancy')
    ? 'hr-consultancy'
    : sourcePage.includes('Recruitment Agency')
    ? 'recruitment-agency'
    : 'group';

  const [form, setForm] = useState({
    companyName: '',
    fullName: '',
    businessEmail: '',
    phoneDigits: '',
    vacancies: '',
    projectLocation: '',
    employmentPackage: '',
    targetJoiningDate: '',
    industry: '',
    preferredSourcingCountry: '',
    requirementDetails: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (
    name: string,
    value: string,
    code = countryCode
  ): string => {
    const trimmed = value.trim();
    switch (name) {
      case 'companyName':
        if (!trimmed) return '';
        if (trimmed.length < 2) return 'Company name must be at least 2 characters.';
        if (trimmed.length > 120) return 'Company name cannot exceed 120 characters.';
        return '';
      case 'fullName':
        if (trimmed.length < 2) return 'Contact person name is required.';
        if (trimmed.length > 100) return 'Contact person name cannot exceed 100 characters.';
        if (!/[A-Za-z\u00C0-\u024F\u0600-\u06FF]{2,}/.test(trimmed)) {
          return 'Please enter a valid name containing letters.';
        }
        return '';
      case 'businessEmail':
        return isValidEmailFormat(trimmed)
          ? ''
          : 'Please enter a valid work email address.';
      case 'phoneDigits': {
        const digits = value.replace(/\D/g, '');
        if (digits.length < code.min) {
          return `Minimum ${code.min} digits required for ${code.name}.`;
        }
        if (digits.length > code.max) {
          return `Maximum ${code.max} digits allowed for ${code.name}.`;
        }
        return '';
      }
      case 'vacancies': {
        if (!trimmed) return '';
        if (trimmed.length > 60) return 'Cannot exceed 60 characters.';
        if (/^-?\d+$/.test(trimmed) && Number(trimmed) <= 0) {
          return 'Number of vacancies must be at least 1.';
        }
        return '';
      }
      case 'requirementDetails': {
        if (trimmed.length < 10) {
          return 'Please provide at least 10 characters of additional details.';
        }
        if (trimmed.length > 2000) {
          return 'Additional details cannot exceed 2000 characters.';
        }
        const compact = trimmed.replace(/\s+/g, '');
        if (new Set(compact).size < 3) {
          return 'Please provide meaningful requirement details.';
        }
        return '';
      }
      default:
        return '';
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name } = e.target;
    let { value } = e.target;

    if (name === 'phoneDigits') {
      value = value.replace(/\D/g, '').slice(0, countryCode.max);
    }

    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const selected = e.target.files?.[0];
    if (!selected) {
      setFile(null);
      return;
    }
    const err = validateAttachment(selected);
    if (err) {
      setFileError(err);
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setFile(selected);
  };

  const clearFile = () => {
    setFile(null);
    setFileError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    const fieldsToValidate = [
      'companyName',
      'fullName',
      'businessEmail',
      'phoneDigits',
      'vacancies',
      'requirementDetails',
    ] as const;

    const newErrors: Record<string, string> = {};
    const newTouched: Record<string, boolean> = { ...touched };

    for (const key of fieldsToValidate) {
      newErrors[key] = validateField(key, form[key]);
      newTouched[key] = true;
    }

    if (!privacyConsent) {
      newErrors.privacyConsent = 'Please confirm your privacy consent before submitting.';
      newTouched.privacyConsent = true;
    }

    setErrors(newErrors);
    setTouched(newTouched);

    const firstInvalidKey = fieldsToValidate.find((k) => Boolean(newErrors[k]));
    if (firstInvalidKey || newErrors.privacyConsent || fileError) {
      if (firstInvalidKey && formRef.current) {
        const el = formRef.current.querySelector<HTMLElement>(`[name="${firstInvalidKey}"]`);
        el?.focus();
      }
      return;
    }

    const combinedServices = [
      ...selectedServices,
      ...(selectedServices.includes('Other') && otherServiceText.trim()
        ? [`Details: ${otherServiceText.trim()}`]
        : []),
    ].join(', ');

    setLoading(true);
    try {
      const payload = new FormData();
      payload.append('sourcePage', sourcePage);
      payload.append('companyWebsite', companyWebsite);
      payload.append('companyName', form.companyName.trim());
      payload.append('fullName', form.fullName.trim());
      payload.append('businessEmail', form.businessEmail.trim());
      payload.append('phoneWhatsApp', `${countryCode.dial} ${form.phoneDigits.trim()}`);
      payload.append('serviceRequired', combinedServices);
      payload.append('vacancies', form.vacancies.trim());
      payload.append('projectLocation', form.projectLocation.trim());
      payload.append('employmentPackage', form.employmentPackage.trim());
      payload.append('targetJoiningDate', form.targetJoiningDate.trim());
      payload.append('industry', form.industry);
      payload.append('preferredSourcingCountry', form.preferredSourcingCountry);
      payload.append('requirementDetails', form.requirementDetails.trim());
      if (file) {
        payload.append('attachment', file);
      }

      const res = await fetch('/api/contact', {
        method: 'POST',
        body: payload,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setServerError(data.error || 'Failed to submit enquiry. Please try again.');
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError('Network connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12 px-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5 text-green-600">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="font-montserrat font-extrabold text-[#0F172A] text-2xl mb-3">
          Enquiry Received
        </h3>
        <p className="text-[#64748B] font-inter text-sm max-w-md mx-auto mb-7 leading-relaxed">
          {FORM_CONFIRMATION_MESSAGE}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFile(null);
            setFileError('');
            setCompanyWebsite('');
            setSelectedServices([]);
            setOtherServiceText('');
            setPrivacyConsent(false);
            setForm({
              companyName: '',
              fullName: '',
              businessEmail: '',
              phoneDigits: '',
              vacancies: '',
              projectLocation: '',
              employmentPackage: '',
              targetJoiningDate: '',
              industry: '',
              preferredSourcingCountry: '',
              requirementDetails: '',
            });
            setTouched({});
            setErrors({});
          }}
          style={{ backgroundColor: accentColor }}
          className="px-6 py-2.5 text-white text-xs font-montserrat font-bold rounded-xl hover:opacity-90 transition-opacity"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6 pb-4 border-b border-gray-200">
        <h3 className="font-montserrat font-extrabold text-[#0F172A] text-xl sm:text-2xl mb-1">
          Employer Enquiry Form
        </h3>
        <p className="text-[#64748B] text-xs sm:text-sm font-inter">
          Share your workforce requirements below and our recruitment team will review them and discuss suitable sourcing support.
        </p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="companyWebsite">Company Website</label>
          <input
            id="companyWebsite"
            type="text"
            name="companyWebsite"
            value={companyWebsite}
            onChange={(e) => setCompanyWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="pt-1 pb-1 border-b border-slate-200/80 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-[#243B93] text-white text-[10px] font-montserrat font-extrabold flex items-center justify-center">
            1
          </span>
          <span className="text-xs font-montserrat font-extrabold uppercase tracking-wider text-[#0B1536]">
            Contact Information
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
              Company Name
            </label>
            <input
              type="text"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={120}
              aria-invalid={Boolean(errors.companyName && touched.companyName)}
              placeholder="Your company name"
              className={inputCls(errors.companyName && touched.companyName ? errors.companyName : '')}
            />
            {touched.companyName && <FieldError msg={errors.companyName} />}
          </div>
          <div>
            <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
              Contact Person <span className="text-[#E53935]">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={100}
              aria-invalid={Boolean(errors.fullName && touched.fullName)}
              placeholder="Your full name"
              className={inputCls(errors.fullName && touched.fullName ? errors.fullName : '')}
            />
            {touched.fullName && <FieldError msg={errors.fullName} />}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
              Work Email <span className="text-[#E53935]">*</span>
            </label>
            <input
              type="email"
              name="businessEmail"
              value={form.businessEmail}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={254}
              aria-invalid={Boolean(errors.businessEmail && touched.businessEmail)}
              placeholder="name@company.com"
              className={inputCls(errors.businessEmail && touched.businessEmail ? errors.businessEmail : '')}
            />
            {touched.businessEmail && <FieldError msg={errors.businessEmail} />}
          </div>
          <div>
            <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
              Phone Number <span className="text-[#E53935]">*</span>
            </label>
            <div className="flex gap-2">
              <div className="w-28 sm:w-32 flex-shrink-0">
                <FormDropdown
                  value={countryCode.dial}
                  placeholder="Code"
                  ariaLabel="Country dial code"
                  allowClear={false}
                  accentColor={accentColor}
                  buttonClassName="px-2.5 text-xs"
                  menuClassName="min-w-[200px]"
                  options={COUNTRY_CODES.map((c) => ({
                    value: c.dial,
                    label: `${c.name} (${c.dial})`,
                  }))}
                  onChange={(dial) => {
                    const found = COUNTRY_CODES.find((c) => c.dial === dial);
                    if (found) {
                      setCountryCode(found);
                      const trimmedDigits = form.phoneDigits.slice(0, found.max);
                      setForm((prev) => ({ ...prev, phoneDigits: trimmedDigits }));
                      if (touched.phoneDigits || trimmedDigits.length > 0) {
                        setTouched((prev) => ({ ...prev, phoneDigits: true }));
                        setErrors((prev) => ({
                          ...prev,
                          phoneDigits: validateField('phoneDigits', trimmedDigits, found),
                        }));
                      }
                    }
                  }}
                />
              </div>
              <input
                type="tel"
                inputMode="numeric"
                name="phoneDigits"
                value={form.phoneDigits}
                onChange={handleChange}
                onBlur={handleBlur}
                maxLength={countryCode.max}
                aria-invalid={Boolean(errors.phoneDigits && touched.phoneDigits)}
                placeholder="501234567"
                className={inputCls(errors.phoneDigits && touched.phoneDigits ? errors.phoneDigits : '')}
              />
            </div>
            {touched.phoneDigits && <FieldError msg={errors.phoneDigits} />}
          </div>
        </div>

        <div className="pt-3 pb-1 border-b border-slate-200/80 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-[#243B93] text-white text-[10px] font-montserrat font-extrabold flex items-center justify-center">
            2
          </span>
          <span className="text-xs font-montserrat font-extrabold uppercase tracking-wider text-[#0B1536]">
            Workforce &amp; Role Requirements
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
              Role or Service Required
            </label>
            <MultiServiceDropdown
              selected={selectedServices}
              onChange={setSelectedServices}
              accentColor={accentColor}
            />
            {selectedServices.includes('Other') && (
              <input
                type="text"
                maxLength={120}
                value={otherServiceText}
                onChange={(e) => setOtherServiceText(e.target.value)}
                placeholder="Specify other role or service"
                className={`${inputCls()} mt-2`}
              />
            )}
          </div>
          <div>
            <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
              Number of Vacancies <span className="text-slate-400 font-normal normal-case">(if applicable)</span>
            </label>
            <input
              type="text"
              name="vacancies"
              value={form.vacancies}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={60}
              aria-invalid={Boolean(errors.vacancies && touched.vacancies)}
              placeholder="Example: 15 technicians, 2 supervisors."
              className={inputCls(errors.vacancies && touched.vacancies ? errors.vacancies : '')}
            />
            {touched.vacancies && <FieldError msg={errors.vacancies} />}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
              Work Location
            </label>
            <input
              type="text"
              name="projectLocation"
              value={form.projectLocation}
              onChange={handleChange}
              maxLength={120}
              placeholder="Country, city or project location"
              className={inputCls()}
            />
          </div>
          <div>
            <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
              Employment Package <span className="text-slate-400 font-normal normal-case">(if applicable)</span>
            </label>
            <input
              type="text"
              name="employmentPackage"
              value={form.employmentPackage}
              onChange={handleChange}
              maxLength={120}
              placeholder="Example: salary, currency, accommodation, meals, transport and benefits."
              className={inputCls()}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
              Preferred Timeline
            </label>
            <input
              type="text"
              name="targetJoiningDate"
              value={form.targetJoiningDate}
              onChange={handleChange}
              maxLength={80}
              placeholder="Example: immediate or within 30 days."
              className={inputCls()}
            />
          </div>
          <div>
            <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
              Industry
            </label>
            <FormDropdown
              value={form.industry}
              placeholder="Select industry sector"
              ariaLabel="Industry"
              accentColor={accentColor}
              options={FORM_INDUSTRIES_OPTIONS.map((title) => ({ value: title, label: title }))}
              onChange={(val) => setForm((prev) => ({ ...prev, industry: val }))}
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
            Preferred Sourcing <span className="text-slate-400 font-normal normal-case">(optional)</span>
          </label>
          <FormDropdown
            value={form.preferredSourcingCountry}
            placeholder="Select preferred sourcing market"
            ariaLabel="Preferred Sourcing"
            accentColor={accentColor}
            options={FORM_SOURCING_OPTIONS.map((sc) => ({
              value: sc,
              label: sc,
            }))}
            onChange={(val) =>
              setForm((prev) => ({ ...prev, preferredSourcingCountry: val }))
            }
          />
        </div>

        <div className="pt-3 pb-1 border-b border-slate-200/80 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-[#243B93] text-white text-[10px] font-montserrat font-extrabold flex items-center justify-center">
            3
          </span>
          <span className="text-xs font-montserrat font-extrabold uppercase tracking-wider text-[#0B1536]">
            Additional Details &amp; Attachment
          </span>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide">
              Additional Details <span className="text-[#E53935]">*</span>
            </label>
            <span className="text-[10px] font-inter text-slate-400">
              {form.requirementDetails.length}/2000
            </span>
          </div>
          <textarea
            name="requirementDetails"
            value={form.requirementDetails}
            onChange={handleChange}
            onBlur={handleBlur}
            rows={4}
            maxLength={2000}
            aria-invalid={Boolean(errors.requirementDetails && touched.requirementDetails)}
            placeholder="Role specifications, experience, duty hours, employment terms and other details."
            className={inputCls(errors.requirementDetails && touched.requirementDetails ? errors.requirementDetails : '')}
          />
          {touched.requirementDetails && <FieldError msg={errors.requirementDetails} />}
        </div>

        <div>
          <label className="block text-[11px] font-montserrat font-bold text-[#475569] uppercase tracking-wide mb-1">
            Job Description or Vacancy List <span className="text-slate-400 font-normal normal-case">(optional)</span>
          </label>
          {file ? (
            <div className="flex items-center justify-between gap-3 p-3.5 bg-white border border-slate-200 rounded-xl">
              <div className="flex items-center gap-3 min-w-0">
                <FileText size={18} style={{ color: accentColor }} className="flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-montserrat font-semibold text-[#0F172A] truncate">
                    {file.name}
                  </div>
                  <div className="text-[11px] text-slate-400 font-inter">
                    {(file.size / 1024).toFixed(1)} KB
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={clearFile}
                className="p-1.5 text-slate-400 hover:text-[#E53935] rounded-lg hover:bg-slate-100 transition-colors"
                aria-label="Remove attached file"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <div className="relative border-2 border-dashed border-gray-200 rounded-xl p-4 bg-white hover:border-[#243B93]/40 transition-colors flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Upload size={18} style={{ color: accentColor }} />
                <div>
                  <div className="text-xs font-montserrat font-semibold text-[#0F172A]">
                    Choose file to attach (PDF, DOC, DOCX, XLS, XLSX)
                  </div>
                  <div className="text-[10px] text-gray-400 font-inter">
                    Optional, maximum file size 5 MB
                  </div>
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.xls,.xlsx"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          )}
          <FieldError msg={fileError} />
        </div>

        {/* Privacy Consent */}
        <div>
          <label className="flex items-start gap-2.5 text-xs text-[#475569] font-inter cursor-pointer">
            <input
              type="checkbox"
              checked={privacyConsent}
              onChange={(e) => {
                setPrivacyConsent(e.target.checked);
                if (e.target.checked) {
                  setErrors((prev) => ({ ...prev, privacyConsent: '' }));
                }
              }}
              className="mt-0.5 rounded border-slate-300 text-[#243B93] focus:ring-[#243B93]"
            />
            <span>
              I consent to {sourcePage} using the submitted enquiry details to respond to this workforce requirement. Please read our{' '}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowPrivacyModal(true);
                }}
                className="font-semibold text-[#243B93] underline underline-offset-2 hover:text-[#C62828]"
              >
                Privacy Policy
              </button>{' '}
              to see how we use the information you submit.
            </span>
          </label>
          {touched.privacyConsent && <FieldError msg={errors.privacyConsent} />}
        </div>

        {serverError && (
          <div className="flex items-center gap-2 p-3 bg-red-50 text-[#E53935] text-xs font-inter rounded-xl border border-red-200" role="alert">
            <AlertCircle size={14} className="flex-shrink-0" />
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{ backgroundColor: accentColor }}
          className="w-full py-4 text-white font-montserrat font-bold text-sm rounded-xl hover:opacity-95 transition-all duration-200 hover:shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Submitting Enquiry...
            </>
          ) : (
            <>
              <Send size={18} /> Send Enquiry
            </>
          )}
        </button>
      </form>

      <PrivacyPolicyModal
        open={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
        variant={privacyVariant}
      />
    </>
  );
}
