import PageLoader from '@/components/PageLoader';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import GroupStructure from '@/components/GroupStructure';
import About from '@/components/About';
import Services from '@/components/Services';
import Industries from '@/components/Industries';
import GlobalPresence from '@/components/GlobalPresence';
import WhyChooseUs from '@/components/WhyChooseUs';
import Leadership from '@/components/Leadership';
import TrustImpact from '@/components/TrustImpact';
import CallToAction from '@/components/CallToAction';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { BRAND } from '@/lib/shared-content';

const groupJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: BRAND.groupName,
  url: 'https://dreamsglobalgroup.com',
  logo: 'https://dreamsglobalgroup.com/WhatsApp_Image_2026-06-14_at_14.00.12_(2).jpeg',
  description:
    'UAE-based recruitment group supporting Blue-Collar & White-Collar Roles across 25 industry sectors. Seven overseas sourcing markets, GCC recruitment support and international enquiries welcome.',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'AE',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+971-52-749-4249',
      contactType: 'Recruitment Enquiries',
      email: BRAND.primaryEmail,
      areaServed: ['AE', 'SA', 'OM', 'QA', 'BH', 'KW'],
    },
    {
      '@type': 'ContactPoint',
      telephone: '+971-4-346-4819',
      contactType: 'Office',
      email: BRAND.secondaryEmail,
    },
  ],
  subOrganization: [
    {
      '@type': 'EmploymentAgency',
      name: BRAND.hrConsultancyName,
      url: 'https://dreamsglobalhr.com',
    },
    {
      '@type': 'EmploymentAgency',
      name: BRAND.recruitmentAgencyName,
      url: 'https://dreamsglobalrecruitment.com',
    },
  ],
};

export default function HomePage() {
  return (
    <main>
      <JsonLd data={groupJsonLd} />
      <PageLoader />
      <Header />
      <Hero />
      <GroupStructure />
      <About />
      <Services />
      <Industries />
      <GlobalPresence />
      <WhyChooseUs />
      <Leadership />
      <TrustImpact />
      <CallToAction />
      <Contact />
      <Footer />
    </main>
  );
}
