import AnimateIn from '@/components/ui/AnimateIn';
import SectionHeader from '@/components/ui/SectionHeader';
import Link from 'next/link';
import { ArrowRight, Shield, TrendingUp, Globe2, Handshake, Clock, Award } from 'lucide-react';

const REASONS = [
  {
    icon: Shield,
    title: 'Proven Track Record',
    desc: '500+ trained students and 50+ successful Japan placements speak for our reliability.',
  },
  {
    icon: Globe2,
    title: 'Both-Side Expertise',
    desc: 'We understand Indian culture deeply and Japan business etiquette fluently — rare combination.',
  },
  {
    icon: TrendingUp,
    title: 'End-to-End Pipeline',
    desc: 'From training to placement to post-landing support — one partner, complete journey.',
  },
  {
    icon: Handshake,
    title: 'Trusted by Institutions',
    desc: 'University partnerships, government-aligned programs, and Japan agency accreditations.',
  },
  {
    icon: Clock,
    title: 'Fast Onboarding',
    desc: 'Structured onboarding that gets candidates or talent into action within weeks, not months.',
  },
  {
    icon: Award,
    title: 'Quality Assurance',
    desc: 'Rigorous screening, JLPT certification requirements, and quality benchmarks at every stage.',
  },
];

export default function WhyPartnerSection() {
  return (
    <section className="py-24 bg-brand-bg">
      <div className="container-site">
        <AnimateIn>
          <SectionHeader
            tag="Why Choose Us"
            heading="Why Partner with Mosaique?"
            subheading="We&apos;ve built the infrastructure, relationships, and expertise that make India–Japan collaboration seamless."
          />
        </AnimateIn>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map(({ icon: Icon, title, desc }, i) => (
            <AnimateIn key={title} delay={i * 0.1}>
              <div className="card group">
                <div className="w-10 h-10 rounded-lg bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mb-4 group-hover:bg-brand-red/20 transition-colors">
                  <Icon className="w-5 h-5 text-brand-red" />
                </div>
                <h3 className="text-brand-text font-semibold mb-2">{title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{desc}</p>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={0.5}>
          <div className="mt-16 text-center">
            <p className="text-brand-muted mb-6">
              Ready to build a Japan-aligned talent or tech partnership?
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/partner" className="btn-primary px-8 py-4">
                Become a Partner
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="btn-secondary px-8 py-4">
                Schedule a Call
              </Link>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
