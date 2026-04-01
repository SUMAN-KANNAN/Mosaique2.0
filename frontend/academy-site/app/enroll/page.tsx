import type { Metadata } from 'next';
import AnimateIn from '@/components/ui/AnimateIn';
import EnrollForm from '@/components/forms/EnrollForm';
import { whatsappUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Enroll Now',
  description: 'Enroll in Mosaique Academy — Japanese language or technical skills courses. Limited seats available.',
};

const WHY = [
  'JLPT-aligned curriculum for N5 → N3',
  '100% placement support after training',
  'Certified trainers, small batch sizes',
  'SSW visa guidance end-to-end',
  'AI-powered practice chatbot 24/7',
  'Certificate recognized by Japan employers',
];

const DOT_COLORS = ['#4B9FE0', '#52B86C', '#F0A835', '#E86848', '#4B9FE0', '#52B86C'];

export default function EnrollPage() {
  return (
    <div>
      <section className="py-14 section-tinted border-b border-academy-border text-center">
        <AnimateIn>
          <span className="section-tag">ENROLL NOW</span>
          <h1 className="section-heading mt-2">Start Your Japan Journey Today</h1>
        </AnimateIn>
      </section>

      <div className="container-site py-14">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form — 3 cols */}
          <div className="lg:col-span-3">
            <AnimateIn direction="left">
              <EnrollForm />
            </AnimateIn>
          </div>

          {/* Why enroll — 2 cols */}
          <div className="lg:col-span-2">
            <AnimateIn direction="right" delay={0.15}>
              <div className="card">
                <h2 className="section-tag mb-4">WHY ENROLL WITH US?</h2>
                <ul className="space-y-3 mb-8">
                  {WHY.map((item, i) => (
                    <li key={item} className="flex items-center gap-3">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: DOT_COLORS[i] }}
                      />
                      <span className="text-academy-muted text-sm">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Urgency box */}
                <div className="p-4 border border-academy-blue/25 bg-academy-blue/5 rounded-2xl">
                  <p className="text-academy-blue font-bold mb-1">Next Batch Starting Soon!</p>
                  <p className="text-academy-muted text-sm mb-3">
                    Limited seats available · Enroll early to confirm your spot
                  </p>
                  <a
                    href={whatsappUrl('919876543210', 'Hi! I want to enroll in the next batch at Mosaique Academy. Please confirm seat availability.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-academy-blue text-sm font-semibold hover:underline"
                  >
                    Seats filling fast →
                  </a>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>
    </div>
  );
}
