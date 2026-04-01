import type { Metadata } from 'next';
import AnimateIn from '@/components/ui/AnimateIn';

export const metadata: Metadata = {
  title: 'Alumni — Our Students in Japan',
  description: 'Meet Mosaique Academy alumni now working in Japan at companies like Yamaha, Renesas, Omron, and Fujitsu.',
};

const ALUMNI = [
  { initials: 'RK', name: 'Rahul Kumar',  role: 'Software Developer', company: 'Yamaha Digital Labs', city: 'Osaka',   batch: 'Batch 3', jlpt: 'N3', color: '#4B9FE0' },
  { initials: 'PS', name: 'Priya S.',     role: 'Embedded Engineer',  company: 'Renesas Electronics', city: 'Tokyo',   batch: 'Batch 4', jlpt: 'N4', color: '#52B86C' },
  { initials: 'AM', name: 'Arun M.',      role: 'IoT Engineer',       company: 'Omron Corporation',   city: 'Kyoto',   batch: 'Batch 2', jlpt: 'N3', color: '#F0A835' },
  { initials: 'KR', name: 'Kavitha R.',   role: 'Backend Engineer',   company: 'TechBridge Co.',      city: 'Tokyo',   batch: 'Batch 5', jlpt: 'N4', color: '#E86848' },
  { initials: 'DB', name: 'Dinesh B.',    role: 'Cloud Engineer',     company: 'Fujitsu Cloud Tech',  city: 'Osaka',   batch: 'Batch 2', jlpt: 'N3', color: '#4B9FE0' },
  { initials: 'MT', name: 'Meena T.',     role: 'NX CAD Engineer',    company: 'Yaskawa Electric',    city: 'Fukuoka', batch: 'Batch 4', jlpt: 'N4', color: '#52B86C' },
];

export default function AlumniPage() {
  return (
    <div>
      <section className="py-14 section-tinted border-b border-academy-border text-center">
        <AnimateIn>
          <span className="section-tag">ALUMNI</span>
          <h1 className="section-heading mt-2">Our Students in Japan</h1>
          <p className="text-academy-muted mt-3">100+ placed across top Japanese companies</p>
        </AnimateIn>
      </section>

      <div className="container-site py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALUMNI.map((alum, i) => (
            <AnimateIn key={alum.name} delay={i * 0.08}>
              <div className="card-colored h-full flex flex-col" style={{ borderTopColor: alum.color }}>
                {/* Top — avatar + JLPT badge */}
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-display font-black text-lg text-white"
                    style={{ backgroundColor: alum.color }}
                  >
                    {alum.initials}
                  </div>
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-full border"
                    style={{ color: alum.color, borderColor: alum.color + '40', backgroundColor: alum.color + '12' }}
                  >
                    {alum.jlpt} ✓
                  </span>
                </div>

                <h3 className="text-academy-text font-bold text-lg">{alum.name}</h3>
                <p className="font-semibold text-sm mt-0.5" style={{ color: alum.color }}>{alum.role}</p>

                <div
                  className="mt-3 px-3 py-2 rounded-lg text-sm text-center"
                  style={{ backgroundColor: alum.color + '10', border: `1px solid ${alum.color}25` }}
                >
                  <span className="font-semibold" style={{ color: alum.color }}>{alum.company}</span>
                  <span className="text-academy-muted"> · {alum.city}</span>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-academy-border">
                  <span className="text-academy-muted text-xs">{alum.batch}</span>
                  <button className="text-academy-blue text-sm font-semibold hover:underline transition-colors">
                    Read Story →
                  </button>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </div>
  );
}
