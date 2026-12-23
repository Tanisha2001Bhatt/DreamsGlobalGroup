'use client';

import { useEffect } from 'react';
import { X, ShieldCheck, Mail } from 'lucide-react';
import {
  PRIVACY_POLICY_CONFIGS,
  PRIVACY_SHARED_SECTIONS,
  PRIVACY_CONTACT_EMAIL,
  type PrivacyPolicyVariant,
} from '@/lib/privacy-policy-data';

export default function PrivacyPolicyModal({
  open,
  onClose,
  variant,
}: {
  open: boolean;
  onClose: () => void;
  variant: PrivacyPolicyVariant;
}) {
  const config = PRIVACY_POLICY_CONFIGS[variant];
  const accent = config.accentColor ?? '#243B93';

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#0B1536]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0B1536] text-white px-6 py-5 flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-montserrat font-bold tracking-[0.16em] uppercase text-[#38BDF8] mb-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Privacy Notice
            </div>
            <h2
              id="privacy-modal-title"
              className="font-montserrat font-extrabold text-xl sm:text-2xl text-white"
            >
              Privacy Policy
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              {config.entityName} | {config.domainLabel} &middot; Last updated:{' '}
              {config.lastUpdated}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Privacy Policy"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm text-slate-700 leading-relaxed">
          <div>
            <h3
              className="font-montserrat font-bold text-base mb-1.5"
              style={{ color: accent }}
            >
              Who is responsible for your information
            </h3>
            <p>{config.whoIsResponsible}</p>
          </div>

          {PRIVACY_SHARED_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3
                className="font-montserrat font-bold text-base mb-1.5"
                style={{ color: accent }}
              >
                {section.title}
              </h3>
              <p>{section.body}</p>
            </div>
          ))}

          <div>
            <h3
              className="font-montserrat font-bold text-base mb-1.5"
              style={{ color: accent }}
            >
              Your rights and how to contact us
            </h3>
            <p>
              Depending on applicable law, you may request access, correction,
              deletion, restriction or a portable copy of your information,
              object to certain uses, withdraw consent or complain to the
              competent authority. Email{' '}
              <a
                href={`mailto:${PRIVACY_CONTACT_EMAIL}?subject=Privacy%20Request`}
                className="font-semibold text-[#243B93] underline hover:text-[#C62828]"
              >
                {PRIVACY_CONTACT_EMAIL}
              </a>{' '}
              with the subject <strong>Privacy Request</strong> and tell us which
              website or business you contacted.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <a
            href={`mailto:${PRIVACY_CONTACT_EMAIL}?subject=Privacy%20Request`}
            className="inline-flex items-center gap-1.5 text-xs font-montserrat font-bold text-[#243B93] hover:text-[#C62828] transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            {PRIVACY_CONTACT_EMAIL}
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#243B93] hover:bg-[#1a2d7a] text-white text-xs font-montserrat font-bold transition-colors"
          >
            Close &amp; Continue
          </button>
        </div>
      </div>
    </div>
  );
}
