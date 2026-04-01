import AnimateIn from '@/components/ui/AnimateIn';
import SectionHeader from '@/components/ui/SectionHeader';
import { Testimonial } from '@/lib/api';
import { Star } from 'lucide-react';

interface Props {
  testimonials: Testimonial[];
}

const FALLBACK: Testimonial[] = [
  {
    id: 1,
    initials: 'AK',
    full_name: 'Arjun Kumar',
    quote: 'Mosaique\'s JLPT N3 course was a game-changer. The structured curriculum and 1-on-1 mentoring helped me clear the exam in the very first attempt. Now I\'m working in Tokyo!',
    role: 'Software Engineer',
    location: 'Tokyo, Japan',
    rating: 5,
  },
  {
    id: 2,
    initials: 'SM',
    full_name: 'Sneha Mehta',
    quote: 'The SSW visa support was outstanding. They handled every document, prepared me for the interview, and even helped with settling in Japan. Truly end-to-end service.',
    role: 'Nurse Practitioner',
    location: 'Osaka, Japan',
    rating: 5,
  },
  {
    id: 3,
    initials: 'RN',
    full_name: 'Rajesh Narayanan',
    quote: 'We hired Mosaique for our digital transformation project. Their team delivered a robust web platform on time, with excellent communication throughout. Highly recommend.',
    role: 'CTO',
    location: 'Bengaluru, India',
    rating: 5,
  },
  {
    id: 4,
    initials: 'PY',
    full_name: 'Priya Yamamoto',
    quote: 'As a Japanese employer, finding culturally aware Indian IT talent was always a challenge. Mosaique\'s candidates are already business-Japanese proficient. Remarkable.',
    role: 'HR Director',
    location: 'Tokyo, Japan',
    rating: 5,
  },
];

export default function TestimonialsSection({ testimonials }: Props) {
  const display = testimonials.length > 0 ? testimonials : FALLBACK;

  return (
    <section className="py-24 bg-brand-bg">
      <div className="container-site">
        <AnimateIn>
          <SectionHeader
            tag="Testimonials"
            heading="What Our Community Says"
            subheading="Real stories from students, professionals, and business partners."
          />
        </AnimateIn>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {display.map((t, i) => (
            <AnimateIn key={t.id} delay={i * 0.1}>
              <div className="card flex flex-col h-full">
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-500 fill-yellow-400" />
                  ))}
                </div>

                <blockquote className="text-brand-muted text-sm leading-relaxed flex-1 italic">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-brand-border">
                  <div className="w-10 h-10 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red font-bold text-sm shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-brand-text font-semibold text-sm">{t.full_name}</p>
                    <p className="text-brand-subtle text-xs">
                      {t.role} · {t.location}
                    </p>
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
