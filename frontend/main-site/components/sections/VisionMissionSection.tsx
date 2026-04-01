import AnimateIn from '@/components/ui/AnimateIn';
import { Eye, Target } from 'lucide-react';

const VALUES = [
  { label: 'Integrity',     kanji: '誠実', color: '#CF5038' },
  { label: 'Excellence',    kanji: '卓越', color: '#4A9FD4' },
  { label: 'Collaboration', kanji: '協力', color: '#5BAF6C' },
  { label: 'Innovation',    kanji: '革新', color: '#F0A525' },
];

export default function VisionMissionSection() {
  return (
    <section className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-coral/4 via-transparent to-brand-blue/3" />

      <div className="container-site relative z-10">
        <AnimateIn>
          <div className="text-center mb-16">
            <span className="tag">Purpose</span>
            <h2 className="section-heading mt-4">Vision &amp; Mission</h2>
            <div className="mosaic-stripe w-24 mx-auto mt-4" />
          </div>
        </AnimateIn>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Vision — coral */}
          <AnimateIn direction="left" delay={0.1}>
            <div className="relative card p-8 overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: '#CF5038' }} />
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-1/2 translate-x-1/2" style={{ background: '#CF503810' }} />
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ background: '#CF503818', border: '1px solid #CF503835' }}>
                <Eye className="w-6 h-6" style={{ color: '#CF5038' }} />
              </div>
              <h3 className="text-2xl font-display font-bold text-brand-text mb-4">Our Vision</h3>
              <p className="text-brand-muted leading-relaxed">
                To become the most trusted India–Japan bridge company — enabling thousands of
                professionals to build meaningful careers in Japan while empowering Japanese
                organisations with India&apos;s best engineering and creative talent.
              </p>
            </div>
          </AnimateIn>

          {/* Mission — blue */}
          <AnimateIn direction="right" delay={0.2}>
            <div className="relative card p-8 overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: '#4A9FD4' }} />
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-1/2 translate-x-1/2" style={{ background: '#4A9FD410' }} />
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ background: '#4A9FD418', border: '1px solid #4A9FD435' }}>
                <Target className="w-6 h-6" style={{ color: '#4A9FD4' }} />
              </div>
              <h3 className="text-2xl font-display font-bold text-brand-text mb-4">Our Mission</h3>
              <p className="text-brand-muted leading-relaxed">
                To deliver holistic, outcome-driven services — from JLPT language mastery and SSW
                visa facilitation to IT staffing, tech consulting, and R&D — that create real,
                measurable impact for individuals and businesses on both sides of the India–Japan bridge.
              </p>
            </div>
          </AnimateIn>
        </div>

        {/* Values — each with its logo color */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {VALUES.map(({ label, kanji, color }, i) => (
            <AnimateIn key={label} delay={0.3 + i * 0.1}>
              <div className="text-center card py-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl" style={{ background: color }} />
                <div className="text-3xl font-display mb-2" style={{ color }}>{kanji}</div>
                <div className="text-brand-text font-semibold text-sm">{label}</div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
