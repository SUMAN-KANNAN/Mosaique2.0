import type { Metadata } from 'next';
import { cms, type JobListing } from '@/lib/api';
import AnimateIn from '@/components/ui/AnimateIn';
import SectionHeader from '@/components/ui/SectionHeader';
import PageBackground from '@/components/ui/PageBackground';
import Link from 'next/link';
import { MapPin, Clock, ArrowRight, Briefcase } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join the Mosaique team and help build the India–Japan bridge. Explore open positions in education, technology, and business development.',
};

export const revalidate = 3600;

const JOB_TYPE_LABELS: Record<string, string> = {
  FULL_TIME: 'Full-time',
  PART_TIME: 'Part-time',
  CONTRACT: 'Contract',
  INTERNSHIP: 'Internship',
};

export default async function CareerPage() {
  let jobs: JobListing[] = [];
  try {
    jobs = await cms.getJobs();
  } catch {
    // fallback
  }

  const FALLBACK_JOBS: JobListing[] = [
    { id: 1, title: 'Japanese Language Trainer (N3–N1)', slug: 'japanese-trainer', job_type: 'FULL_TIME', location: 'Coimbatore / Remote', description: 'Conduct live JLPT N3–N1 online classes, design study materials, and mentor students toward exam success. JLPT N2 or above required.', requirements: 'JLPT N2 or above. 1+ year teaching experience.', is_active: true, created_at: '2024-09-01' },
    { id: 2, title: 'Full-Stack Developer (Django + Next.js)', slug: 'fullstack-dev', job_type: 'FULL_TIME', location: 'Coimbatore', description: 'Build and maintain our academy platform, admin dashboard, and client-facing web applications. Work directly with the founding team.', requirements: 'Django, DRF, Next.js, PostgreSQL, AWS.', is_active: true, created_at: '2024-09-01' },
    { id: 3, title: 'Business Development Executive (Japan)', slug: 'bde-japan', job_type: 'FULL_TIME', location: 'Remote / Hybrid', description: 'Identify and onboard Japanese employer partners for our staffing pipeline. Japanese proficiency highly desirable.', requirements: 'B2B sales experience. Japanese (N3+) preferred.', is_active: true, created_at: '2024-09-01' },
    { id: 4, title: 'IoT & Embedded Engineer', slug: 'iot-engineer', job_type: 'CONTRACT', location: 'Coimbatore', description: 'Design firmware and hardware prototypes for our smart agriculture R&D project. ESP32, MQTT, and sensor integration experience required.', requirements: 'ESP32, FreeRTOS, MQTT, C/C++.', is_active: true, created_at: '2024-09-01' },
  ];

  const display = jobs.length > 0 ? jobs : FALLBACK_JOBS;
  const activeJobs = display.filter((j) => j.is_active);

  return (
    <div className="pt-16">
      <section className="py-24 bg-brand-bg relative overflow-hidden">
        <PageBackground variant="hero" />
        <div className="container-site text-center relative z-10">
          <AnimateIn>
            <SectionHeader
              tag="Careers"
              heading="Join the Mosaique Team"
              subheading="Help us build the most trusted India–Japan bridge company. We're looking for educators, engineers, and relationship builders."
            />
          </AnimateIn>
        </div>
      </section>

      {/* Why work here */}
      <section className="py-16 border-b border-brand-border bg-white">
        <div className="container-site">
          <AnimateIn>
            <h2 className="text-2xl font-display font-bold text-brand-text text-center mb-10">
              Why Work at Mosaique?
            </h2>
          </AnimateIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { emoji: '🇯🇵', title: 'Japan Exposure', desc: 'Work with Japanese partners and gain global cross-cultural experience.' },
              { emoji: '🚀', title: 'Startup Energy', desc: 'Fast-moving environment where your ideas directly shape the product.' },
              { emoji: '📚', title: 'Free JLPT Training', desc: 'All employees get access to our full Japanese language curriculum.' },
              { emoji: '🌐', title: 'Remote-Friendly', desc: 'Flexible work arrangements for most roles.' },
            ].map(({ emoji, title, desc }, i) => (
              <AnimateIn key={title} delay={i * 0.1}>
                <div className="card text-center">
                  <div className="text-4xl mb-3">{emoji}</div>
                  <h3 className="text-brand-text font-semibold mb-2">{title}</h3>
                  <p className="text-brand-muted text-sm">{desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Job listings */}
      <section className="py-16 bg-brand-bg">
        <div className="container-site">
          <AnimateIn>
            <h2 className="text-2xl font-display font-bold text-brand-text mb-8 flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-brand-red" />
              Open Positions
              <span className="ml-2 text-sm font-normal text-brand-subtle">({activeJobs.length} openings)</span>
            </h2>
          </AnimateIn>

          {activeJobs.length === 0 ? (
            <AnimateIn>
              <div className="card text-center py-16">
                <p className="text-brand-muted">No open positions right now. Check back soon or send us your CV.</p>
                <Link href="/contact" className="btn-primary mt-6 inline-flex">Send Open Application</Link>
              </div>
            </AnimateIn>
          ) : (
            <div className="space-y-4">
              {activeJobs.map((job, i) => (
                <AnimateIn key={job.id} delay={i * 0.08}>
                  <div className="card flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        <h3 className="text-brand-text font-semibold text-lg">{job.title}</h3>
                        <span className="tag text-xs">
                          {JOB_TYPE_LABELS[job.job_type] || job.job_type}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-brand-subtle text-sm mb-2">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {new Date(job.created_at).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                      <p className="text-brand-muted text-sm leading-relaxed">{job.description}</p>
                    </div>
                    <Link
                      href={`/contact?job=${job.slug}`}
                      className="btn-primary shrink-0 text-sm py-2"
                    >
                      Apply Now
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </AnimateIn>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
