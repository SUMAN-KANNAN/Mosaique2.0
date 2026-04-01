import AnimateIn from '@/components/ui/AnimateIn';
import { Collaborator } from '@/lib/api';
import Image from 'next/image';

interface Props {
  collaborators: Collaborator[];
}

const FALLBACK_NAMES = [
  'Ministry of External Affairs, India',
  'Japan International Trainee & Skilled Worker Cooperation Organization',
  'VTU – Visvesvaraya Technological University',
  'JETRO Bangalore',
  'Osaka Prefecture Industry Alliance',
  'Tamil Nadu Skill Development Corporation',
];

export default function CollaboratorsSection({ collaborators }: Props) {
  return (
    <section className="py-20 border-y border-brand-border bg-brand-surface">
      <div className="container-site">
        <AnimateIn>
          <div className="text-center mb-12">
            <span className="tag">Partners & Collaborators</span>
            <h2 className="text-2xl font-display font-semibold text-brand-text mt-3">
              Trusted by Leading Institutions
            </h2>
          </div>
        </AnimateIn>

        {collaborators.length > 0 ? (
          <div className="overflow-hidden">
            <div className="flex gap-8 animate-marquee" style={{ width: 'max-content' }}>
              {[...collaborators, ...collaborators].map((c, i) => (
                <a
                  key={`${c.id}-${i}`}
                  href={c.website_url || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-40 h-16 grayscale hover:grayscale-0 opacity-40 hover:opacity-80 transition-all"
                >
                  {c.logo_url ? (
                    <Image src={c.logo_url} alt={c.name} width={120} height={48} className="object-contain" />
                  ) : (
                    <span className="text-brand-muted text-xs font-medium text-center">{c.name}</span>
                  )}
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {FALLBACK_NAMES.map((name, i) => (
              <AnimateIn key={name} delay={i * 0.08}>
                <div className="h-16 flex items-center justify-center card opacity-60 hover:opacity-100 transition-opacity">
                  <span className="text-brand-subtle text-xs font-medium text-center px-2">{name}</span>
                </div>
              </AnimateIn>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
