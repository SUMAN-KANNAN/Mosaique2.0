import AnimateIn from '@/components/ui/AnimateIn';
import { TrustStat } from '@/lib/api';

interface Props {
  stats: TrustStat[];
}

const FALLBACK: TrustStat[] = [
  { id: 1, label: 'Students Trained', value: '500+', sub_label: 'Across JLPT N5–N1', order: 1 },
  { id: 2, label: 'Japan Placements', value: '50+', sub_label: 'SSW & IT roles', order: 2 },
  { id: 3, label: 'Partner Companies', value: '12+', sub_label: 'India & Japan', order: 3 },
  { id: 4, label: 'Course Hours', value: '10,000+', sub_label: 'Live training hours', order: 4 },
  { id: 5, label: 'Pass Rate', value: '92%', sub_label: 'JLPT first attempt', order: 5 },
  { id: 6, label: 'Years Active', value: '5+', sub_label: 'Since 2019', order: 6 },
];

export default function TrustStatsSection({ stats }: Props) {
  const display = stats.length > 0 ? stats : FALLBACK;

  return (
    <section className="py-20 bg-brand-red/5 border-y border-brand-red/10">
      <div className="container-site">
        <AnimateIn>
          <div className="text-center mb-12">
            <span className="tag">Trust & Numbers</span>
            <h2 className="section-heading mt-4">Our Impact in Numbers</h2>
          </div>
        </AnimateIn>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {display
            .sort((a, b) => a.order - b.order)
            .map(({ id, label, value, sub_label }, i) => (
              <AnimateIn key={id} delay={i * 0.08}>
                <div className="text-center">
                  <div className="text-4xl font-display font-bold text-brand-text mb-1">{value}</div>
                  <div className="text-brand-red text-sm font-semibold">{label}</div>
                  <div className="text-brand-subtle text-xs mt-0.5">{sub_label}</div>
                </div>
              </AnimateIn>
            ))}
        </div>
      </div>
    </section>
  );
}
