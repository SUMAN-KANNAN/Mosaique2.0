'use client';

import { useState } from 'react';
import AnimateIn from '@/components/ui/AnimateIn';
import { cn } from '@/lib/utils';

const FILTERS = ['All', 'Placements', 'Exam Wins', 'Milestones'] as const;
type Filter = (typeof FILTERS)[number];

const ARTICLES = [
  {
    category: 'Placements',
    color: '#4B9FE0',
    title: 'Rahul Kumar joins Yamaha Digital Labs as Software Developer in Osaka',
    excerpt: 'Cleared JLPT N3 in Batch 3 — now leading full-stack projects in Japan.',
    author: 'Mosaique Academy',
    date: 'Feb 2025',
    icon: '💼',
  },
  {
    category: 'Exam Wins',
    color: '#52B86C',
    title: 'Batch 5 Achieves 100% N4 Pass Rate — All 12 Students Clear JLPT',
    excerpt: 'Historic result: every student passed N4 in the first attempt.',
    author: 'Mosaique Academy',
    date: 'Dec 2024',
    icon: '🏆',
  },
  {
    category: 'Placements',
    color: '#4B9FE0',
    title: 'Embedded Engineer Priya S. placed at Renesas Electronics, Tokyo',
    excerpt: 'After N4 training and embedded systems module — Batch 4 first placement.',
    author: 'Mosaique Academy',
    date: 'Jan 2025',
    icon: '💼',
  },
  {
    category: 'Exam Wins',
    color: '#52B86C',
    title: '22 Students Clear JLPT N3 — Mosaique Academy Sets New Record',
    excerpt: 'N3 batch achieves 88% pass rate — highest in the academy\'s history.',
    author: 'Mosaique Academy',
    date: 'Aug 2024',
    icon: '🏆',
  },
  {
    category: 'Placements',
    color: '#4B9FE0',
    title: 'IoT & Cloud Engineers from Batch 2 now working across Osaka & Tokyo',
    excerpt: 'Arun M. (IoT) at Omron, Kyoto · Dinesh B. (Cloud) at Fujitsu, Osaka.',
    author: 'Mosaique Academy',
    date: 'Nov 2023',
    icon: '💼',
  },
  {
    category: 'Milestones',
    color: '#E86848',
    title: 'Meena T. is Mosaique\'s first NX CAD Engineer placed in Japan',
    excerpt: 'Joined Yaskawa Electric, Fukuoka — a first for the academy\'s CAD track.',
    author: 'Mosaique Academy',
    date: 'Jan 2025',
    icon: '🎯',
  },
];

export default function ArticlesPage() {
  const [filter, setFilter] = useState<Filter>('All');
  const filtered = filter === 'All' ? ARTICLES : ARTICLES.filter((a) => a.category === filter);

  return (
    <div>
      <section className="py-14 section-tinted border-b border-academy-border">
        <div className="container-site">
          <AnimateIn>
            <span className="section-tag">ARTICLES</span>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h1 className="section-heading mt-2">Latest from Mosaique Academy</h1>
              {/* Filter tabs */}
              <div className="flex gap-2 flex-wrap">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={cn(
                      'text-xs font-bold px-4 py-2 rounded-lg border transition-all',
                      filter === f
                        ? 'bg-academy-blue text-white border-academy-blue shadow-blue'
                        : 'border-academy-border text-academy-muted hover:text-academy-blue hover:border-academy-blue',
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      <div className="container-site py-14">
        <div className="grid sm:grid-cols-2 gap-6">
          {filtered.map((article, i) => (
            <AnimateIn key={article.title} delay={i * 0.08}>
              <div className="flex gap-0 rounded-2xl border border-academy-border overflow-hidden bg-white hover:border-academy-blue/30 hover:shadow-card-lg transition-all group cursor-pointer">
                {/* Text */}
                <div className="flex-1 p-5">
                  <span
                    className="text-xs font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border mb-3 inline-block"
                    style={{ color: article.color, borderColor: article.color + '40', backgroundColor: article.color + '12' }}
                  >
                    {article.category}
                  </span>
                  <h3 className="text-academy-text font-semibold leading-snug mb-2 group-hover:text-academy-blue transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-academy-muted text-sm mb-3">{article.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-academy-muted">
                    <span className="text-academy-blue font-medium">{article.author}</span>
                    <span>·</span>
                    <span>{article.date}</span>
                  </div>
                </div>
                {/* Icon panel */}
                <div
                  className="w-24 flex items-center justify-center text-4xl shrink-0"
                  style={{ backgroundColor: article.color + '10' }}
                >
                  {article.icon}
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </div>
  );
}
