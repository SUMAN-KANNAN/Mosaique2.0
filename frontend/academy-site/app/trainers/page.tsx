import type { Metadata } from 'next';
import AnimateIn from '@/components/ui/AnimateIn';
import { Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Trainers',
  description: 'Meet the Mosaique Academy trainers — certified experts in Japanese language and technical skills with real Japan industry experience.',
};

const TRAINERS = [
  {
    initials: 'SK',
    name: 'Suman Kannan',
    title: 'Founder & Lead Trainer',
    specialty: 'IoT & Full Stack',
    specialtyColor: '#4B9FE0',
    courses: 'Technical Skills, SSW Prep',
    exp: '5+ Years',
    rating: 5,
    topColor: '#4B9FE0',
    bio: 'Founder of Mosaique, IoT & Full-Stack engineer with deep expertise in embedded systems, cloud, and Japan-focused curriculum design.',
  },
  {
    initials: 'HW',
    name: 'Harishwaran',
    title: 'Technical Training Head',
    specialty: 'Core Engineering',
    specialtyColor: '#52B86C',
    courses: 'Domain Skills, Manufacturing',
    exp: '4+ Years',
    rating: 5,
    topColor: '#52B86C',
    bio: 'Engineering specialist covering PLC, NX CAD, and embedded systems. Trains candidates for Japan\'s manufacturing sector.',
  },
  {
    initials: 'BL',
    name: 'Bala',
    title: 'Platform & Language Tech',
    specialty: 'Full Stack & Japanese',
    specialtyColor: '#F0A835',
    courses: 'N5, N4, Digital Tools',
    exp: '3+ Years',
    rating: 5,
    topColor: '#F0A835',
    bio: 'Bridges tech and language — teaches N5/N4 Japanese alongside digital tools, making students truly bilingual and job-ready.',
  },
  {
    initials: 'JP',
    name: 'Guest Trainer',
    title: 'Japan Language Expert',
    specialty: 'Native Japanese Speaker',
    specialtyColor: '#E86848',
    courses: 'N3, N4, Business Japanese',
    exp: 'Japan-based',
    rating: 5,
    topColor: '#E86848',
    bio: 'Native Japanese speaker from Japan who joins live sessions to give students authentic language practice and cultural insight.',
  },
];

export default function TrainersPage() {
  return (
    <div>
      <section className="py-14 section-tinted border-b border-academy-border text-center">
        <AnimateIn>
          <span className="section-tag">OUR TRAINERS</span>
          <h1 className="section-heading mt-2">Learn from the Best</h1>
        </AnimateIn>
      </section>

      <div className="container-site py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAINERS.map((trainer, i) => (
            <AnimateIn key={trainer.name} delay={i * 0.1}>
              <div className="card-colored h-full flex flex-col" style={{ borderTopColor: trainer.topColor }}>
                {/* Avatar */}
                <div className="flex justify-center mb-4">
                  <div
                    className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-display font-black text-white border-4"
                    style={{ backgroundColor: trainer.topColor, borderColor: trainer.topColor + '50' }}
                  >
                    {trainer.initials}
                  </div>
                </div>

                {/* Specialty badge */}
                <div className="flex justify-center mb-4">
                  <span
                    className="text-xs font-bold px-3 py-1.5 rounded-full border"
                    style={{
                      color: trainer.specialtyColor,
                      borderColor: trainer.specialtyColor + '40',
                      backgroundColor: trainer.specialtyColor + '12',
                    }}
                  >
                    {trainer.specialty}
                  </span>
                </div>

                {/* Info */}
                <h3 className="text-academy-text font-bold text-center text-lg mb-0.5">{trainer.name}</h3>
                <p className="text-sm font-medium text-center mb-3" style={{ color: trainer.topColor }}>{trainer.title}</p>
                <div className="border-t border-academy-border pt-3 mt-3 space-y-1.5 text-center">
                  <p className="text-academy-muted text-xs">
                    Courses: <span className="text-academy-text font-medium">{trainer.courses}</span>
                  </p>
                  <p className="text-sm font-semibold" style={{ color: trainer.topColor }}>
                    Exp: {trainer.exp}
                  </p>
                </div>

                {/* Stars */}
                <div className="flex justify-center gap-0.5 mt-3">
                  {Array.from({ length: trainer.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                <p className="text-academy-muted text-xs text-center mt-4 leading-relaxed flex-1">{trainer.bio}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </div>
  );
}
