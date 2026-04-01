import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCourseBySlug, ALL_COURSES } from '@/lib/courses';
import { whatsappUrl } from '@/lib/utils';
import AnimateIn from '@/components/ui/AnimateIn';
import { ArrowLeft, Award, Briefcase, Users, Star, CheckCircle2 } from 'lucide-react';

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return ALL_COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getCourseBySlug(params.slug);
  if (!course) return { title: 'Course Not Found' };
  return { title: course.title, description: course.description };
}

const FEATURE_ICONS: Record<string, React.ElementType> = {
  'Industry Certificate': Award,
  'Placement Support':    Briefcase,
  'Live Project Training':Star,
  'Japan-Ready Profile':  Users,
  'Live Projects':        Star,
  'Japan Workplace Ready':Users,
};

export default function CourseDetailPage({ params }: Props) {
  const course = getCourseBySlug(params.slug);
  if (!course) notFound();

  const trackLabel = course.track === 'japanese' ? 'JAPANESE LANGUAGE' : 'TECHNICAL';

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-academy-border section-tinted">
        <div className="container-site py-3 flex items-center gap-2 text-sm text-academy-muted">
          <Link href="/courses" className="hover:text-academy-blue transition-colors">All Courses</Link>
          <span>/</span>
          <span className="capitalize">{course.track === 'japanese' ? 'Japanese' : 'Technical'}</span>
          <span>/</span>
          <span className="text-academy-text font-medium">{course.title}</span>
        </div>
      </div>

      <div className="container-site py-12">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left — main content (3 cols) */}
          <div className="lg:col-span-3">
            <Link
              href="/courses"
              className="flex items-center gap-1.5 text-academy-muted hover:text-academy-blue text-sm mb-6 w-fit transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Courses
            </Link>

            <AnimateIn>
              {/* Track badge */}
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full border"
                  style={{ color: course.color, borderColor: course.color + '40', backgroundColor: course.color + '12' }}
                >
                  {trackLabel} · {course.title}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-display font-black text-academy-text mb-5">
                {course.title}
              </h1>

              {/* Info badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                {[
                  { label: course.duration, color: '#4B9FE0' },
                  { label: course.level,    color: '#52B86C' },
                  ...(course.jlptReq ? [{ label: course.jlptReq, color: '#F0A835' }] : []),
                ].map(({ label, color }) => (
                  <span
                    key={label}
                    className="px-4 py-2 rounded-xl text-sm font-semibold border"
                    style={{ color, borderColor: color + '40', backgroundColor: color + '12' }}
                  >
                    {label}
                  </span>
                ))}
              </div>

              {/* Syllabus */}
              <div className="mb-8">
                <h2 className="section-tag mb-4">SYLLABUS</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {course.syllabus.map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0 mt-1.5" style={{ backgroundColor: course.color }} />
                      <span className="text-academy-muted text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features bar */}
              <div className="grid sm:grid-cols-2 gap-3 p-5 bg-academy-section border border-academy-border rounded-2xl mb-8">
                {course.features.map((f) => {
                  const Icon = FEATURE_ICONS[f] || CheckCircle2;
                  return (
                    <div key={f} className="flex items-center gap-3">
                      <Icon className="w-5 h-5 shrink-0" style={{ color: course.color }} />
                      <span className="text-academy-muted text-sm">{f}</span>
                    </div>
                  );
                })}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <Link href="/enroll" className="btn-teal text-base px-8 py-4">
                  Enroll Now →
                </Link>
                <a
                  href={whatsappUrl('919876543210', `Hi! I want to know more about the ${course.title} course at Mosaique Academy.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-teal text-base px-8 py-4"
                >
                  Download Syllabus
                </a>
              </div>
            </AnimateIn>
          </div>

          {/* Right — sidebar (2 cols) */}
          <div className="lg:col-span-2">
            <AnimateIn direction="right" delay={0.15}>
              {/* Visual */}
              <div
                className="aspect-square rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden border"
                style={{ backgroundColor: course.color + '10', borderColor: course.color + '30' }}
              >
                <div className="text-8xl opacity-20">{course.icon}</div>
                <div className="absolute inset-0 flex items-center justify-center text-7xl">
                  {course.icon.length > 2 ? course.icon : (
                    <span className="font-display font-black" style={{ color: course.color, fontSize: '5rem' }}>
                      {course.icon}
                    </span>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                {course.highlights.map(({ label, value }) => (
                  <div key={label} className="stat-card">
                    <div className="text-2xl font-display font-black" style={{ color: course.color }}>{value}</div>
                    <div className="text-academy-muted text-xs mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>
    </div>
  );
}
