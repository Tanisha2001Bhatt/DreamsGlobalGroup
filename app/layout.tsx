import './globals.css';
import type { Metadata } from 'next';
import { Montserrat, Inter } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://dreamsglobalgroup.com'),
  title: 'Dreams Global Group | Recruitment and HR Support UAE',
  description:
    'UAE-based Dreams Global Group brings together Dreams Global HR Consultancy and Dreams Global Recruitment Agency for local and overseas blue-collar and white-collar recruitment and HR support.',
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
    title: 'Dreams Global Group | Recruitment and HR Support UAE',
    description:
      'UAE-based Dreams Global Group brings together Dreams Global HR Consultancy and Dreams Global Recruitment Agency for local and overseas blue-collar and white-collar recruitment and HR support.',
    url: 'https://dreamsglobalgroup.com',
    siteName: 'Dreams Global Group',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dreams Global Group | Recruitment and HR Support UAE',
    description:
      'UAE-based Dreams Global Group brings together Dreams Global HR Consultancy and Dreams Global Recruitment Agency for local and overseas blue-collar and white-collar recruitment and HR support.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${montserrat.variable} ${inter.variable} font-inter antialiased`}>
        {children}
      </body>
    </html>
  );
}
