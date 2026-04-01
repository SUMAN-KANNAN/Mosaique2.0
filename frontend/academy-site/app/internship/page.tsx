'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import AnimateIn from '@/components/ui/AnimateIn';
import { ArrowRight, MapPin, Clock, Building2, Star, Zap, Globe, Users } from 'lucide-react';
import { whatsappUrl } from '@/lib/utils';

/* ── Types ─────────────────────────────────── */
interface Internship {
  id: number;
  title: string;
  company: string;
  location: string;
  type: 'Remote' | 'On-Site' | 'Hybrid';
  domain: string;
  duration: string;
  stipend: string;
  skills: string[];
  color: string;
  icon: string;
  badge?: string;
  badgeColor?: string;
  description: string;
  open: boolean;
}

/* ── Data ───────────────────────────────────── */
const INTERNSHIPS: Internship[] = [
  {
    id: 1,
    title: 'IoT Engineering Intern',
    company: 'Mosaique Private Limited',
    location: 'Malleshwaram, Bengaluru',
    type: 'On-Site',
    domain: 'IoT & Embedded',
    duration: '3 Months',
    stipend: 'Stipend Provided',
    skills: ['Arduino', 'Raspberry Pi', 'MQTT', 'Python', 'AWS IoT'],
    color: '#4B9FE0',
    icon: '🔌',
    badge: 'Hiring',
    badgeColor: '#52B86C',
    description: 'Work on live IoT product deployments, sensor integration, and cloud connectivity. Get hands-on experience with industrial IoT systems used in Japan-bound projects.',
    open: true,
  },
  {
    id: 2,
    title: 'Japanese Language Teaching Assistant',
    company: 'Mosaique Academy',
    location: 'Malleshwaram, Bengaluru',
    type: 'On-Site',
    domain: 'Education / Japanese',
    duration: '2 Months',
    stipend: 'Stipend Provided',
    skills: ['JLPT N4+', 'Communication', 'Lesson Planning', 'MS Office'],
    color: '#E86848',
    icon: '🎌',
    badge: 'Hiring',
    badgeColor: '#52B86C',
    description: 'Assist certified trainers in conducting N5 and N4 Japanese language classes. Ideal for JLPT N4/N3 holders who want teaching experience and a stipend.',
    open: true,
  },
  {
    id: 3,
    title: 'Full-Stack Web Developer Intern',
    company: 'Mosaique Private Limited',
    location: 'Remote / Bengaluru',
    type: 'Hybrid',
    domain: 'Software Development',
    duration: '3–4 Months',
    stipend: 'Stipend Provided',
    skills: ['Next.js', 'Django', 'PostgreSQL', 'REST APIs', 'Tailwind CSS'],
    color: '#52B86C',
    icon: '💻',
    badge: 'Hiring',
    badgeColor: '#52B86C',
    description: 'Build and ship features on the Mosaique platform — from the Academy website to the admin dashboard. Work directly with the founder on production code.',
    open: true,
  },
  {
    id: 4,
    title: 'Embedded Systems Intern',
    company: 'Mosaique Private Limited',
    location: 'Malleshwaram, Bengaluru',
    type: 'On-Site',
    domain: 'Embedded / Firmware',
    duration: '3 Months',
    stipend: 'Stipend Provided',
    skills: ['C/C++', 'STM32', 'FreeRTOS', 'UART/SPI/I2C', 'Keil / CubeIDE'],
    color: '#F0A835',
    icon: '🔧',
    description: 'Develop firmware for embedded hardware products. Work on microcontroller programming, RTOS tasks, and hardware-software integration.',
    open: true,
  },
  {
    id: 5,
    title: 'Digital Marketing & Content Intern',
    company: 'Mosaique Academy',
    location: 'Remote',
    type: 'Remote',
    domain: 'Marketing / Content',
    duration: '2 Months',
    stipend: 'Stipend Provided',
    skills: ['SEO', 'Content Writing', 'Canva', 'Instagram', 'Google Analytics'],
    color: '#A855F7',
    icon: '📢',
    description: "Create content for Mosaique Academy's social media, blog, and SEO. Help grow the Academy's presence among students interested in Japan careers.",
    open: true,
  },
  {
    id: 6,
    title: 'PLC & Automation Intern',
    company: 'Mosaique Private Limited',
    location: 'Malleshwaram, Bengaluru',
    type: 'On-Site',
    domain: 'Industrial Automation',
    duration: '3 Months',
    stipend: 'Stipend Provided',
    skills: ['Siemens PLC', 'Ladder Logic', 'HMI', 'SCADA', 'AutoCAD Electrical'],
    color: '#E86848',
    icon: '⚙️',
    description: "Hands-on training in PLC programming and industrial automation — directly aligned with Japan's manufacturing sector SSW visa opportunities.",
    open: false,
  },
];

