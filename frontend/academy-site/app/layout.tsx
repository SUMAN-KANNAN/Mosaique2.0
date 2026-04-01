import type { Metadata } from 'next';
import { Inter, Syne } from 'next/font/google';
import './globals.css';
import { GoogleAnalytics } from '@next/third-parties/google';
import TopBar from '@/components/layout/TopBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ChatWidget from '@/components/layout/ChatWidget';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const syne = Syne({ subsets: ['latin'], variable: '--font-syne', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://academy.mosaique.link'),
  title: {
    default: 'Mosaique Academy — Japan-Ready Skills Start Here',
    template: '%s | Mosaique Academy',
  },
  description:
    'Learn Japanese (N5–N3), Technical Skills, and get placed in Japan through our SSW visa training program. JLPT-certified trainers, 95% pass rate, 100+ placements.',
  keywords: ['JLPT training', 'Japanese language course', 'SSW visa preparation', 'Japan placement', 'JLPT N5 N4 N3', 'Japanese course Bengaluru'],
  authors: [{ name: 'Mosaique Academy' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://academy.mosaique.link',
    siteName: 'Mosaique Academy',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ga4Id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;

  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body>
        {/* Top 4-color bar */}
        <div className="top-colorbar" />
        <TopBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
        {ga4Id && <GoogleAnalytics gaId={ga4Id} />}
      </body>
    </html>
  );
}
