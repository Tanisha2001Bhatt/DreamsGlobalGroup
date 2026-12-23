import type { Metadata } from 'next';
import { Award, ArrowRight, CheckCircle2, Globe2, ShieldCheck } from 'lucide-react';
import {
  DivisionHeader,
  DivisionAboutSection,
  DivisionServicesSection,
  DivisionIndustriesSection,
  DivisionGlobalReachSection,
  DivisionCandidatesAndFAQSection,
  DivisionContactAndFooter,
  type DivisionConfig,
} from '@/components/DivisionSharedSections';
import { BRAND, FAQS } from '@/lib/shared-content';
import PageLoader from '@/components/PageLoader';
import JsonLd from '@/components/JsonLd';

const hrJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EmploymentAgency',
  name: BRAND.hrConsultancyName,
  url: 'https://dreamsglobalhr.com',
  image: 'https://dreamsglobalgroup.com/images/hr-consultancy-hero.jpg',
  description:
    'UAE-based ISO 9001:2015 certified HR consultancy providing Overseas & Local Recruitment for Blue-Collar & White-Collar Roles and coordinated HR support.',
  foundingDate: '2018-12',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'SAIF Zone, Sharjah',
    addressCountry: 'AE',
  },
  telephone: '+971-52-749-4249',
  email: BRAND.primaryEmail,
  parentOrganization: {
    '@type': 'Organization',
    name: BRAND.groupName,
    url: 'https://dreamsglobalgroup.com',
  },
};

const hrFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://dreamsglobalhr.com',
  },
  title:
    'Dreams Global HR Consultancy | Overseas & Local Recruitment and HR Support',
  description:
    'UAE-based ISO 9001:2015 certified HR consultancy providing Overseas & Local Recruitment for Blue-Collar & White-Collar Roles and coordinated HR support.',
  openGraph: {
    title:
      'Dreams Global HR Consultancy | Overseas & Local Recruitment and HR Support',
    description:
      'UAE-based ISO 9001:2015 certified HR consultancy providing Overseas & Local Recruitment for Blue-Collar & White-Collar Roles and coordinated HR support.',
    url: 'https://dreamsglobalhr.com',
    siteName: 'Dreams Global HR Consultancy',
    locale: 'en_AE',
    type: 'website',
    images: [
      {
        url: '/images/hr-consultancy-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Dreams Global HR Consultancy - Overseas & Local Recruitment and HR Support',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Dreams Global HR Consultancy | Overseas & Local Recruitment and HR Support',
    description:
      'UAE-based ISO 9001:2015 certified HR consultancy providing Overseas & Local Recruitment for Blue-Collar & White-Collar Roles and coordinated HR support.',
    images: ['/images/hr-consultancy-hero.jpg'],
  },
};

const HR_CONFIG: DivisionConfig = {
  name: 'Dreams Global HR Consultancy',
  shortName: 'HR Consultancy',
  slug: '/hr-consultancy',
  isIsoCertified: true,
  sisterName: 'Dreams Global Recruitment Agency',
  sisterHref: 'https://dreamsglobalrecruitment.com',
  accentColor: '#243B93',
  accentHover: '#1B2D73',
  badgeBg: 'rgba(36, 59, 147, 0.25)',
  badgeText: '#93C5FD',
  aboutIntro:
    'Established in December 2018 in SAIF Zone, Sharjah, United Arab Emirates, Dreams Global HR Consultancy is an ISO 9001:2015 certified organisation supporting UAE and international employers with structured talent acquisition and HR advisory.',
  aboutHighlights: [
    {
      title: 'ISO 9001:2015 Certified Quality Management',
      detail:
        'Independently certified quality management system for recruitment and HR consultancy operations.',
    },
    {
      title: 'Established December 2018 (SAIF Zone, Sharjah)',
      detail:
        'Headquartered in the United Arab Emirates with coordinated international sourcing reach.',
    },
    {
      title: 'Overseas & Local Recruitment',
      detail:
        'Structured hiring across Blue-Collar & White-Collar Roles from professional to unskilled levels.',
    },
    {
      title: 'Coordinated HR Support Services',
      detail:
        'HR policy alignment, manpower planning, documentation guidance and onboarding coordination.',
    },
  ],
  contactSummary:
    'Connect with Dreams Global HR Consultancy in Sharjah, UAE to discuss Overseas & Local Recruitment or coordinated HR support services for your organisation.',
};

export default function HRConsultancyPage() {
  return (
    <div id="top" className="min-h-screen bg-white text-[#0B1536]">
      <JsonLd data={hrJsonLd} />
      <JsonLd data={hrFaqJsonLd} />
      <PageLoader title="Dreams Global HR Consultancy" />
      <DivisionHeader config={HR_CONFIG} />

      <main>
        {/* Hero Section */}
        <section className="relative bg-[#0B1536] text-white overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="/images/hr-consultancy-hero.jpg"
              alt="Dreams Global HR Consultancy UAE and international workforce team"
              className="w-full h-full object-cover object-top opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1536] via-[#0B1536]/90 to-[#0B1536]/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1536] via-transparent to-[#0B1536]/50" />
          </div>

          <div className="relative w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="max-w-4xl space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wider uppercase text-[#38BDF8]">
                  <Globe2 className="w-3.5 h-3.5" />
                  Dreams Global HR Consultancy
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#243B93] border border-white/20 text-xs font-bold text-white">
                  <Award className="w-3.5 h-3.5 text-[#38BDF8]" />
                  ISO 9001:2015 Certified
                </span>
              </div>

              <h1 className="font-montserrat text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                Based in the UAE.{' '}
                <span className="text-[#38BDF8]">Connected Globally.</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-200 font-medium leading-relaxed max-w-3xl">
                We provide <strong className="text-white">Overseas &amp; Local Recruitment</strong>{' '}
                for <strong className="text-white">Blue-Collar &amp; White-Collar Roles</strong>, covering professional, skilled, semi-skilled and unskilled personnel across 25 industry sectors, together with coordinated HR support services. We support UAE and other GCC employers and welcome enquiries from other international markets.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C62828] hover:bg-[#A61F1F] text-white text-sm font-bold shadow-lg transition-colors"
                >
                  Discuss Your Requirements
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#recruitment"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-bold transition-colors"
                >
                  View Services
                </a>
              </div>

              {/* Verification Bar */}
              <div className="pt-6 mt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <div className="text-2xl font-montserrat font-extrabold text-white">
                    Since 2018
                  </div>
                  <div className="text-xs text-slate-300">SAIF Zone, Sharjah, UAE</div>
                </div>
                <div>
                  <div className="text-2xl font-montserrat font-extrabold text-[#38BDF8]">
                    ISO 9001:2015
                  </div>
                  <div className="text-xs text-slate-300">Certified Quality System</div>
                </div>
                <div>
                  <div className="text-2xl font-montserrat font-extrabold text-white">
                    25 Sectors
                  </div>
                  <div className="text-xs text-slate-300">Blue &amp; White-Collar Roles</div>
                </div>
                <div>
                  <div className="text-2xl font-montserrat font-extrabold text-white">
                    7 Markets
                  </div>
                  <div className="text-xs text-slate-300">Plus Local Recruitment</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/10 border-l-4 border-[#38BDF8] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <p className="text-xs italic text-slate-200 leading-relaxed">
                  {BRAND.isoLine}
                </p>
              </div>
            </div>
          </div>
        </section>

        <DivisionAboutSection config={HR_CONFIG} />
        <DivisionServicesSection config={HR_CONFIG} />
        <DivisionIndustriesSection />
        <DivisionGlobalReachSection />
        <DivisionCandidatesAndFAQSection slug="hr-consultancy" />
        <DivisionContactAndFooter config={HR_CONFIG} />
      </main>
    </div>
  );
}
