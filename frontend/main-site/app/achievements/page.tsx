import type { Metadata } from 'next';
import { cms } from '@/lib/api';
import AnimateIn from '@/components/ui/AnimateIn';
import SectionHeader from '@/components/ui/SectionHeader';
import PageBackground from '@/components/ui/PageBackground';
import Image from 'next/image';
import { Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Achievements',
  description:
    'Mosaique milestones, awards, and recognitions — a testament to our commitment to India–Japan excellence.',
};

export const revalidate = 3600;

export default async function AchievementsPage() {
  let achievements: { id: number; title: string; year: number; is_featured: boolean; image_url?: string }[] = [];
  try {
    achievements = await cms.getAchievements();
  } catch {
    // fallback
  }

  const FALLBACK: typeof achievements = [
    { id: 1, title: '500+ Students Trained in JLPT by 2024', year: 2024, is_featured: true },
    { id: 2, title: 'First SSW Placement Batch — Osaka, Japan', year: 2021, is_featured: true },
    { id: 3, title: 'nihon-go.academy Platform Launch', year: 2023, is_featured: true },
    { id: 4, title: 'JETRO Bangalore Partnership', year: 2022, is_featured: false },
    { id: 5, title: 'Tamil Nadu MSME Digital Excellence Award', year: 2023, is_featured: false },
    { id: 6, title: 'Smart Farm Monitor — IIT Coimbatore Innovation Showcase', year: 2024, is_featured: false },
  ];

  const display = achievements.length > 0 ? achievements : FALLBACK;
  const featured = display.filter((a) => a.is_featured);
  const others = display.filter((a) => !a.is_featured);

  return (
    <div className="pt-16">
      <section className="py-24 bg-brand-bg relative overflow-hidden">
        <PageBackground variant="hero" />
        <div className="container-site text-center relative z-10">
          <AnimateIn>
            <SectionHeader
              tag="Achievements"
              heading="Milestones & Recognition"
              subheading="A growing record of impact, innovation, and trust earned across India and Japan."
            />
          </AnimateIn>
        </div>
      </section>

      {/* Featured achievements */}
      <section className="py-16 bg-white">
        <div className="container-site">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((a, i) => (
              <AnimateIn key={a.id} delay={i * 0.1}>
                <div className="card group relative overflow-hidden">
                  <div className="absolute top-4 right-4">
                    <Award className="w-5 h-5 text-brand-red/40" />
                  </div>
                  {a.image_url && (
                    <Image
                      src={a.image_url}
                      alt={a.title}
                      width={400}
                      height={200}
                      className="w-full h-40 object-cover rounded-lg mb-4"
                    />
                  )}
                  <span className="text-brand-red text-sm font-bold">{a.year}</span>
                  <h3 className="text-brand-text font-semibold text-lg mt-1">{a.title}</h3>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Others */}
      {others.length > 0 && (
        <section className="py-8 pb-16 bg-brand-bg">
          <div className="container-site">
            <h2 className="text-lg font-display font-semibold text-brand-muted mb-6 border-b border-brand-border pb-3">
              More Milestones
            </h2>
            <div className="space-y-4">
              {others.map((a, i) => (
                <AnimateIn key={a.id} delay={i * 0.08}>
                  <div className="flex items-center gap-4 py-3 border-b border-brand-border">
                    <span className="text-brand-red font-bold text-sm w-12 shrink-0">{a.year}</span>
                    <span className="text-brand-text">{a.title}</span>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
