import type { Metadata } from 'next';
import './globals.css';
import { absoluteUrl, siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Riveo AI | Answer Engine Optimization for Technical Companies',
    template: '%s | Riveo AI'
  },
  description: siteConfig.description,
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Riveo AI | Answer Engine Optimization for Technical Companies',
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Riveo AI | Answer Engine Optimization for Technical Companies',
    description: siteConfig.description
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': absoluteUrl('/#organization'),
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        email: siteConfig.email,
        sameAs: siteConfig.sameAs,
        description: siteConfig.description,
        knowsAbout: siteConfig.services
      },
      {
        '@type': 'WebSite',
        '@id': absoluteUrl('/#website'),
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: {
          '@id': absoluteUrl('/#organization')
        }
      },
      {
        '@type': 'ProfessionalService',
        '@id': absoluteUrl('/#service'),
        name: siteConfig.name,
        url: siteConfig.url,
        email: siteConfig.email,
        description: siteConfig.shortDescription,
        provider: {
          '@id': absoluteUrl('/#organization')
        },
        areaServed: 'United States',
        serviceType: siteConfig.services
      }
    ]
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
