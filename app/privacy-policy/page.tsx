import type { Metadata } from 'next';
import PrivacyPolicyPage from '@/components/PrivacyPolicyPage';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://dreamsglobalgroup.com/privacy-policy',
  },
  title: 'Privacy Policy | Dreams Global Group',
  description:
    'Privacy Policy for Dreams Global Group (dreamsglobalgroup.com), explaining how enquiry and recruitment information is collected, used and protected.',
};

export default function GroupPrivacyPolicyPage() {
  return (
    <PrivacyPolicyPage
      config={{
        entityName: 'Dreams Global Group',
        domainLabel: 'dreamsglobalgroup.com',
        homeHref: '/',
        lastUpdated: '23 December 2026',
        whoIsResponsible:
          'This site is operated by Dreams Global Group (United Arab Emirates). If you contact us about recruitment or HR support, we may pass the details needed to respond to Dreams Global HR Consultancy or Dreams Global Recruitment Agency.',
      }}
    />
  );
}
