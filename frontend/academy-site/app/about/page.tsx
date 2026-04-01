import type { Metadata } from 'next';
import AnimateIn from '@/components/ui/AnimateIn';
import Link from 'next/link';
import { ArrowRight, BookOpen, Award, TrendingUp, Zap, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About the Academy',
  description: 'Mosaique Academy — the dedicated training wing of Mosaique Private Limited, specialising in Japanese language education and technical skill training for Japan SSW visa candidates.',
};

const STATS = [
  { value: '5+',   label: 'Years of Training', color: '#4B9FE0' },
  { value: '200+', label: 'Students Trained',  color: '#52B86C' },
  { value: '100+', label: 'Placed in Japan',   color: '#F0A835' },
  { value: '95%',  label: 'JLPT Pass Rate',    color: '#E86848' },
];

const WHY_US = [
  { color: '#4B9FE0', icon: BookOpen,   text: 'JLPT-aligned curriculum — N5 to N3 in one program' },
  { color: '#52B86C', icon: Award,      text: 'Certified trainers with Japan industry experience' },
  { color: '#F0A835', icon: TrendingUp, text: '100% placement support after certification' },
  { color: '#E86848', icon: Zap,        text: 'Flexible batches — weekday & weekend' },
  { color: '#4B9FE0', icon: Globe,      text: 'Multilingual support (English, Hindi, Japanese)' },
];

export default function AboutPage() {
  return (
    <div>
      {/* Page header */}
      <section className="py-14 section-tinted border-b border-academy-border text-center">
        <AnimateIn>
          <span className="section-tag">ABOUT US</span>
          <h1 className="section-heading mt-2">Why Mosaique Academy?</h1>
        </AnimateIn>
      </section>

      <div className="container-site py-14">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — text */}
          <AnimateIn direction="left">
            <p className="text-academy-muted leading-relaxed mb-4">
              Mosaique Academy is the dedicated training wing of Mosaique Private Limited, Bengaluru.
              We specialise in Japanese language education and technical skill training — purpose-built
              for candidates aiming to work in Japan through the SSW visa program.
            </p>
            <p className="text-academy-muted leading-relaxed mb-8">
              Our curriculum is designed with Japan employers in mind. Every lesson, every mock test,
              every training module is built to make you job-ready — not just exam-ready.
            </p>

            <ul className="space-y-3 mb-10">
              {WHY_US.map(({ color, icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 p-3 rounded-xl hover:bg-academy-section transition-all">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: color + '18' }}
                  >
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>
                  <span className="text-academy-muted">{text}</span>
                </li>
              ))}
            </ul>

            <Link href="/enroll" className="btn-teal">
              Start Your Journey <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimateIn>

          {/* Right — stats */}
          <AnimateIn direction="right" delay={0.15}>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {STATS.map(({ value, label, color }) => (
                <div key={label} className="stat-card border-t-4" style={{ borderTopColor: color }}>
                  <div className="text-4xl font-display font-black" style={{ color }}>{value}</div>
                  <div className="text-academy-muted text-sm mt-1">{label}</div>
                </div>
              ))}
            </div>

            {/* Mission */}
            <div className="card border-l-4 border-academy-blue">
              <p className="text-academy-blue font-semibold text-sm mb-2">Our Mission</p>
              <p className="text-academy-muted italic leading-relaxed">
                To make every student Japan-ready — with the language, the skills, and the confidence
                to build a career in Japan.
              </p>
            </div>
          </AnimateIn>
        </div>
      </div>
    </div>
  );
}
