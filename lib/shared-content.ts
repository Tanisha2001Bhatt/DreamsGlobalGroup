export {
  INDUSTRIES_25_FULL,
  WORKFORCE_SOLUTIONS_NOTE,
  type IndustrySector,
  type IndustryRoleGroup,
} from './industries-data';

import { INDUSTRIES_25_FULL } from './industries-data';

export const BRAND = {
  groupName: 'Dreams Global Group',
  hrConsultancyName: 'Dreams Global HR Consultancy',
  recruitmentAgencyName: 'Dreams Global Recruitment Agency',
  tagline: 'Follow Your Dreams',
  location: 'United Arab Emirates',
  recruitmentPhone: '+971 52 749 4249',
  recruitmentPhoneHref: 'tel:+971527494249',
  whatsappHref: 'https://api.whatsapp.com/send?phone=971527494249',
  officePhone: '+971 4 346 4819',
  officePhoneHref: 'tel:+97143464819',
  primaryEmail: 'connect@dreamsglobalhr.com',
  secondaryEmail: 'recruitment@dreamsglobalhr.com',
  website: 'www.dreamsglobalgroup.com',
  brochurePdfHref: '/brochure/Dreams-Global-Company-Profile.pdf',
  isoLine: 'Dreams Global HR Consultancy is ISO 9001:2015 certified.',
} as const;

export const VISION_TEXT =
  'To help build workplaces where businesses have the people they need and individuals find gainful employment that offers stability, dignity and opportunities to grow.';

export const MISSION_TEXT =
  'To connect employers with suitable candidates through recruitment services that bring together business requirements, individual capabilities and career aspirations. Through careful sourcing, clear communication and coordinated recruitment support, we aim to help people enter roles where they can contribute, find satisfaction in their work and build lasting working relationships.';

export const CORE_VALUES = [
  {
    title: 'Integrity',
    desc: 'Communicate honestly and be realistic about what we can deliver.',
  },
  {
    title: 'Respect',
    desc: 'Treat employers, candidates and colleagues with dignity and consideration.',
  },
  {
    title: 'Excellence',
    desc: 'Work carefully and strive for consistent standards of recruitment support.',
  },
  {
    title: 'Accountability',
    desc: 'Take ownership of commitments and keep people informed.',
  },
  {
    title: 'Collaboration',
    desc: 'Work closely with clients, candidates and sourcing partners.',
  },
  {
    title: 'Opportunity',
    desc: 'Help people find suitable work where they can contribute and develop.',
  },
] as const;

export const RECRUITMENT_SERVICES_8 = [
  {
    title: 'Overseas Recruitment',
    desc: 'Sourcing professional, skilled, semi-skilled and unskilled personnel across seven overseas markets for employers in the UAE and other GCC countries. We also welcome enquiries from other international markets and coordinate applicable recruitment and joining formalities.',
  },
  {
    title: 'Local Recruitment',
    desc: 'Sourcing candidates already based in the UAE for individual, urgent, replacement and larger workforce requirements.',
  },
  {
    title: 'Blue-Collar Recruitment',
    desc: 'Recruitment of security personnel, cleaners, technicians, skilled tradespeople, operators, drivers, production workers, service personnel, helpers and supervisory staff.',
  },
  {
    title: 'White-Collar Recruitment',
    desc: 'Search and selection for professionals, specialists, engineers, executives, supervisors, managers and senior management roles.',
  },
  {
    title: 'Bulk Manpower Recruitment',
    desc: 'Structured sourcing, screening and interview campaigns for high-volume, multi-category and recurring requirements.',
  },
  {
    title: 'Project Mobilisation',
    desc: 'Phased recruitment planning aligned with required categories, project schedules and target joining dates.',
  },
  {
    title: 'Candidate Screening & Shortlisting',
    desc: 'Review of qualifications, skills, experience, availability, employment terms and relevant documents against agreed criteria.',
  },
  {
    title: 'Interview & Trade-Test Coordination',
    desc: 'Coordination of online and in-person interviews, recruitment drives, practical tests and technical assessments.',
  },
] as const;

export const RECRUITMENT_ADVISORY_5 = [
  {
    title: 'Experienced Leadership',
    desc: 'Approximately three decades of cross-sector experience, including Integrated Facilities Management, business development and operations.',
  },
  {
    title: 'Single Vacancies to Large-Scale Recruitment',
    desc: 'Individual professional and specialist positions, multi-category campaigns and recurring workforce needs.',
  },
  {
    title: 'New Projects & Business Expansion',
    desc: 'Workforce planning for new projects, facility openings, expansion, operational requirements and replacements.',
  },
  {
    title: 'Market Intelligence & Recruitment Advisory',
    desc: 'Practical guidance on candidate availability, sourcing markets, salary competitiveness, employment packages, recruitment timelines, market trends and country-specific procedures.',
  },
  {
    title: 'Ethical Recruitment & Transparency',
    desc: 'Clear communication on employment terms, working conditions and the expectations of employers and candidates.',
  },
] as const;

