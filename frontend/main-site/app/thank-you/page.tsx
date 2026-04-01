import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Thank You',
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 bg-brand-bg">
      <div className="container-site text-center max-w-lg py-24">
        <div className="w-20 h-20 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-display font-bold text-brand-text mb-4">
          Message Received!
        </h1>
        <p className="text-brand-muted mb-8 leading-relaxed">
          Thank you for reaching out to Mosaique. Our team will review your message and get back to
          you within <strong className="text-brand-text">4–8 business hours</strong>.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/" className="btn-primary">
            Back to Home
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/blog" className="btn-secondary">
            Read Our Blog
          </Link>
        </div>
      </div>
    </div>
  );
}
