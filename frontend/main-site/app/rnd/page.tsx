import type { Metadata } from 'next';
import { cms, type Project } from '@/lib/api';
import AnimateIn from '@/components/ui/AnimateIn';
import SectionHeader from '@/components/ui/SectionHeader';
import PageBackground from '@/components/ui/PageBackground';
import { Github, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'R&D Projects',
  description:
    'Explore Mosaique\'s in-house R&D projects — IoT platforms, AI tools, web applications, and open-source contributions.',
};

export const revalidate = 3600;

export default async function RnDPage() {
  let projects: Project[] = [];
  try {
    projects = await cms.getProjects();
  } catch {
    // fallback to empty
  }

  const FALLBACK: Project[] = [
    {
      id: 1, title: 'Smart Farm Monitor', slug: 'smart-farm',
      description: 'IoT-based crop monitoring with real-time soil sensors, weather integration, and AI-driven irrigation recommendations.',
      tech_stack: ['ESP32', 'MQTT', 'Django', 'React', 'TensorFlow Lite'],
      features: ['Real-time sensor data via MQTT', 'AI-powered irrigation alerts', 'Mobile-first dashboard', 'Weather API integration'],
      is_active: true,
    },
    {
      id: 2, title: 'Nihon-Go Academy LMS', slug: 'nihongo-platform',
      description: 'Full-featured LMS for JLPT training with video lectures, AI-scored mock tests, and learner analytics.',
      tech_stack: ['Next.js 14', 'Django REST', 'PostgreSQL', 'AWS S3', 'Celery'],
      features: ['HLS video streaming', 'AI JLPT mock grading', 'Progress analytics', 'Course enrollment workflows'],
      is_active: true,
    },
    {
      id: 3, title: 'AI Resume Screener', slug: 'resume-screener',
      description: 'Claude AI–powered tool that matches Indian candidates to Japan-specific job requirements with cultural fit scoring.',
      tech_stack: ['Python', 'Claude API', 'FastAPI', 'React', 'PostgreSQL'],
      features: ['NLP resume parsing', 'Japan job fit score', 'Bulk screening', 'HR dashboard'],
      is_active: true,
    },
    {
      id: 4, title: 'Mosaique Analytics Engine', slug: 'analytics-engine',
      description: 'UTM-aware event tracking and traffic dashboard for measuring India–Japan campaign performance.',
      tech_stack: ['Django', 'Celery', 'Redis', 'Chart.js', 'PostgreSQL'],
      features: ['UTM attribution', 'Real-time event streaming', 'Funnel analysis', 'GA4 enrichment'],
      is_active: true,
    },
  ];

  const display = projects.length > 0 ? projects : FALLBACK;

  return (
    <div className="pt-16">
      <section className="py-24 bg-brand-bg relative overflow-hidden">
        <PageBackground variant="hero" />
        <div className="container-site text-center relative z-10">
          <AnimateIn>
            <SectionHeader
              tag="Research & Development"
              heading="Projects We're Building"
              subheading="Our R&D team develops real-world solutions at the intersection of IoT, AI, and India-Japan digital infrastructure."
            />
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-8">
            {display.map((project, i) => (
              <AnimateIn key={project.id} delay={i * 0.1}>
                <div id={project.slug} className="card flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-brand-text font-semibold text-xl">{project.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${project.is_active ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-brand-border text-brand-subtle'}`}>
                      {project.is_active ? 'Active' : 'Archived'}
                    </span>
                  </div>

                  <p className="text-brand-muted leading-relaxed mb-5">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech_stack.map((tech: string) => (
                      <span key={tech} className="text-xs bg-brand-red/10 text-brand-red border border-brand-red/20 px-2.5 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="grid grid-cols-2 gap-2 mb-5">
                    {project.features.map((f: string) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-brand-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-red/60 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-3 mt-auto pt-4 border-t border-brand-border">
                    {'github_url' in project && project.github_url && (
                      <a href={project.github_url as string} target="_blank" rel="noopener noreferrer"
                         className="flex items-center gap-1.5 text-brand-subtle hover:text-brand-text text-sm transition-colors">
                        <Github className="w-4 h-4" /> GitHub
                      </a>
                    )}
                    <Link href="/contact" className="flex items-center gap-1.5 text-brand-red hover:text-red-600 text-sm ml-auto transition-colors">
                      Enquire <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-bg border-t border-brand-border relative overflow-hidden">
        <PageBackground />
        <div className="container-site text-center relative z-10">
          <AnimateIn>
            <h2 className="text-2xl font-display font-bold text-brand-text mb-4">
              Have a Project Idea?
            </h2>
            <p className="text-brand-muted mb-8">We love collaborating on innovative India–Japan tech challenges.</p>
            <Link href="/contact" className="btn-primary">Let&apos;s Build Together</Link>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
