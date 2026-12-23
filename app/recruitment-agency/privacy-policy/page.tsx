import type { Metadata } from 'next';
import PrivacyPolicyPage from '@/components/PrivacyPolicyPage';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://dreamsglobalrecruitment.com/privacy-policy',
  },
  title: 'Privacy Policy | Dreams Global Recruitment Agency',
  description:
    'Privacy Policy for Dreams Global Recruitment Agency L.L.C-FZ, explaining how enquiry and recruitment information is collected, used and protected.',
};

export default function RecruitmentAgencyPrivacyPolicyPage() {
  return (
    <PrivacyPolicyPage
      config={{
        entityName: 'Dreams Global Recruitment Agency',
        domainLabel: 'dreamsglobalrecruitment.com',
        homeHref: '/recruitment-agency',
        lastUpdated: '23 December 2026',
        whoIsResponsible:
          'This site is operated by Dreams Global Recruitment Agency L.L.C-FZ.',
        accentColor: '#C62828',
      }}
    />
  );
}