export const HR_SUPPORT_INTRO =
  'We agree on the support you need and coordinate the relevant HR activities with your team.';

export const HR_SUPPORT_SERVICES = [
  {
    title: 'Visa & PRO Services Coordination',
    desc: 'Coordination for employment visa applications, renewals, cancellations and related documentation, as applicable.',
  },
  {
    title: 'Payroll & Salary Processing Coordination',
    desc: 'Coordination of payroll inputs, salary processing and related employee records.',
  },
  {
    title: 'Manpower Supply & Temporary Staffing Coordination',
    desc: 'Coordination for additional personnel, temporary staffing and project requirements.',
  },
  {
    title: 'Employee Onboarding & Offboarding Support',
    desc: 'Support with joining arrangements, employee documentation, handovers and exit coordination within the agreed scope.',
  },
  {
    title: 'Skills Assessment & Background Verification Coordination',
    desc: 'Arrangement of role-related skill tests and background checks, subject to the agreed scope and applicable requirements.',
  },
] as const;

export const RECRUITMENT_PROCESS_STEPS = [
  {
    step: '1',
    title: 'Requirement Received',
    desc: 'Confirm roles, numbers, skills, employment terms and timelines.',
  },
  {
    step: '2',
    title: 'Candidate Registration, Screening & Pre-Selection',
    desc: "Source candidates and review qualifications, experience, skills, availability and relevant documentation against the employer's requirements.",
  },
  {
    step: '3',
    title: 'Client Interview & Selection',
    desc: "Coordinate interviews and support the client's selection process.",
  },
  {
    step: '4',
    title: 'Offer Letter Receipt & Coordination',
    desc: 'Coordinate offers and communicate the agreed employment terms.',
  },
  {
    step: '5',
    title: 'Medical Tests',
    desc: 'Coordinate medical checks where required.',
  },
  {
    step: '6',
    title: 'Visa Documentation & Issuance',
    desc: 'Support required documentation and coordinate the relevant stages.',
  },
  {
    step: '7',
    title: 'Emigration Clearance & Flight Bookings',
    desc: 'Support applicable formalities and coordinate travel arrangements.',
  },
  {
    step: '8',
    title: 'Pre-Departure Briefing & Orientation',
    desc: 'Brief selected candidates on joining arrangements and expectations.',
  },
  {
    step: '9',
    title: 'Candidate Deployment',
    desc: 'Coordinate travel and joining with the employer.',
  },
  {
    step: '10',
    title: 'Client Feedback',
    desc: 'Follow up with the client and address recruitment-related queries.',
  },
] as const;

export const PROCESS_DISCLAIMER =
  'The sequence and scope of support depend on each assignment and applicable requirements.';

export const SOURCING_MARKETS_OVERSEAS = [
  {
    name: 'India',
    iso: 'in',
    region: 'South Asia',
    desc: 'A diverse sourcing market covering professional, skilled, semi-skilled and unskilled personnel across facilities management, security, cleaning, construction, engineering, hospitality, catering, joinery, manufacturing, oil and gas, agriculture, healthcare, warehousing, logistics, transportation, light and heavy vehicle driving, ICT, administration and management.',
  },
  {
    name: 'Nepal',
    iso: 'np',
    region: 'South Asia',
    desc: 'An established sourcing market for facilities management, security, cleaning, hospitality, catering, construction, joinery, manufacturing, agriculture, warehousing, logistics and transportation, including skilled tradespeople, technicians, equipment operators, drivers, service personnel and supervisory staff.',
  },
  {
    name: 'Pakistan',
    iso: 'pk',
    region: 'South Asia',
    desc: 'A diversified sourcing market for construction, facilities management, security, cleaning, oil and gas, MEP services, welding, fabrication, manufacturing, automotive maintenance, heavy equipment operations, transportation, logistics, hospitality, catering, engineering and administrative roles.',
  },
  {
    name: 'Bangladesh',
    iso: 'bd',
    region: 'South Asia',
    desc: 'A sourcing market for skilled, semi-skilled and unskilled personnel across construction, facilities management, cleaning, security, manufacturing, garments and textiles, joinery, agriculture, hospitality, catering, food processing, warehousing, logistics and other operational and technical roles.',
  },
  {
    name: 'Sri Lanka',
    iso: 'lk',
    region: 'South Asia',
    desc: 'A diverse sourcing market covering hospitality, catering, facilities management, security, cleaning, construction, technical trades, manufacturing, garments and textiles, healthcare, caregiving, retail, transportation, customer service, administration and selected professional roles.',
  },
  {
    name: 'Uganda',
    iso: 'ug',
    region: 'East Africa',
    desc: 'A sourcing market for security, facilities management, cleaning, hospitality, catering, construction support, agriculture, manufacturing, warehousing, logistics, retail, customer service, caregiving and other skilled, semi-skilled and operational workforce requirements.',
  },
  {
    name: 'Ghana',
    iso: 'gh',
    region: 'West Africa',
    desc: 'A sourcing market for facilities management, security, cleaning, hospitality, catering, construction support, manufacturing, agriculture, warehousing, logistics, retail, customer service, healthcare support, administration and other technical and operational workforce requirements.',
  },
] as const;

