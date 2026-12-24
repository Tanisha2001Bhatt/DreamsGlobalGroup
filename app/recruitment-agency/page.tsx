import type { Metadata } from 'next';
import { ArrowRight, Globe2, ShieldCheck, Users } from 'lucide-react';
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
import PageLoader from '@/components/PageLoader';
import JsonLd from '@/components/JsonLd';
import { BRAND, FAQS } from '@/lib/shared-content';

const recruitmentJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EmploymentAgency',
  name: BRAND.recruitmentAgencyName,
  url: 'https://dreamsglobalrecruitment.com',
  image: 'https://dreamsglobalgroup.com/images/recruitment-agency-hero.jpg',
  description:
    'UAE-based recruitment agency providing Overseas & Local Recruitment for Blue-Collar & White-Collar Roles across 25 industry sectors, with coordinated HR support.',
  address: {
    '@type': 'PostalAddress',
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

const recruitmentFaqJsonLd = {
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
    canonical: 'https://dreamsglobalrecruitment.com',
  },
  title: 'Dreams Global Recruitment Agency | Overseas & Local Recruitment',
  description:
    'UAE-based recruitment agency providing Overseas & Local Recruitment for Blue-Collar & White-Collar Roles across 25 industry sectors, with coordinated HR support.',
  openGraph: {
    title: 'Dreams Global Recruitment Agency | Overseas & Local Recruitment',
    description:
      'UAE-based recruitment agency providing Overseas & Local Recruitment for Blue-Collar & White-Collar Roles across 25 industry sectors, with coordinated HR support.',
    url: 'https://dreamsglobalrecruitment.com',
    siteName: 'Dreams Global Recruitment Agency',
    locale: 'en_AE',
    type: 'website',
    images: [
      {
        url: '/images/recruitment-agency-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Dreams Global Recruitment Agency - Overseas & Local Recruitment',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dreams Global Recruitment Agency | Overseas & Local Recruitment',
    description:
      'UAE-based recruitment agency providing Overseas & Local Recruitment for Blue-Collar & White-Collar Roles across 25 industry sectors, with coordinated HR support.',
    images: ['/images/recruitment-agency-hero.jpg'],
  },
};

const RECRUITMENT_CONFIG: DivisionConfig = {
  name: 'Dreams Global Recruitment Agency',
  shortName: 'Recruitment Agency',
  slug: '/recruitment-agency',
  isIsoCertified: false,
  sisterName: 'Dreams Global HR Consultancy',
  sisterHref: 'https://dreamsglobalhr.com',
  accentColor: '#C62828',
  accentHover: '#A61F1F',
  badgeBg: 'rgba(198, 40, 40, 0.25)',
  badgeText: '#FCA5A5',
  aboutIntro:
    'Dreams Global Recruitment Agency is a dedicated UAE recruitment entity focused on employer-aligned talent sourcing, bulk workforce mobilisation and structured candidate screening across international and local markets.',
  aboutHighlights: [
    {
      title: 'Overseas & Local Recruitment',
      detail:
        'Targeted sourcing across India, Pakistan, Nepal, Bangladesh, Sri Lanka, Uganda and Ghana alongside Local Recruitment in the UAE.',
    },
    {
      title: 'Blue-Collar & White-Collar Roles',
      detail:
        'Professional, skilled, semi-skilled and unskilled personnel tailored to project and operational mandates.',
    },
    {
      title: 'Candidate Screening & Shortlisting',
      detail:
        'Review of qualifications, skills, experience, availability, employment terms and relevant documents against agreed criteria.',
    },
    {
      title: 'Coordinated HR Support Services',
      detail:
        'Workforce planning, onboarding support and HR process coordination aligned with employer requirements.',
    },
  ],
  contactSummary:
    'Connect with Dreams Global Recruitment Agency in the UAE to discuss Overseas & Local Recruitment, bulk mobilisation, or coordinated HR support requirements.',
};

export default function RecruitmentAgencyPage() {
  return (
    <div id="top" className="min-h-screen bg-white text-[#0B1536]">
      <JsonLd data={recruitmentJsonLd} />
      <JsonLd data={recruitmentFaqJsonLd} />
      <PageLoader title="Dreams Global Recruitment Agency" />
      <DivisionHeader config={RECRUITMENT_CONFIG} />

      <main>
        {/* Hero Section */}
        <section className="relative bg-[#0B1536] text-white overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="/images/recruitment-agency-hero.jpg"
              alt="Dreams Global Recruitment Agency construction and skilled workforce"
              className="w-full h-full object-cover object-top opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1536] via-[#0B1536]/90 to-[#0B1536]/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1536] via-transparent to-[#0B1536]/50" />
          </div>

          <div className="relative w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="max-w-4xl space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wider uppercase text-[#38BDF8]">
                  <Users className="w-3.5 h-3.5" />
                  Dreams Global Recruitment Agency
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C62828]/80 border border-white/20 text-xs font-bold text-white">
                  <Globe2 className="w-3.5 h-3.5" />
                  UAE &amp; International Sourcing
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
                    UAE Based
                  </div>
                  <div className="text-xs text-slate-300">United Arab Emirates</div>
                </div>
                <div>
                  <div className="text-2xl font-montserrat font-extrabold text-[#38BDF8]">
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
                <div>
                  <div className="text-2xl font-montserrat font-extrabold text-white">
                    10-Step
                  </div>
                  <div className="text-xs text-slate-300">Mobilisation Process</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/10 border-l-4 border-[#38BDF8] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <p className="text-xs italic text-slate-200 leading-relaxed">
                  Operating within Dreams Global Group alongside sister entity Dreams Global HR Consultancy to support UAE and international employers.
                </p>
              </div>
            </div>
          </div>
        </section>

        <DivisionAboutSection config={RECRUITMENT_CONFIG} />
        <DivisionServicesSection config={RECRUITMENT_CONFIG} />
        <DivisionIndustriesSection />
        <DivisionGlobalReachSection />
        <DivisionCandidatesAndFAQSection slug="recruitment-agency" />
        <DivisionContactAndFooter config={RECRUITMENT_CONFIG} />
      </main>
    </div>
  );
}
