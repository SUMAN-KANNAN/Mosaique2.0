import AnimateIn from '@/components/ui/AnimateIn';
import SectionHeader from '@/components/ui/SectionHeader';
import Link from 'next/link';
import { GraduationCap, Users, Code2, Cpu, ArrowRight } from 'lucide-react';

/* Exact logo palette — one color per service pillar */
const SERVICES = [
  {
    icon: GraduationCap,
    title: 'Language Training',
    desc: 'JLPT N5–N1 courses, Business Japanese, and SSW exam prep through our nihon-go.academy platform. Live sessions, mock tests, and 1-on-1 mentoring.',
    href: '/services#language',
    color: '#CF5038',       // logo coral-red
    tagCls: 'tag-coral',
    tags: ['JLPT N5–N1', 'Business Japanese', 'SSW Exam'],
  },
  {
    icon: Users,
    title: 'IT Staffing & Placement',
    desc: 'End-to-end recruitment for Japan-bound professionals. SSW visa documentation, employer matching, and post-landing support.',
    href: '/services#staffing',
    color: '#4A9FD4',       // logo sky-blue
    tagCls: 'tag-blue',
    tags: ['SSW Visa', 'Job Matching', 'Relocation Support'],
  },
  {
    icon: Code2,
    title: 'Tech Consulting',
    desc: 'We help Japanese SMEs modernize with cloud architecture, API integrations, and automation workflows tailored for their operations.',
    href: '/services#consulting',
    color: '#5BAF6C',       // logo leaf-green
    tagCls: 'tag-green',
    tags: ['Cloud', 'Automation', 'API Integration'],
  },
  {
    icon: Cpu,
    title: 'Digital Solutions',
    desc: 'Custom web platforms, IoT dashboards, and AI-powered tools built by our in-house R&D team with production-grade quality.',
    href: '/services#digital',
    color: '#F0A525',       // logo amber-gold
    tagCls: 'tag-gold',
    tags: ['Web Apps', 'IoT', 'AI Tools'],
  },
];

export default function WhatWeDoSection() {
  return (
    <section className="py-24 bg-brand-bg">
      <div className="container-site">
        <AnimateIn>
          <SectionHeader
            tag="Services"
            heading="What We Do"
            subheading="Four pillars that drive our India–Japan impact — from the classroom to the boardroom."
          />
          {/* Mosaic colour stripe under heading */}
          <div className="mosaic-stripe w-24 mx-auto mt-4" />
        </AnimateIn>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map(({ icon: Icon, title, desc, href, color, tagCls, tags }, i) => (
            <AnimateIn key={title} delay={i * 0.1}>
              <Link
                href={href}
                className="group card flex flex-col h-full"
                style={{ ['--hover-color' as string]: color }}
              >
                {/* Top accent bar */}
                <div
                  className="h-1 rounded-full mb-5 -mx-6 -mt-6 rounded-t-2xl"
                  style={{ background: color }}
                />
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 shrink-0"
                  style={{ backgroundColor: color + '18', border: `1px solid ${color}35` }}
                >
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <h3 className="text-brand-text font-semibold text-lg mb-3">{title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed flex-1">{desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {tags.map((tag) => (
                    <span key={tag} className={`${tagCls} text-xs`}>{tag}</span>
                  ))}
                </div>
                <div
                  className="flex items-center gap-1 mt-5 text-sm font-medium group-hover:gap-2 transition-all"
                  style={{ color }}
                >
                  Learn more <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
