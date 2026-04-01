import AnimateIn from '@/components/ui/AnimateIn';
import SectionHeader from '@/components/ui/SectionHeader';
import Link from 'next/link';
import { Project } from '@/lib/api';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

interface Props {
  projects: Project[];
}

const FALLBACK: Project[] = [
  {
    id: 1,
    title: 'Smart Farm Monitor',
    slug: 'smart-farm',
    description: 'IoT-based crop monitoring system with real-time soil sensors, weather integration, and AI-driven irrigation recommendations.',
    tech_stack: ['ESP32', 'MQTT', 'Django', 'React', 'ML'],
    features: ['Real-time sensor data', 'AI alerts', 'Mobile dashboard'],
    is_active: true,
  },
  {
    id: 2,
    title: 'Nihon-Go Academy Platform',
    slug: 'nihongo-platform',
    description: 'Full-featured LMS for JLPT training with video lectures, AI-scored mock tests, and progress analytics.',
    tech_stack: ['Next.js', 'Django', 'PostgreSQL', 'AWS'],
    features: ['Video streaming', 'Mock JLPT tests', 'Progress analytics'],
    is_active: true,
  },
  {
    id: 3,
    title: 'AI Resume Screener',
    slug: 'resume-screener',
    description: 'Claude AI–powered resume analysis tool that matches candidates to Japan-specific job requirements and cultural fit.',
    tech_stack: ['Python', 'Claude API', 'FastAPI', 'React'],
    features: ['NLP parsing', 'Japan job fit score', 'Bulk screening'],
    is_active: true,
  },
];

export default function RnDProjectsSection({ projects }: Props) {
  const display = projects.length > 0 ? projects.slice(0, 3) : FALLBACK;

  return (
    <section className="py-24 bg-white">
      <div className="container-site">
        <AnimateIn>
          <SectionHeader
            tag="R&D"
            heading="Projects We're Building"
            subheading="In-house research and development that keeps Mosaique at the cutting edge."
          />
        </AnimateIn>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {display.map((project, i) => (
            <AnimateIn key={project.id} delay={i * 0.15}>
              <div className="card flex flex-col h-full group">
                <h3 className="text-brand-text font-semibold text-lg mb-2">{project.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed flex-1">{project.description}</p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech_stack.map((tech) => (
                    <span key={tech} className="text-xs bg-brand-red/10 text-brand-red border border-brand-red/20 px-2 py-0.5 rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <ul className="mt-4 space-y-1.5">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-brand-subtle">
                      <span className="w-1 h-1 rounded-full bg-brand-red/60 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-brand-border">
                  {project.github_url && (
                    <a href={project.github_url} target="_blank" rel="noopener noreferrer"
                       className="text-brand-subtle hover:text-brand-text transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  <Link href={`/rnd#${project.slug}`}
                        className="flex items-center gap-1 text-brand-red text-sm font-medium ml-auto group-hover:gap-2 transition-all">
                    Details <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={0.4}>
          <div className="text-center mt-10">
            <Link href="/rnd" className="btn-secondary">
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
