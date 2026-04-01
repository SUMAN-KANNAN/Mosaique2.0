import type { Metadata } from 'next';
import { cms, type BlogListResponse, type BlogPost } from '@/lib/api';
import AnimateIn from '@/components/ui/AnimateIn';
import PageBackground from '@/components/ui/PageBackground';
import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import { Clock, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Insights on Japanese language learning, Japan IT careers, SSW visa guidance, and tech innovation from the Mosaique team.',
};

export const revalidate = 3600;

export default async function BlogPage() {
  let posts: BlogListResponse = { results: [], count: 0, next: null, previous: null };
  try {
    posts = await cms.getBlogPosts(1);
  } catch {
    // fallback
  }

  const FALLBACK_POSTS: BlogPost[] = [
    {
      id: 1,
      title: 'JLPT N3 vs N2: Which Level Opens Japan Career Doors?',
      slug: 'jlpt-n3-vs-n2-career',
      excerpt: 'Understanding which JLPT level actually matters for getting hired in Japan — and how to fast-track your preparation.',
      tags: ['JLPT', 'Career', 'Japan'],
      author_name: 'Priya Madhavan',
      published_at: '2024-08-15',
      read_time_minutes: 6,
    },
    {
      id: 2,
      title: 'SSW Visa 2024: Complete Guide for Indian IT Professionals',
      slug: 'ssw-visa-2024-guide',
      excerpt: 'Everything you need to know about the Specified Skilled Worker visa — eligibility, exams, documentation, and timelines.',
      tags: ['SSW Visa', 'Immigration', 'Japan'],
      author_name: 'Suman Kannan',
      published_at: '2024-07-22',
      read_time_minutes: 12,
    },
    {
      id: 3,
      title: 'Building IoT Solutions with ESP32 and MQTT in 2024',
      slug: 'esp32-mqtt-iot-2024',
      excerpt: 'A practical guide to setting up reliable IoT pipelines using ESP32 microcontrollers, MQTT brokers, and cloud dashboards.',
      tags: ['IoT', 'ESP32', 'Engineering'],
      author_name: 'Suman Kannan',
      published_at: '2024-06-10',
      read_time_minutes: 8,
    },
    {
      id: 4,
      title: 'Why Japanese Companies Prefer Indian IT Talent',
      slug: 'japanese-companies-indian-it-talent',
      excerpt: 'Cultural alignment, English proficiency, and technical skills — the three reasons Japan is increasingly hiring from India.',
      tags: ['Japan', 'Staffing', 'Culture'],
      author_name: 'Arjun Mehta',
      published_at: '2024-05-30',
      read_time_minutes: 5,
    },
  ];

  const display = posts.results.length > 0 ? posts.results : FALLBACK_POSTS;

  return (
    <div className="pt-16">
      <section className="py-24 bg-brand-bg relative overflow-hidden">
        <PageBackground variant="hero" />
        <div className="container-site text-center relative z-10">
          <AnimateIn>
            <span className="tag">Blog</span>
            <h1 className="section-heading mt-4 gradient-text">Insights & Stories</h1>
            <p className="section-subheading mx-auto">
              Deep dives on Japanese language, Japan careers, tech innovation, and the India–Japan story.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-site">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {display.map((post, i) => (
              <AnimateIn key={post.id} delay={i * 0.08}>
                <Link href={`/blog/${post.slug}`} className="group card flex flex-col h-full">
                  {post.og_image_url ? (
                    <Image
                      src={post.og_image_url}
                      alt={post.title}
                      width={400}
                      height={200}
                      className="w-full h-44 object-cover rounded-xl mb-4"
                    />
                  ) : (
                    <div className="w-full h-44 bg-brand-red/5 border border-brand-red/10 rounded-xl mb-4 flex items-center justify-center">
                      <span className="text-brand-red/30 text-4xl font-display font-bold">
                        {post.title[0]}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.slice(0, 2).map((tag: string) => (
                      <span key={tag} className="tag text-xs">{tag}</span>
                    ))}
                  </div>

                  <h2 className="text-brand-text font-semibold text-lg mb-2 leading-snug group-hover:text-brand-red transition-colors flex-1">
                    {post.title}
                  </h2>
                  <p className="text-brand-muted text-sm leading-relaxed mb-4">{post.excerpt}</p>

                  <div className="flex items-center justify-between text-brand-subtle text-xs pt-3 border-t border-brand-border">
                    <span>{post.author_name}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.read_time_minutes} min
                    </span>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
