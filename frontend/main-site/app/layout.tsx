import type { Metadata } from 'next';
import { Inter, Syne, JetBrains_Mono } from 'next/font/google';
import dynamic from 'next/dynamic';
import './globals.css';
import { GoogleAnalytics } from '@next/third-parties/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ChatBot from '@/components/layout/ChatBot';
import UTMCapture from '@/components/layout/UTMCapture';

const DroneCanvas = dynamic(() => import('@/components/ui/DroneCanvas'), { ssr: false });

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mosaique.link'),
  title: {
    default: 'Mosaique — Japan-Ready Talent & Tech Solutions',
    template: '%s | Mosaique',
  },
  description:
    'Mosaique bridges India and Japan through language training, IT staffing, tech consulting, and digital transformation. SSW visa support. JLPT N5–N1 courses.',
  keywords: [
    'Japan IT staffing',
    'SSW visa India',
    'JLPT training Coimbatore',
    'Japanese language course',
    'India Japan IT collaboration',
    'Mosaique',
  ],
  authors: [{ name: 'Mosaique Private Limited' }],
  creator: 'Mosaique Private Limited',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://mosaique.link',
    siteName: 'Mosaique',
    title: 'Mosaique — Japan-Ready Talent & Tech Solutions',
    description:
      'Bridging India and Japan through language, talent, and technology.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mosaique — Japan-Ready Talent & Tech Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mosaique — Japan-Ready Talent & Tech Solutions',
    description: 'Bridging India and Japan through language, talent, and technology.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ga4Id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;

  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} ${jetbrains.variable}`}>
      <body>
        <UTMCapture />
        <DroneCanvas />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatBot />
        {ga4Id && <GoogleAnalytics gaId={ga4Id} />}
      </body>
    </html>
  );
}
