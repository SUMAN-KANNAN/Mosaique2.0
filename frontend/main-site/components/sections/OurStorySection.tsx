import AnimateIn from '@/components/ui/AnimateIn';
import SectionHeader from '@/components/ui/SectionHeader';
import { Flag, Lightbulb, Rocket } from 'lucide-react';

const MILESTONES = [
  {
    icon: Lightbulb,
    year: '2019',
    title: 'The Spark',
    desc: 'Founded in Coimbatore with a vision to build a meaningful bridge between India\'s tech talent and Japan\'s growing demand.',
  },
  {
    icon: Flag,
    year: '2021',
    title: 'First Placements',
    desc: 'Sent our first batch of SSW-certified professionals to partner companies in Tokyo and Osaka.',
  },
  {
    icon: Rocket,
    year: '2023',
    title: 'Academy Launch',
    desc: 'Launched nihon-go.academy — a dedicated online platform for JLPT N5–N1 and Business Japanese training.',
  },
];

export default function OurStorySection() {
  return (
    <section id="story" className="py-24 bg-white">
      <div className="container-site">
        <AnimateIn>
          <SectionHeader
            tag="Our Story"
            heading="Where India Meets Japan"
            subheading="We started as a small team with one big belief: language and technology together can build bridges that last generations."
          />
        </AnimateIn>

        <div className="mt-16 grid lg:grid-cols-2 gap-16 items-center">
          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-brand-border" />
            <div className="space-y-10">
              {MILESTONES.map(({ icon: Icon, year, title, desc }, i) => (
                <AnimateIn key={year} delay={i * 0.15} direction="left">
                  <div className="flex gap-6">
                    <div className="relative z-10 w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-brand-red" />
                    </div>
                    <div>
                      <span className="text-xs font-bold tracking-widest text-brand-red uppercase">
                        {year}
                      </span>
                      <h3 className="text-brand-text font-semibold text-lg mt-0.5">{title}</h3>
                      <p className="text-brand-muted text-sm mt-1 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>

          {/* Story text */}
          <AnimateIn direction="right" delay={0.2}>
            <div className="space-y-6 text-brand-muted leading-relaxed">
              <p>
                Mosaique was born from a simple observation: Japan needs skilled, culturally fluent
                IT professionals, and India has an abundance of talent ready for global opportunities.
                The only missing piece was a structured pathway — and that&apos;s exactly what we built.
              </p>
              <p>
                Starting with language training and visa facilitation, we expanded into IT staffing,
                tech consulting, and full-service digital transformation. Today, Mosaique operates at
                the intersection of education, technology, and international mobility.
              </p>
              <p>
                Our R&D team actively develops smart solutions — from AI-powered automation to
                IoT platforms — ensuring that every client partnership is backed by genuine
                technological expertise.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                {['JLPT Training', 'SSW Visa', 'IT Staffing', 'R&D', 'Consulting'].map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
