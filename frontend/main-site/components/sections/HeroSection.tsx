'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import PageBackground from '@/components/ui/PageBackground';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-bg pt-16">

      {/* Animated background */}
      <PageBackground variant="hero" />

      {/* Japan circle motif — right side */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3
                        w-[500px] h-[500px] rounded-full border border-brand-red/10" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4
                        w-[320px] h-[320px] rounded-full border border-brand-red/15" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2
                        w-[160px] h-[160px] rounded-full bg-brand-red/6" />
      </div>

      <div className="container-site relative z-10 py-14 lg:py-20">
        <div className="max-w-2xl">

          {/* Location pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="inline-flex items-center gap-1.5 text-xs text-brand-muted
                       border border-brand-border bg-white rounded-full px-3 py-1.5 mb-3 shadow-card"
          >
            <MapPin className="w-3 h-3 text-brand-red" />
            Malleshwaram, Bengaluru · India × Japan
          </motion.div>

          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="tag">India × Japan Bridge</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display font-bold
                       leading-[1.08] tracking-tight text-brand-text"
          >
            Building{' '}
            <span className="mosaic-gradient-text">Japan-Ready</span>
            <br className="hidden sm:block" />
            {' '}Talent &amp;{' '}
            <span className="text-brand-muted">Tech Solutions</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 text-base sm:text-lg text-brand-muted max-w-lg leading-relaxed"
          >
            Mosaique bridges India and Japan through JLPT language training, SSW visa pathways,
            IT staffing, and smart tech consulting.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <Link href="https://nihon-go.academy" target="_blank" className="btn-primary px-6 py-3">
              Explore Academy
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="btn-secondary px-6 py-3">
              Talk to Us
            </Link>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.56 }}
            className="mt-10 flex flex-wrap gap-8 pb-4"
          >
            {[
              { value: '500+', label: 'Students Trained', color: '#CF5038' },
              { value: '50+',  label: 'Japan Placements', color: '#4A9FD4' },
              { value: '12+',  label: 'Industry Partners', color: '#5BAF6C' },
              { value: '5+',   label: 'Years R&D',         color: '#F0A525' },
            ].map(({ value, label, color }) => (
              <div key={label} className="flex flex-col">
                <span className="text-2xl font-display font-bold" style={{ color }}>{value}</span>
                <span className="text-xs text-brand-subtle mt-0.5">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="text-brand-subtle text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-6 bg-gradient-to-b from-brand-muted/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