const PERKS = [
  { icon: '📜', title: 'Completion Certificate', desc: 'Industry-recognized certificate from Mosaique' },
  { icon: '🤝', title: 'Mentorship',             desc: 'Direct mentorship from the founding team' },
  { icon: '🎌', title: 'Japan Exposure',          desc: 'Understand Japanese work culture first-hand' },
  { icon: '💼', title: 'PPO Possibility',         desc: 'Top interns considered for full-time roles' },
  { icon: '🔗', title: 'LinkedIn Endorsement',    desc: 'Skills endorsed by verified professionals' },
  { icon: '📚', title: 'Free Course Access',      desc: 'Access to Academy Japanese/tech courses free' },
];

const TYPE_COLOR: Record<string, string> = {
  'On-Site': '#4B9FE0',
  'Remote':  '#52B86C',
  'Hybrid':  '#F0A835',
};

/* ── Page ───────────────────────────────────── */
export default function InternshipPage() {
  const open   = INTERNSHIPS.filter((i) => i.open);
  const closed = INTERNSHIPS.filter((i) => !i.open);

  return (
    <div>
      {/* ── HERO HEADER ── */}
      <section className="relative overflow-hidden section-tinted border-b border-academy-border py-16">
        {/* Decorative blobs */}
        <div className="absolute top-[-30%] right-[-5%] w-72 h-72 rounded-full bg-academy-blue/6 blur-3xl" />
        <div className="absolute bottom-[-30%] left-[-5%] w-56 h-56 rounded-full bg-academy-green/6 blur-2xl" />

        <div className="container-site relative z-10 text-center">
          <AnimateIn>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 bg-academy-green/10 border border-academy-green/25 text-academy-green text-xs font-bold px-4 py-1.5 rounded-full mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-academy-green animate-ping-slow" />
              APPLICATIONS OPEN
            </motion.div>

            <h1 className="section-heading mt-2 mb-4">
              Internship Opportunities
            </h1>
            <p className="text-academy-muted text-lg max-w-2xl mx-auto leading-relaxed">
              Gain real-world experience at Mosaique — work on live products, learn from
              Japan-focused engineers, and boost your career with a recognised certificate.
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-10">
              {[
                { value: `${open.length}`,  label: 'Open Roles',    color: '#52B86C' },
                { value: 'Paid',             label: 'Stipend',       color: '#4B9FE0' },
                { value: '2–4',             label: 'Months',        color: '#F0A835' },
                { value: '100%',            label: 'Certificate',   color: '#E86848' },
              ].map(({ value, label, color }) => (
                <div key={label} className="text-center">
                  <div className="text-3xl font-display font-black" style={{ color }}>{value}</div>
                  <div className="text-academy-muted text-sm mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── OPEN ROLES ── */}
      <section className="py-20 section-light">
        <div className="container-site">
          <AnimateIn>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-1 h-8 bg-academy-green rounded-full" />
              <div>
                <span className="section-tag">OPEN POSITIONS</span>
                <h2 className="text-2xl font-display font-bold text-academy-text">
                  {open.length} Roles Available Now
                </h2>
              </div>
            </div>
          </AnimateIn>

          <div className="grid md:grid-cols-2 gap-6">
            {open.map((role, i) => (
              <AnimateIn key={role.id} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -5, scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 280 }}
                  className="card flex flex-col h-full"
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                      style={{ backgroundColor: role.color + '15' }}
                    >
                      {role.icon}
                    </div>
                    <div className="flex items-center gap-2">
                      {role.badge && (
                        <span
                          className="text-xs font-bold px-2.5 py-1 rounded-full border"
                          style={{ color: role.badgeColor, borderColor: role.badgeColor + '40', backgroundColor: role.badgeColor + '12' }}
                        >
                          {role.badge}
                        </span>
                      )}
                      <span
                        className="text-xs font-bold px-2.5 py-1 rounded-full border"
                        style={{ color: TYPE_COLOR[role.type], borderColor: TYPE_COLOR[role.type] + '40', backgroundColor: TYPE_COLOR[role.type] + '12' }}
                      >
                        {role.type}
                      </span>
                    </div>
                  </div>

                  {/* Title + company */}
                  <h3 className="text-academy-text font-bold text-lg mb-0.5">{role.title}</h3>
                  <p className="text-sm font-medium mb-3" style={{ color: role.color }}>{role.company}</p>

                  {/* Description */}
                  <p className="text-academy-muted text-sm leading-relaxed mb-4 flex-1">{role.description}</p>

                  {/* Meta row */}
                  <div className="flex flex-wrap gap-3 text-xs text-academy-muted mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" style={{ color: role.color }} />
                      {role.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" style={{ color: role.color }} />
                      {role.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3 h-3" style={{ color: role.color }} />
                      {role.domain}
                    </span>
                  </div>

                  {/* Stipend */}
                  <div
                    className="text-sm font-bold px-3 py-2 rounded-xl mb-4 text-center"
                    style={{ backgroundColor: role.color + '10', color: role.color }}
                  >
                    Stipend: {role.stipend}
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {role.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-medium px-2.5 py-1 rounded-full bg-academy-section border border-academy-border text-academy-muted"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <a
                    href={whatsappUrl('919876543210', `Hi! I want to apply for the "${role.title}" internship at Mosaique.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-teal justify-center text-sm"
                    style={{ '--tw-ring-color': role.color } as React.CSSProperties}
                  >
                    Apply on WhatsApp <ArrowRight className="w-4 h-4" />
                  </a>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── PERKS STRIP ── */}
      <section className="py-16 section-tinted border-y border-academy-border">
        <div className="container-site">
          <AnimateIn>
            <div className="text-center mb-10">
              <span className="section-tag">WHAT YOU GET</span>
              <h2 className="text-2xl font-display font-bold text-academy-text">Intern Benefits</h2>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {PERKS.map((perk, i) => (
              <AnimateIn key={perk.title} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -5, scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="flex flex-col items-center text-center p-4 rounded-2xl bg-white border border-academy-border shadow-card hover:shadow-card-lg hover:border-academy-blue/20 transition-all"
                >
                  <div className="text-3xl mb-3">{perk.icon}</div>
                  <p className="font-display font-bold text-academy-text text-xs mb-1">{perk.title}</p>
                  <p className="text-academy-muted text-[11px] leading-relaxed">{perk.desc}</p>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSED / UPCOMING ROLES ── */}
      {closed.length > 0 && (
        <section className="py-16 section-light">
          <div className="container-site">
            <AnimateIn>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-8 bg-academy-muted/40 rounded-full" />
                <div>
                  <span className="text-xs font-bold tracking-[0.25em] uppercase text-academy-muted block mb-1">
                    COMING SOON
                  </span>
                  <h2 className="text-xl font-display font-bold text-academy-text">
                    Upcoming Roles — Notify Me
                  </h2>
                </div>
              </div>
            </AnimateIn>

            <div className="grid md:grid-cols-2 gap-4">
              {closed.map((role, i) => (
                <AnimateIn key={role.id} delay={i * 0.08}>
                  <div className="flex items-center gap-4 p-4 rounded-2xl border border-academy-border bg-academy-section opacity-70">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                      style={{ backgroundColor: role.color + '10' }}
                    >
                      {role.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-academy-text font-semibold">{role.title}</p>
                      <p className="text-academy-muted text-xs">{role.company} · {role.duration}</p>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-400 border border-gray-200 shrink-0">
                      Closed
                    </span>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="py-20 bg-gradient-to-br from-academy-blue via-blue-600 to-academy-blue-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          {['実', '習', '経', '験', '成', '長'].map((char, i) => (
            <motion.div
              key={i}
              className="absolute font-display font-black text-white"
              style={{ fontSize: '4rem', left: `${(i * 18) % 90}%`, top: `${(i * 25) % 70}%` }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
            >
              {char}
            </motion.div>
          ))}
        </div>

        <div className="container-site text-center relative z-10">
          <AnimateIn>
            <h2 className="text-3xl sm:text-4xl font-display font-black mb-4">
              Don&apos;t See the Right Role?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Send us your resume and area of interest — we&apos;ll reach out when the right opportunity opens up.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                <a
                  href={whatsappUrl('919876543210', "Hi! I'm interested in an internship at Mosaique. I'll share my resume and area of interest.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-academy-blue font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all text-base"
                >
                  Send Your Resume <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold px-8 py-4 rounded-xl border border-white/30 transition-all text-base"
                >
                  Contact Us
                </Link>
              </motion.div>
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