export const SOURCING_UAE_CARD = {
  name: 'United Arab Emirates',
  iso: 'ae',
  region: 'UAE-Based Talent Pool',
  desc: 'For employers in the UAE, we provide both Overseas & Local Recruitment across Blue-Collar & White-Collar Roles. Our UAE-based talent pool includes security personnel, cleaners, technicians, skilled tradespeople, drivers, hospitality staff, office support personnel, engineers, healthcare professionals and management professionals. We complement local sourcing with our seven overseas sourcing markets to support individual vacancies, urgent staffing requirements and larger recruitment campaigns.',
} as const;

export const SOURCING_NOTE =
  'Our sourcing capabilities are not limited to the sectors mentioned under each country. We evaluate suitable markets based on job requirements, skills, qualifications, experience, employment package, candidate availability, applicable recruitment procedures and mobilisation timelines.';

export const GCC_COUNTRIES = [
  { name: 'UAE', iso: 'ae' },
  { name: 'Saudi Arabia', iso: 'sa' },
  { name: 'Oman', iso: 'om' },
  { name: 'Qatar', iso: 'qa' },
  { name: 'Bahrain', iso: 'bh' },
  { name: 'Kuwait', iso: 'kw' },
] as const;

export const INTERNATIONAL_ENQUIRY_REGIONS = [
  {
    region: 'Europe',
    markets: 'Romania, Poland, Croatia, Germany, Hungary and other European markets',
    flags: [
      { name: 'Romania', iso: 'ro' },
      { name: 'Poland', iso: 'pl' },
      { name: 'Croatia', iso: 'hr' },
      { name: 'Germany', iso: 'de' },
      { name: 'Hungary', iso: 'hu' },
    ],
  },
  {
    region: 'Russia',
    markets: 'Russia',
    flags: [{ name: 'Russia', iso: 'ru' }],
  },
  {
    region: 'Southeast Asia',
    markets: 'Malaysia, Singapore',
    flags: [
      { name: 'Malaysia', iso: 'my' },
      { name: 'Singapore', iso: 'sg' },
    ],
  },
  {
    region: 'East Asia',
    markets: 'Japan, South Korea',
    flags: [
      { name: 'Japan', iso: 'jp' },
      { name: 'South Korea', iso: 'kr' },
    ],
  },
  {
    region: 'Oceania',
    markets: 'Australia, New Zealand',
    flags: [
      { name: 'Australia', iso: 'au' },
      { name: 'New Zealand', iso: 'nz' },
    ],
  },
] as const;

export const COMPLIANCE_REGULATORY_NOTE =
  'All recruitment and related HR support services are subject to applicable laws, labour and immigration regulations, licensing requirements, regulatory approvals and recruitment procedures in both the respective sourcing and destination countries.';

export const NETWORK_MAP_CAPTION =
  'Illustrative recruitment network, not a map of offices or travel routes. International opportunities are subject to partner capabilities and applicable regulations.';

