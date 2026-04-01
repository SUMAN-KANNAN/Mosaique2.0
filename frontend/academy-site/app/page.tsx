'use client';

import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import {
  ArrowRight, GraduationCap, CheckCircle2, Star,
  Zap, Globe, BookOpen, Users, Award, TrendingUp,
  ChevronRight, Play,
} from 'lucide-react';
import AnimateIn from '@/components/ui/AnimateIn';
import { JAPANESE_COURSES, TECHNICAL_COURSES } from '@/lib/courses';
import { whatsappUrl } from '@/lib/utils';

/* ── Types ──────────────────────────────────────────────── */
interface StatItem {
  value: string;
  label: string;
  color: string;
  num: number;
  suffix: string;
}

/* ── Count-up hook ──────────────────────────────────────── */
function useCountUp(target: number, duration = 1800, isVisible: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, isVisible]);
  return count;
}

/* ── Animated stat card ─────────────────────────────────── */
function StatCard({ value, label, color, num, suffix }: StatItem) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useInView(ref, { once: true });
  const count = useCountUp(num, 1600, isVisible);
  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -6, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="stat-card border-t-4"
      style={{ borderTopColor: color }}
    >
      <div className="text-4xl font-display font-black" style={{ color }}>
        {isVisible ? `${count}${suffix}` : '0'}
      </div>
      <div className="text-academy-muted text-sm mt-1">{label}</div>
    </motion.div>
  );
}

/* ── Floating Japanese characters (decorative) ──────────── */
const KANJI = ['日', '本', '語', 'N5', 'N4', 'N3', '学', '習', '語', '技', '術', '夢'];

function FloatingKanji() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
      {KANJI.map((char, i) => (
        <motion.div
          key={i}
          className="absolute font-display font-black opacity-[0.05] text-academy-blue"
          style={{
            fontSize: `${2 + (i % 3) * 1.5}rem`,
            left:  `${(i * 37 + 5) % 95}%`,
            top:   `${(i * 23 + 8) % 90}%`,
          }}
          animate={{ y: [0, -20, 0], rotate: [0, i % 2 === 0 ? 8 : -8, 0] }}
          transition={{ duration: 5 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
        >
          {char}
        </motion.div>
      ))}
    </div>
  );
}

