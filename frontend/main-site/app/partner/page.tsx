import type { Metadata } from 'next';
import AnimateIn from '@/components/ui/AnimateIn';
import PageBackground from '@/components/ui/PageBackground';
import PartnerForm from '@/components/forms/PartnerForm';
import { Building2, GraduationCap, Globe, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Partner With Us',
  description:
    'Partner with Mosaique as an investor, Japanese employer agency, university, or corporate sponsor. Build the India–Japan bridge together.',
};

const PARTNER_TYPES = [
  { icon: TrendingUp, type: 'INVESTOR', title: 'Investor', desc: 'Back Mosaique\'s growth into Japan\'s talent and tech ecosystem.' },
  { icon: Globe, type: 'JAPAN_AGENCY', title: 'Japan Agency', desc: 'Partner with us to source vetted, JLPT-certified Indian professionals.' },
  { icon: GraduationCap, type: 'UNIVERSITY', title: 'University / Institution', desc: 'Integrate our courses into your curriculum or skill development programs.' },
  { icon: Building2, type: 'CORPORATE', title: 'Corporate Sponsor', desc: 'CSR or co-branding partnerships for language and career initiatives.' },
];

export default function PartnerPage() {
  return (
    <div className="pt-16">
      <section className="py-24 bg-brand-bg relative overflow-hidden">
        <PageBackground variant="hero" />
        <div className="container-site text-center relative z-10">
          <AnimateIn>
            <span className="tag">Partnership</span>
            <h1 className="section-heading mt-4 gradient-text">Partner With Mosaique</h1>
            <p className="section-subheading mx-auto">
              We&apos;re actively building partnerships with institutions, agencies, and businesses that
              share our vision of a stronger India–Japan future.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Partner types */}
      <section className="py-16 border-b border-brand-border bg-white">
        <div className="container-site">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PARTNER_TYPES.map(({ icon: Icon, type, title, desc }, i) => (
              <AnimateIn key={type} delay={i * 0.1}>
                <div className="card text-center">
                  <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-brand-red" />
                  </div>
                  <h3 className="text-brand-text font-semibold mb-2">{title}</h3>
                  <p className="text-brand-muted text-sm">{desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-brand-bg">
        <div className="container-site max-w-2xl mx-auto">
          <AnimateIn>
            <h2 className="text-2xl font-display font-bold text-brand-text text-center mb-8">
              Submit Your Partnership Interest
            </h2>
            <PartnerForm />
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