export const WHY_CHOOSE_11 = [
  {
    title: 'Overseas & Local Recruitment',
    desc: 'A recruitment network spanning seven overseas sourcing markets, complemented by recruitment within the UAE.',
  },
  {
    title: 'Blue-Collar & White-Collar Roles',
    desc: 'Professional, skilled, semi-skilled and unskilled personnel across 25 industry sectors.',
  },
  {
    title: 'Individual & Bulk Recruitment',
    desc: 'Support for single, specialised vacancies and high-volume, multi-category recruitment campaigns.',
  },
  {
    title: 'Regional & International Enquiries',
    desc: 'Recruitment coordination for the UAE and GCC, with enquiries welcomed from other international markets.',
  },
  {
    title: 'Industry Knowledge',
    desc: 'Practical insight into work environments, technical requirements and employer expectations.',
  },
  {
    title: 'Direct Management Involvement',
    desc: 'Senior management participates in key client discussions and recruitment assignments.',
  },
  {
    title: 'Responsible Recruitment',
    desc: 'Clear communication, transparency and fair treatment of employers and candidates.',
  },
  {
    title: 'Quality & Coordination',
    desc: 'Structured sourcing, screening, interviews, documentation and departure or joining support within the agreed scope.',
  },
  {
    title: 'Market Intelligence & Mobilisation Planning',
    desc: 'Practical guidance on market availability, salary competitiveness, documentation and achievable timelines.',
  },
  {
    title: 'Compliance Awareness',
    desc: 'Recruitment coordination with attention to the applicable requirements in sourcing and destination countries.',
  },
  {
    title: 'Long-Term Client Relationships',
    desc: 'Our focus is on establishing lasting client relationships through responsive service and consistent communication.',
  },
] as const;

export const FOR_CANDIDATES = {
  heading: 'For Candidates',
  subheading: 'Looking for Employment Opportunities?',
  description:
    'Looking for employment opportunities? Email your CV and tell us the role you are seeking, where you are currently based and when you would be available to join. Include relevant licences or trade qualifications where applicable. Our team may contact you if your profile matches a current requirement.',
  buttonLabel: 'Email Your CV',
  suggestedSubject: 'CV Application: Your Role',
  mailtoHref: `mailto:${BRAND.primaryEmail}?subject=${encodeURIComponent('CV Application: Your Role')}`,
  disclaimer:
    "Submitting a CV does not guarantee employment. Selection depends on the employer's requirements, candidate eligibility, applicable regulations and availability of suitable vacancies.",
} as const;

export const FAQS = [
  {
    q: 'Can you support a single vacancy as well as a larger workforce requirement?',
    a: 'Yes. We support individual vacancies, specialised positions and high-volume, multi-category recruitment campaigns. Share the roles, number of vacancies and preferred timeline.',
  },
  {
    q: 'Do you provide Overseas & Local Recruitment?',
    a: 'Yes. We source candidates through seven overseas markets and from the UAE-based talent pool for Blue-Collar & White-Collar Roles.',
  },
  {
    q: 'Do you support employers outside the UAE?',
    a: 'Our primary markets are the UAE and other GCC countries. We welcome enquiries from employers in Europe, Russia, Southeast Asia, East Asia and Oceania. Overseas activities outside the UAE are subject to partner capabilities, applicable regulations and regulatory approvals.',
  },
  {
    q: 'Can you coordinate skills assessments and joining formalities?',
    a: 'Yes. We coordinate interviews, skills assessments, applicable documentation and joining support within the agreed scope and subject to applicable requirements.',
  },
  {
    q: 'What should I include in a hiring enquiry?',
    a: 'Please share the roles, number of vacancies, work location, employment package, qualifications or experience required, and preferred recruitment timeline.',
  },
  {
    q: 'How can I send my CV?',
    a: `Email your CV to ${BRAND.primaryEmail} or ${BRAND.secondaryEmail}. Tell us your preferred role, current location and availability to join. We may contact you if your profile matches a suitable requirement.`,
  },
] as const;

export const FORM_SERVICES_OPTIONS = [
  'Overseas Recruitment',
  'Local Recruitment',
  'Blue-Collar Recruitment',
  'White-Collar Recruitment',
  'Bulk Manpower Recruitment',
  'Project Mobilisation',
  'Candidate Screening & Shortlisting',
  'Interview & Trade-Test Coordination',
  'Visa & PRO Services Coordination',
  'Payroll & Salary Processing Coordination',
  'Manpower Supply & Temporary Staffing Coordination',
  'Employee Onboarding & Offboarding Support',
  'Skills Assessment & Background Verification Coordination',
  'Other',
] as const;

export const FORM_SOURCING_OPTIONS = [
  'India',
  'Nepal',
  'Pakistan',
  'Bangladesh',
  'Sri Lanka',
  'Uganda',
  'Ghana',
  'United Arab Emirates',
  'No Preference',
  'Multiple Markets',
] as const;

export const FORM_INDUSTRIES_OPTIONS = [
  ...INDUSTRIES_25_FULL.map((ind) => ind.title),
  'Other / Multiple Industries',
] as const;

export const FORM_CONFIRMATION_MESSAGE =
  'Thank you for sharing your requirements. Our team will review your enquiry and contact you to discuss suitable recruitment support.';
