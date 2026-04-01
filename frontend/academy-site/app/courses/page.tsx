import type { Metadata } from 'next';
import Link from 'next/link';
import AnimateIn from '@/components/ui/AnimateIn';
import { TECHNICAL_COURSES, JAPANESE_COURSES } from '@/lib/courses';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'All Courses',
  description: 'Browse all Mosaique Academy courses — Japanese N5 to N3, Business Japanese, IoT, Embedded Systems, AI/ML, Cloud Engineering, and more.',
};

export default function CoursesPage() {
  return (
    <div>
      {/* Header */}
      <section className="py-14 section-tinted border-b border-academy-border text-center">
        <AnimateIn>
          <span className="section-tag">ALL COURSES</span>
          <h1 className="section-heading mt-2">Choose Your Learning Track</h1>
        </AnimateIn>
      </section>

      <div className="container-site py-14">
        {/* Technical */}
        <section className="mb-16">
          <AnimateIn>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-academy-blue rounded-full" />
                <h2 className="text-xl font-display font-bold text-academy-text uppercase tracking-wide">
                  Technical Courses
                </h2>
              </div>
              <span className="text-xs font-bold text-academy-blue border border-academy-blue/25 bg-academy-blue/8 px-3 py-1 rounded-full">
                {TECHNICAL_COURSES.length} Courses · Click to View Details
              </span>
            </div>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 gap-4">
            {TECHNICAL_COURSES.map((course, i) => (
              <AnimateIn key={course.slug} delay={i * 0.07}>
                <Link
                  href={`/courses/${course.slug}`}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-academy-border bg-white hover:border-academy-blue/30 hover:bg-academy-card-hover transition-all group shadow-card hover:shadow-card-lg hover:-translate-y-0.5"
                >
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0"
                    style={{ backgroundColor: course.color + '18', border: `1px solid ${course.color}40` }}
                  >
                    {course.icon}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-academy-text font-semibold">{course.title}</p>
                    <p className="text-academy-muted text-sm">{course.subtitle}</p>
                  </div>

                  {/* Duration + View */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded text-white"
                      style={{ backgroundColor: course.color }}
                    >
                      {course.duration}
                    </span>
                    <span className="text-academy-blue text-xs font-semibold group-hover:translate-x-0.5 transition-transform">
                      View →
                    </span>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </section>

        {/* Japanese */}
        <section>
          <AnimateIn>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-academy-coral rounded-full" />
                <h2 className="text-xl font-display font-bold text-academy-text uppercase tracking-wide">
                  Japanese Language
                </h2>
              </div>
              <span className="text-xs font-bold text-academy-coral border border-academy-coral/25 bg-academy-coral/8 px-3 py-1 rounded-full">
                {JAPANESE_COURSES.length} Courses
              </span>
            </div>
          </AnimateIn>

          <div className="flex flex-col gap-3">
            {JAPANESE_COURSES.map((course, i) => (
              <AnimateIn key={course.slug} delay={i * 0.08}>
                <Link
                  href={`/courses/${course.slug}`}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-academy-border bg-white hover:border-academy-blue/30 hover:bg-academy-card-hover transition-all group shadow-card hover:shadow-card-lg hover:-translate-y-0.5"
                >
                  {/* Level tile */}
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center font-display font-black text-xl text-white shrink-0"
                    style={{ backgroundColor: course.color }}
                  >
                    {course.icon}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-academy-text font-semibold">{course.title}</span>
                      {course.badge && (
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded"
                          style={{ backgroundColor: course.badgeColor + '20', color: course.badgeColor, border: `1px solid ${course.badgeColor}40` }}
                        >
                          {course.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-academy-muted text-sm">{course.subtitle}</p>
                  </div>

                  <span className="text-academy-blue text-sm font-semibold group-hover:translate-x-0.5 transition-transform shrink-0">
                    View →
                  </span>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </section>
      </div>

      {/* CTA */}
      <section className="py-12 section-tinted border-t border-academy-border text-center">
        <AnimateIn>
          <p className="text-academy-muted mb-4">Not sure which course to pick?</p>
          <Link href="/contact" className="btn-teal">
            Talk to a Counsellor <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimateIn>
      </section>
    </div>
  );
}
