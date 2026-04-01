import AnimateIn from '@/components/ui/AnimateIn';
import SectionHeader from '@/components/ui/SectionHeader';

/* One logo color per step */
const STEPS = [
  { step: '01', color: '#CF5038', title: 'Discover & Assess',    desc: 'We begin with a deep-dive consultation — understanding your language level, career goals, or business requirements.' },
  { step: '02', color: '#4A9FD4', title: 'Customise the Path',   desc: 'We design a tailored roadmap: the right course level, study schedule, visa timeline, or staffing requirement.' },
  { step: '03', color: '#5BAF6C', title: 'Deliver & Support',    desc: 'Our trainers, recruiters, and tech consultants execute with precision — with weekly check-ins and live progress tracking.' },
  { step: '04', color: '#F0A525', title: 'Achieve & Grow',       desc: "Whether it's passing JLPT, landing a Japan job, or shipping a product — we measure success by your outcomes." },
];

export default function HowWeWorkSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container-site">
        <AnimateIn>
          <SectionHeader
            tag="Process"
            heading="How We Work"
            subheading="A structured, transparent process that removes uncertainty from your Japan journey or digital transformation."
          />
          <div className="mosaic-stripe w-24 mx-auto mt-4" />
        </AnimateIn>

        <div className="mt-16 relative">
          {/* Mosaic connecting line */}
          <div
            className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 z-0 rounded-full"
            style={{ background: 'linear-gradient(90deg, #CF5038, #4A9FD4, #5BAF6C, #F0A525)' }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {STEPS.map(({ step, color, title, desc }, i) => (
              <AnimateIn key={step} delay={i * 0.15}>
                <div className="flex flex-col items-center text-center">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shrink-0"
                    style={{ backgroundColor: color + '18', border: `2px solid ${color}50` }}
                  >
                    <span className="font-display font-bold text-lg" style={{ color }}>{step}</span>
                  </div>
                  <h3 className="text-brand-text font-semibold text-lg mb-2">{title}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed">{desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
