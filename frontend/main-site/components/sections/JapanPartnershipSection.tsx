import AnimateIn from '@/components/ui/AnimateIn';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const PILLARS = [
  'SSW (Specified Skilled Worker) visa facilitation',
  'JLPT-certified language trainers from Japan',
  'Direct partnerships with Japanese SMEs',
  'Business Japanese & workplace culture training',
  'Post-landing settlement support in Japan',
  'Japan employer-employee matching service',
];

export default function JapanPartnershipSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <AnimateIn direction="left">
            <div className="relative">
              {/* Japan flag inspired design */}
              <div className="aspect-square max-w-md mx-auto relative">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-red/10 to-transparent border border-brand-red/20" />
                <div className="absolute inset-8 rounded-2xl border border-brand-border bg-brand-bg" />
                {/* Center circle — Japanese flag sun */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-brand-red/15 border-2 border-brand-red/40 flex items-center justify-center">
                    <span className="text-5xl">🇯🇵</span>
                  </div>
                </div>
                {/* Decorative orbital rings */}
                <div className="absolute inset-4 rounded-full border border-dashed border-brand-border" />

                {/* Floating tags */}
                {[
                  { text: 'JLPT N1', top: '10%', left: '5%' },
                  { text: 'SSW Visa', top: '10%', right: '5%' },
                  { text: 'Tokyo Partner', bottom: '15%', left: '5%' },
                  { text: 'Osaka SME', bottom: '15%', right: '5%' },
                ].map(({ text, ...pos }) => (
                  <div
                    key={text}
                    className="absolute tag text-xs"
                    style={pos as React.CSSProperties}
                  >
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>

          {/* Text */}
          <div>
            <AnimateIn delay={0.1}>
              <span className="tag">Japan Partnership</span>
              <h2 className="section-heading mt-4">
                Your Gateway to Japan — Built on Real Relationships
              </h2>
              <p className="text-brand-muted leading-relaxed mt-4">
                We don&apos;t just connect people with Japan — we prepare them fully. Our partnerships
                with Japanese agencies, universities, and employers create a pipeline that&apos;s trusted
                on both sides of the Pacific.
              </p>
            </AnimateIn>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PILLARS.map((pillar, i) => (
                <AnimateIn key={pillar} delay={0.2 + i * 0.08}>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                    <span className="text-brand-muted text-sm">{pillar}</span>
                  </div>
                </AnimateIn>
              ))}
            </div>

            <AnimateIn delay={0.6}>
              <div className="mt-10 flex gap-4 flex-wrap">
                <Link href="/partner" className="btn-primary">
                  Partner With Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="https://nihon-go.academy" target="_blank" className="btn-secondary">
                  Explore Academy
                </Link>
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>
    </section>
  );
}
