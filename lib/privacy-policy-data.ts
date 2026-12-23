import { BRAND } from './shared-content';

export type PrivacyPolicyVariant =
  | 'group'
  | 'hr-consultancy'
  | 'recruitment-agency';

export interface PrivacyPolicyConfig {
  entityName: string;
  domainLabel: string;
  homeHref: string;
  lastUpdated: string;
  whoIsResponsible: string;
  accentColor?: string;
}

export const PRIVACY_POLICY_CONFIGS: Record<
  PrivacyPolicyVariant,
  PrivacyPolicyConfig
> = {
  group: {
    entityName: 'Dreams Global Group',
    domainLabel: 'dreamsglobalgroup.com',
    homeHref: '/',
    lastUpdated: '23 December 2026',
    whoIsResponsible:
      'This site is operated by Dreams Global Group (United Arab Emirates). If you contact us about recruitment or HR support, we may pass the details needed to respond to Dreams Global HR Consultancy or Dreams Global Recruitment Agency.',
    accentColor: '#243B93',
  },
  'hr-consultancy': {
    entityName: 'Dreams Global HR Consultancy',
    domainLabel: 'dreamsglobalhr.com',
    homeHref: '/hr-consultancy',
    lastUpdated: '23 December 2026',
    whoIsResponsible:
      'This site is operated by Dreams Global HR Consultancy (SAIF Zone, Sharjah, United Arab Emirates).',
    accentColor: '#243B93',
  },
  'recruitment-agency': {
    entityName: 'Dreams Global Recruitment Agency',
    domainLabel: 'dreamsglobalrecruitment.com',
    homeHref: '/recruitment-agency',
    lastUpdated: '23 December 2026',
    whoIsResponsible:
      'This site is operated by Dreams Global Recruitment Agency L.L.C-FZ.',
    accentColor: '#C62828',
  },
};

export const PRIVACY_SHARED_SECTIONS = [
  {
    title: 'Information we collect and use',
    body: 'We may collect your contact details, business enquiries, hiring requirements, CV, qualifications and work history. We use this information to respond, assess applications, arrange interviews and provide recruitment and HR support. We may receive information from recruitment partners or request further documents when needed for a specific assignment. We ask for consent where required. Other processing may be permitted to take steps at your request, perform an agreement or meet legal obligations.',
  },
  {
    title: 'Who we share information with',
    body: 'Where relevant, we may share information with prospective employers, recruitment partners, the Dreams Global business handling your enquiry, and providers who support our website, email or recruitment services. We may disclose information to authorities when required. Where information is accessed or transferred overseas, we use safeguards required by applicable law.',
  },
  {
    title: 'Retention and security',
    body: 'We keep information for as long as needed for the enquiry, application or service, and longer where required for legal obligations or disputes. We take reasonable steps to protect the information and restrict access.',
  },
  {
    title: 'Website logs and cookies',
    body: 'Hosting and security services may record technical information such as IP addresses and browser details. If we use optional analytics or other non-essential cookies, we will explain their use and provide choices where required.',
  },
] as const;

export const PRIVACY_CONTACT_EMAIL = BRAND.primaryEmail;