/* ── Animated mosaic logo visual ────────────────────────── */
function MosaiqueLogo() {
  const colors = ['#4B9FE0', '#52B86C', '#F0A835', '#E86848'];
  return (
    <div className="relative flex items-center justify-center w-72 h-72 sm:w-80 sm:h-80">
      {/* Outer ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border-2 border-dashed border-academy-blue/20"
      />
      {/* Second ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-6 rounded-full border border-dashed border-academy-green/20"
      />

      {/* Center circle with gradient blob */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-gradient-to-br from-academy-blue/10 via-academy-green/8 to-academy-amber/8 border border-academy-blue/20 flex items-center justify-center shadow-blue"
      >
        <GraduationCap className="w-24 h-24 text-academy-blue/60" />
      </motion.div>

      {/* Orbiting color dots */}
      {colors.map((color, i) => (
        <motion.div
          key={color}
          className="absolute w-5 h-5 rounded-full shadow-lg"
          style={{
            backgroundColor: color,
            top: '50%', left: '50%',
            marginTop: -10, marginLeft: -10,
          }}
          animate={{
            x: Math.cos((i * Math.PI) / 2) * 120,
            y: Math.sin((i * Math.PI) / 2) * 120,
            rotate: 360,
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear', delay: i * 3 }}
        />
      ))}

      {/* Floating badges */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-2 -right-2 bg-white border border-academy-border rounded-xl px-3 py-1.5 shadow-card flex items-center gap-1.5"
      >
        <span className="w-2 h-2 rounded-full bg-academy-green" />
        <span className="text-xs font-bold text-academy-text">JLPT Certified</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -bottom-2 -left-2 bg-white border border-academy-border rounded-xl px-3 py-1.5 shadow-card flex items-center gap-1.5"
      >
        <span className="w-2 h-2 rounded-full bg-academy-amber" />
        <span className="text-xs font-bold text-academy-text">100+ Placed</span>
      </motion.div>
    </div>
  );
}

/* ── Stats marquee strip ────────────────────────────────── */
const STRIP_ITEMS = [
  { icon: '🎌', text: 'Japan Placement Ready' },
  { icon: '📜', text: 'JLPT N5 → N3 Structured' },
  { icon: '⭐', text: '5.0 Student Rating' },
  { icon: '👩‍🎓', text: '200+ Students Trained' },
  { icon: '🏭', text: 'SSW Visa Preparation' },
  { icon: '🌏', text: 'Japan Industry Trainers' },
  { icon: '🎯', text: '95% JLPT Pass Rate' },
  { icon: '💼', text: '100+ Japan Placements' },
];

/* ── Page ───────────────────────────────────────────────── */
const STATS: StatItem[] = [
  { value: '5+',   label: 'Years of Training',  color: '#4B9FE0', num: 5,   suffix: '+' },
  { value: '200+', label: 'Students Trained',   color: '#52B86C', num: 200, suffix: '+' },
  { value: '100+', label: 'Placed in Japan',    color: '#F0A835', num: 100, suffix: '+' },
  { value: '95%',  label: 'JLPT Pass Rate',     color: '#E86848', num: 95,  suffix: '%' },
];

const WHY_US = [
  { color: '#4B9FE0', icon: BookOpen, text: 'JLPT-aligned curriculum — N5 to N3 in one structured program' },
  { color: '#52B86C', icon: Award,    text: 'Certified trainers with Japan industry experience' },
  { color: '#F0A835', icon: TrendingUp,text: '100% placement support after certification' },
  { color: '#E86848', icon: Zap,      text: 'Flexible batches — weekday & weekend' },
  { color: '#4B9FE0', icon: Globe,    text: 'Multilingual support (English, Hindi, Japanese)' },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white hero-mesh min-h-[88vh] flex items-center">
        <FloatingKanji />

        {/* Animated gradient blobs */}
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-academy-blue/6 animate-blob blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-academy-green/6 animate-blob-delay blur-3xl" />
        <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] rounded-full bg-academy-amber/5 animate-blob blur-2xl" />

        <div className="container-site relative z-10 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <AnimateIn>
            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-academy-blue/8 border border-academy-blue/20 text-academy-blue text-xs font-bold px-4 py-1.5 rounded-full mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-academy-blue animate-ping-slow" />
              WELCOME TO MOSAIQUE ACADEMY
            </motion.div>

            <h1 className="text-5xl sm:text-6xl font-display font-black leading-[1.05] tracking-tight text-academy-text mt-2">
              Japan-Ready Skills<br />
              <motion.span
                className="gradient-text-blue"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Start Right Here.
              </motion.span>
            </h1>

            <p className="text-academy-muted mt-5 text-lg leading-relaxed max-w-lg">
              Learn Japanese Language (N5–N3), Technical Skills, and get placed in Japan
              through our structured SSW visa training program.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link href="/enroll" className="btn-teal text-base px-8 py-4">
                  GET STARTED <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link href="/courses" className="btn-outline-teal text-base px-8 py-4">
                  VIEW COURSES <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>

            {/* Stats inline */}
            <div className="flex flex-wrap gap-8 mt-10">
              {[
                { value: '200+', label: 'Students',         color: '#4B9FE0' },
                { value: '100+', label: 'Placed in Japan',  color: '#52B86C' },
                { value: '5.0★', label: 'Rating',           color: '#F0A835' },
              ].map(({ value, label, color }) => (
                <div key={label}>
                  <div className="text-3xl font-display font-black" style={{ color }}>{value}</div>
                  <div className="text-academy-muted text-sm mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </AnimateIn>

          {/* Right — animated visual */}
          <AnimateIn direction="right" delay={0.2}>
            <div className="flex items-center justify-center">
              <MosaiqueLogo />
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── MARQUEE STRIP ─────────────────────────────────── */}
      <div className="overflow-hidden bg-academy-blue py-3 border-y border-academy-blue/20">
        <div className="flex animate-marquee whitespace-nowrap gap-0">
          {[...STRIP_ITEMS, ...STRIP_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-2 text-white text-xs font-bold px-6">
              <span>{item.icon}</span>
              <span>{item.text}</span>
              <span className="text-white/40 mx-2">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── JAPANESE COURSES PREVIEW ──────────────────────── */}
      <section className="py-20 section-tinted">
        <div className="container-site">
          <AnimateIn>
            <div className="flex items-center justify-between mb-10">
              <div>
                <span className="section-tag">JAPANESE LANGUAGE</span>
                <h2 className="text-2xl font-display font-bold text-academy-text">
                  Language Courses
                </h2>
              </div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link href="/courses" className="btn-outline-teal text-sm py-2">View All</Link>
              </motion.div>
            </div>
          </AnimateIn>

          <div className="flex flex-col gap-3">
            {JAPANESE_COURSES.map((course, i) => (
              <AnimateIn key={course.slug} delay={i * 0.07}>
                <motion.div whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 300 }}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-academy-border hover:border-academy-blue/30 bg-white hover:bg-academy-card-hover transition-all group shadow-card hover:shadow-card-lg"
                  >
                    {/* Level badge */}
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-display font-black text-lg shrink-0 shadow-sm"
                      style={{ backgroundColor: course.color }}
                    >
                      {course.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-academy-text font-semibold">{course.title}</span>
                        {course.badge && (
                          <span
                            className="text-xs font-bold px-2 py-0.5 rounded"
                            style={{ backgroundColor: course.badgeColor + '20', color: course.badgeColor, border: `1px solid ${course.badgeColor}40` }}
                          >
                            {course.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-academy-muted text-sm">{course.subtitle}</p>
                    </div>
                    <span className="text-academy-blue text-sm font-semibold group-hover:translate-x-1 transition-transform">
                      View →
                    </span>
                  </Link>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNICAL COURSES PREVIEW ─────────────────────── */}
      <section className="py-20 section-light">
        <div className="container-site">
          <AnimateIn>
            <div className="flex items-center justify-between mb-10">
              <div>
                <span className="section-tag">TECHNICAL SKILLS</span>
                <h2 className="text-2xl font-display font-bold text-academy-text">Technical Courses</h2>
              </div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link href="/courses" className="btn-outline-teal text-sm py-2">View All</Link>
              </motion.div>
            </div>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TECHNICAL_COURSES.slice(0, 6).map((course, i) => (
              <AnimateIn key={course.slug} delay={i * 0.08}>
                <motion.div whileHover={{ y: -5, scale: 1.02 }} transition={{ type: 'spring', stiffness: 280 }}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="card group flex items-center gap-4"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                      style={{ backgroundColor: course.color + '18', border: `1px solid ${course.color}40` }}
                    >
                      {course.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-academy-text font-semibold truncate">{course.title}</p>
                      <p className="text-academy-muted text-xs">{course.subtitle}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span
                        className="text-xs font-bold px-2 py-1 rounded text-white"
                        style={{ backgroundColor: course.color }}
                      >
                        {course.duration}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY MOSAIQUE (stats + reasons) ────────────────── */}
      <section className="py-20 section-tinted">
        <div className="container-site grid lg:grid-cols-2 gap-14 items-center">
          {/* Stats grid */}
          <AnimateIn direction="left">
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>
          </AnimateIn>

          {/* Why text */}
          <AnimateIn direction="right" delay={0.15}>
            <span className="section-tag">ABOUT US</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-academy-text mt-2 mb-4">
              Why Mosaique Academy?
            </h2>
            <p className="text-academy-muted leading-relaxed mb-6">
              Mosaique Academy is the dedicated training wing of Mosaique Private Limited, Bengaluru.
              We specialise in Japanese language education and technical skill training — purpose-built
              for candidates aiming to work in Japan through the SSW visa program.
            </p>
            <ul className="space-y-3">
              {WHY_US.map(({ color, icon: Icon, text }) => (
                <motion.li
                  key={text}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-white hover:shadow-card transition-all cursor-default"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: color + '18' }}
                  >
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>
                  <span className="text-academy-muted text-sm">{text}</span>
                </motion.li>
              ))}
            </ul>

            {/* Mission box */}
            <div className="mt-6 p-4 border border-academy-blue/20 bg-academy-blue/5 rounded-2xl">
              <p className="text-academy-blue text-sm font-semibold mb-1">Our Mission</p>
              <p className="text-academy-muted text-sm italic">
                To make every student Japan-ready — with the language, the skills, and the confidence
                to build a career in Japan.
              </p>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────── */}
      <section className="py-20 section-light">
        <div className="container-site">
          <AnimateIn>
            <div className="text-center mb-12">
              <span className="section-tag">STUDENT REVIEWS</span>
              <h2 className="text-3xl font-display font-bold text-academy-text">What Students Say</h2>
            </div>
          </AnimateIn>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                initials: 'RK', name: 'Rahul Kumar', role: 'Software Developer, Tokyo',
                quote: "Mosaique's N3 training got me my dream job in Japan. The structured curriculum and mock tests were exactly what I needed.",
                rating: 5, color: '#4B9FE0',
              },
              {
                initials: 'PS', name: 'Priya S.', role: 'Embedded Engineer, Tokyo',
                quote: 'The combined JLPT + Technical skills approach is unique. I landed at Renesas Electronics after Batch 4.',
                rating: 5, color: '#52B86C',
              },
              {
                initials: 'AM', name: 'Arun M.', role: 'IoT Engineer, Kyoto',
                quote: 'From zero Japanese to working at Omron in Kyoto in under a year. Mosaique made it possible.',
                rating: 5, color: '#F0A835',
              },
            ].map((t, i) => (
              <AnimateIn key={t.name} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 280 }}
                  className="card h-full flex flex-col"
                >
                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  {/* Quote */}
                  <p className="text-academy-muted text-sm leading-relaxed italic mb-5 flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-academy-border">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: t.color }}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-academy-text text-sm font-semibold">{t.name}</p>
                      <p className="text-academy-muted text-xs">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURE ICONS ROW ─────────────────────────────── */}
      <section className="py-14 section-tinted border-y border-academy-border">
        <div className="container-site">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { icon: '🎌', label: 'Japan-Focused',   desc: 'Curriculum built for Japan jobs',  color: '#4B9FE0' },
              { icon: '📜', label: 'JLPT Certified',  desc: 'N5 to N3 structured pathway',      color: '#52B86C' },
              { icon: '🏭', label: 'SSW Visa Prep',   desc: 'Manufacturing & service sectors',  color: '#F0A835' },
              { icon: '💼', label: '100% Placement',  desc: 'Full support till Japan job offer',color: '#E86848' },
            ].map((item, i) => (
              <AnimateIn key={item.label} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="flex flex-col items-center text-center p-5 rounded-2xl bg-white border border-academy-border shadow-card hover:shadow-card-lg hover:border-academy-blue/20 transition-all"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-3"
                    style={{ backgroundColor: item.color + '15' }}
                  >
                    {item.icon}
                  </div>
                  <p className="font-display font-bold text-academy-text text-sm mb-1">{item.label}</p>
                  <p className="text-academy-muted text-xs">{item.desc}</p>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENROLL CTA ────────────────────────────────────── */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-br from-academy-blue via-blue-600 to-academy-blue-dark text-white">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          {KANJI.slice(0, 6).map((char, i) => (
            <motion.div
              key={i}
              className="absolute font-display font-black text-white"
              style={{
                fontSize: `${3 + (i % 2) * 2}rem`,
                left:  `${(i * 40 + 5) % 90}%`,
                top:   `${(i * 30 + 10) % 80}%`,
                opacity: 0.15,
              }}
              animate={{ y: [0, -12, 0], rotate: [0, i % 2 === 0 ? 6 : -6, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
            >
              {char}
            </motion.div>
          ))}
        </div>

        <div className="container-site text-center relative z-10">
          <AnimateIn>
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center gap-2 bg-white/15 border border-white/30 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-academy-amber animate-ping-slow" />
              NEXT BATCH STARTING SOON
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-display font-black mb-4">
              Ready to Work in Japan?
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
              Limited seats available · Enroll early to secure your spot in the next batch.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.06, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/enroll"
                  className="inline-flex items-center gap-2 bg-white text-academy-blue font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all text-base"
                >
                  Enroll Now <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.06, y: -2 }} whileTap={{ scale: 0.97 }}>
                <a
                  href={whatsappUrl('919876543210', 'Hi! I want to know about the next batch at Mosaique Academy.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold px-8 py-4 rounded-xl border border-white/30 transition-all text-base"
                >
                  Chat on WhatsApp
                </a>
              </motion.div>
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
