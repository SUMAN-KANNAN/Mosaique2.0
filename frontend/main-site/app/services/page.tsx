import type { Metadata } from 'next';
import AnimateIn from '@/components/ui/AnimateIn';
import SectionHeader from '@/components/ui/SectionHeader';
import PageBackground from '@/components/ui/PageBackground';
import Link from 'next/link';
import { GraduationCap, Users, Code2, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Mosaique offers JLPT language training, SSW visa IT staffing, tech consulting, and digital solution development — a complete India-Japan service stack.',
};

const SERVICES = [
  {
    id: 'language',
    icon: GraduationCap,
    color: '#C8102E',
    title: 'Language Training',
    tagline: 'JLPT N5 to N1 & Business Japanese',
    description:
      'Our flagship training program prepares students for every JLPT level with live sessions, recorded classes, AI-scored mock tests, and dedicated 1-on-1 mentoring.',
    features: [
      'JLPT N5, N4, N3, N2, N1 full courses',
      'Business Japanese for workplace readiness',
      'SSW exam preparation (Kaigo, Tokutei Ginou)',
      'Native Japanese conversation partners',
      'Weekly mock tests with detailed feedback',
      'Flexible online & hybrid delivery',
    ],
    cta: { label: 'Explore Academy', href: 'https://nihon-go.academy', external: true },
  },
  {
    id: 'staffing',
    icon: Users,
    color: '#1565C0',
    title: 'IT Staffing & Placement',
    tagline: 'From resume to relocation',
    description:
      'We manage the complete journey from candidate screening through SSW visa documentation, employer matching, interview preparation, and post-landing support in Japan.',
    features: [
      'Candidate screening & skill assessment',
      'SSW visa documentation support',
      'Japan employer & JOB matching',
      'Interview coaching (Japanese etiquette)',
      'Pre-departure cultural orientation',
      'Post-landing settlement assistance',
    ],
    cta: { label: 'Submit Your Profile', href: '/contact', external: false },
  },
  {
    id: 'consulting',
    icon: Code2,
    color: '#2E7D32',
    title: 'Tech Consulting',
    tagline: 'Modernising Japanese SMEs',
    description:
      'We partner with Japanese small and medium enterprises to design and implement cloud architecture, workflow automation, API integrations, and DevOps pipelines.',
    features: [
      'Cloud migration (AWS, GCP, Azure)',
      'REST API design & integration',
      'n8n & workflow automation',
      'Database optimisation & scaling',
      'DevOps & CI/CD pipeline setup',
      'Security audit & hardening',
    ],
    cta: { label: 'Schedule a Consultation', href: '/contact', external: false },
  },
  {
    id: 'digital',
    icon: Cpu,
    color: '#7B1FA2',
    title: 'Digital Solutions',
    tagline: 'Custom web, IoT & AI products',
    description:
      'Our in-house R&D team builds production-grade digital products — from full-stack web applications and IoT dashboards to AI-powered tools tailored to your industry.',
    features: [
      'Full-stack web application development',
      'IoT sensor networks & dashboards',
      'AI/ML feature integration',
      'CMS & content platforms',
      'Admin dashboards & analytics',
      'Mobile-first, SEO-optimised builds',
    ],
    cta: { label: 'Start a Project', href: '/contact', external: false },
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-24 bg-brand-bg relative overflow-hidden">
        <PageBackground variant="hero" />
        <div className="container-site text-center relative z-10">
          <AnimateIn>
            <span className="tag">Services</span>
            <h1 className="section-heading mt-4 gradient-text">What We Do</h1>
            <p className="section-subheading mx-auto">
              Four interconnected pillars that together create the complete India–Japan bridge — for
              individuals, businesses, and institutions.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white">
        <div className="container-site space-y-24">
          {SERVICES.map(({ id, icon: Icon, color, title, tagline, description, features, cta }, i) => (
            <div
              key={id}
              id={id}
              className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Visual */}
              <AnimateIn direction={i % 2 === 0 ? 'left' : 'right'}>
                <div
                  className="aspect-video rounded-2xl flex items-center justify-center border relative overflow-hidden"
                  style={{ backgroundColor: color + '10', borderColor: color + '30' }}
                >
                  <div className="absolute inset-0 opacity-20"
                    style={{ background: `radial-gradient(circle at center, ${color}40, transparent)` }} />
                  <Icon className="w-24 h-24 opacity-10" style={{ color }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon className="w-16 h-16" style={{ color }} />
                  </div>
                </div>
              </AnimateIn>

              {/* Content */}
              <AnimateIn direction={i % 2 === 0 ? 'right' : 'left'} delay={0.15}>
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full border mb-4"
                    style={{ color, borderColor: color + '40', backgroundColor: color + '10' }}>
                    {tagline}
                  </div>
                  <h2 className="text-3xl font-display font-bold text-brand-text mb-4">{title}</h2>
                  <p className="text-brand-muted leading-relaxed mb-6">{description}</p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                    {features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color }} />
                        <span className="text-brand-muted text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>

                  {cta.external ? (
                    <a href={cta.href} target="_blank" rel="noopener noreferrer"
                       className="btn-primary" style={{ backgroundColor: color }}>
                      {cta.label} <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link href={cta.href} className="btn-primary" style={{ backgroundColor: color }}>
                      {cta.label} <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </AnimateIn>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-bg border-t border-brand-border relative overflow-hidden">
        <PageBackground />
        <div className="container-site text-center relative z-10">
          <AnimateIn>
            <h2 className="text-3xl font-display font-bold text-brand-text mb-4">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-brand-muted mb-8">
              Talk to our team — we&apos;ll map the right solution to your goals.
            </p>
            <Link href="/contact" className="btn-primary px-8 py-4">
              Book a Free Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
