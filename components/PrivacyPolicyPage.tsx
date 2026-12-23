import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Mail } from 'lucide-react';
import DGLogo from '@/components/DGLogo';
import { BRAND } from '@/lib/shared-content';

export interface PrivacyPolicyConfig {
  entityName: string;
  domainLabel: string;
  homeHref: string;
  lastUpdated: string;
  whoIsResponsible: string;
  accentColor?: string;
}

export default function PrivacyPolicyPage({
  config,
}: {
  config: PrivacyPolicyConfig;
}) {
  const accent = config.accentColor ?? '#243B93';

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1536] flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href={config.homeHref} className="flex items-center gap-2.5">
            <DGLogo size="sm" />
            <div className="flex flex-col leading-tight">
              <span className="font-montserrat font-extrabold text-xs sm:text-sm text-[#0B1536]">
                {config.entityName}
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-[#C62828] uppercase">
                {BRAND.tagline}
              </span>
            </div>
          </Link>

          <Link
            href={`${config.homeHref}#contact`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-montserrat font-bold text-[#243B93] bg-[#243B93]/8 hover:bg-[#243B93]/15 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Form
          </Link>
        </div>
      </header>

      {/* Navy Title Banner */}
      <section className="bg-[#0B1536] text-white py-10 sm:py-12 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#38BDF8] text-[11px] font-montserrat font-bold tracking-wider uppercase mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            Privacy Notice
          </div>
          <h1 className="font-montserrat font-extrabold text-3xl sm:text-4xl tracking-tight mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-slate-200 font-semibold">
            {config.entityName} <span className="text-slate-400 mx-1.5">|</span>{' '}
            <span className="text-[#38BDF8]">{config.domainLabel}</span>
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Last updated: {config.lastUpdated}
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <main className="flex-1 py-10 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8">
            <section>
              <h2
                className="font-montserrat font-bold text-lg sm:text-xl mb-2.5"
                style={{ color: accent }}
              >
                Who is responsible for your information
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {config.whoIsResponsible}
              </p>
            </section>

            <section>
              <h2
                className="font-montserrat font-bold text-lg sm:text-xl mb-2.5"
                style={{ color: accent }}
              >
                Information we collect and use
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                We may collect your contact details, business enquiries, hiring
                requirements, CV, qualifications and work history. We use this
                information to respond, assess applications, arrange interviews
                and provide recruitment and HR support. We may receive
                information from recruitment partners or request further
                documents when needed for a specific assignment. We ask for
                consent where required. Other processing may be permitted to
                take steps at your request, perform an agreement or meet legal
                obligations.
              </p>
            </section>

            <section>
              <h2
                className="font-montserrat font-bold text-lg sm:text-xl mb-2.5"
                style={{ color: accent }}
              >
                Who we share information with
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Where relevant, we may share information with prospective
                employers, recruitment partners, the Dreams Global business
                handling your enquiry, and providers who support our website,
                email or recruitment services. We may disclose information to
                authorities when required. Where information is accessed or
                transferred overseas, we use safeguards required by applicable
                law.
              </p>
            </section>

            <section>
              <h2
                className="font-montserrat font-bold text-lg sm:text-xl mb-2.5"
                style={{ color: accent }}
              >
                Retention and security
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                We keep information for as long as needed for the enquiry,
                application or service, and longer where required for legal
                obligations or disputes. We take reasonable steps to protect the
                information and restrict access.
              </p>
            </section>

            <section>
              <h2
                className="font-montserrat font-bold text-lg sm:text-xl mb-2.5"
                style={{ color: accent }}
              >
                Website logs and cookies
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Hosting and security services may record technical information
                such as IP addresses and browser details. If we use optional
                analytics or other non-essential cookies, we will explain their
                use and provide choices where required.
              </p>
            </section>

            <section>
              <h2
                className="font-montserrat font-bold text-lg sm:text-xl mb-2.5"
                style={{ color: accent }}
              >
                Your rights and how to contact us
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Depending on applicable law, you may request access,
                correction, deletion, restriction or a portable copy of your
                information, object to certain uses, withdraw consent or
                complain to the competent authority. Email{' '}
                <a
                  href={`mailto:${BRAND.primaryEmail}?subject=Privacy%20Request`}
                  className="font-semibold text-[#243B93] underline hover:text-[#C62828]"
                >
                  {BRAND.primaryEmail}
                </a>{' '}
                with the subject <strong>Privacy Request</strong> and tell us
                which website or business you contacted.
              </p>
            </section>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <a
                href={`mailto:${BRAND.primaryEmail}?subject=Privacy%20Request`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#243B93] hover:bg-[#1a2d7a] text-white text-xs font-montserrat font-bold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Contact Privacy Team ({BRAND.primaryEmail})
              </a>
              <Link
                href={`${config.homeHref}#contact`}
                className="text-xs font-montserrat font-bold text-slate-600 hover:text-[#0B1536] transition-colors"
              >
                Back to Contact &amp; Enquiry Form &rarr;
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-[#0B1536] text-slate-400 py-5 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <div>&copy; 2026 {config.entityName}. All rights reserved.</div>
          <div className="font-montserrat font-semibold text-slate-300">
            {BRAND.tagline}
          </div>
        </div>
      </footer>
    </div>
  );
}
