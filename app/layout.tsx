import './globals.css';
import type { Metadata } from 'next';
import MotionProvider from '@/components/MotionProvider';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export const metadata: Metadata = {
  metadataBase: new URL('https://dreamsglobalgroup.com'),
  alternates: {
    canonical: '/',
  },
  title: 'Dreams Global Group | Overseas & Local Recruitment and HR Support',
  description:
    'UAE-based recruitment group supporting Blue-Collar & White-Collar Roles across 25 industry sectors. Seven overseas sourcing markets, GCC recruitment support and international enquiries welcome.',
  keywords: [
    'Dreams Global Group',
    'Blue-Collar Recruitment Agency UAE',
    'Overseas recruitment UAE',
    'Local recruitment Dubai',
    'Bulk manpower recruitment',
    'White-collar search UAE',
    'HR consultancy Sharjah Abu Dhabi Dubai',
    'Manpower supply UAE',
  ],
  openGraph: {
    title: 'Dreams Global Group | Overseas & Local Recruitment and HR Support',
    description:
      'UAE-based recruitment group supporting Blue-Collar & White-Collar Roles across 25 industry sectors. Seven overseas sourcing markets, GCC recruitment support and international enquiries welcome.',
    url: 'https://dreamsglobalgroup.com',
    siteName: 'Dreams Global Group',
    type: 'website',
    images: [
      {
        url: '/WhatsApp_Image_2026-06-14_at_14.00.12_(2).jpeg',
        width: 800,
        height: 450,
        alt: 'Dreams Global Group - Follow Your Dreams',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dreams Global Group | Overseas & Local Recruitment and HR Support',
    description:
      'UAE-based recruitment group supporting Blue-Collar & White-Collar Roles across 25 industry sectors. Seven overseas sourcing markets, GCC recruitment support and international enquiries welcome.',
    images: ['/WhatsApp_Image_2026-06-14_at_14.00.12_(2).jpeg'],
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EmploymentAgency',
  name: 'Dreams Global Group',
  url: 'https://dreamsglobalgroup.com',
  logo: 'https://dreamsglobalgroup.com/WhatsApp_Image_2026-06-14_at_14.00.12_(2).jpeg',
  description:
    'UAE-based recruitment and HR support group bringing together Dreams Global HR Consultancy (ISO 9001:2015 certified) and Dreams Global Recruitment Agency.',
  email: 'connect@dreamsglobalhr.com',
  telephone: '+971 52 749 4249',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'AE',
  },
  areaServed: 'AE',
  subOrganization: [
    {
      '@type': 'EmploymentAgency',
      name: 'Dreams Global HR Consultancy',
      url: 'https://dreamsglobalgroup.com/hr-consultancy',
    },
    {
      '@type': 'EmploymentAgency',
      name: 'Dreams Global Recruitment Agency',
      url: 'https://dreamsglobalgroup.com/recruitment-agency',
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-inter antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <MotionProvider>
          {children}
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
