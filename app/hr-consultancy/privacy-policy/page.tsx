import type { Metadata } from 'next';
import PrivacyPolicyPage from '@/components/PrivacyPolicyPage';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://dreamsglobalhr.com/privacy-policy',
  },
  title: 'Privacy Policy | Dreams Global HR Consultancy',
  description:
    'Privacy Policy for Dreams Global HR Consultancy, explaining how enquiry and recruitment information is collected, used and protected.',
};

export default function HRConsultancyPrivacyPolicyPage() {
  return (
    <PrivacyPolicyPage
      config={{
        entityName: 'Dreams Global HR Consultancy',
        domainLabel: 'dreamsglobalhr.com',
        homeHref: '/hr-consultancy',
        lastUpdated: '23 December 2026',
        whoIsResponsible:
          'This site is operated by Dreams Global HR Consultancy (SAIF Zone, Sharjah, United Arab Emirates).',
        accentColor: '#243B93',
      }}
    />
  );
}
