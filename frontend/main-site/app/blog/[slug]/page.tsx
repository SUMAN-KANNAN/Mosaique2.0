import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cms } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import PageBackground from '@/components/ui/PageBackground';
import { Clock, ArrowLeft, Calendar } from 'lucide-react';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const post = await cms.getBlogPost(params.slug);
    return {
      title: post.title,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        images: post.og_image_url ? [post.og_image_url] : [],
        type: 'article',
        publishedTime: post.published_at,
        authors: [post.author_name],
      },
    };
  } catch {
    return { title: 'Blog Post' };
  }
}

export default async function BlogPostPage({ params }: Props) {
  let post;
  try {
    post = await cms.getBlogPost(params.slug);
  } catch {
    notFound();
  }

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-16 bg-brand-bg border-b border-brand-border relative overflow-hidden">
        <PageBackground />
        <div className="container-site max-w-3xl mx-auto relative z-10">
          <Link href="/blog" className="flex items-center gap-2 text-brand-subtle hover:text-brand-red text-sm mb-8 transition-colors w-fit">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag: string) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl font-display font-bold text-brand-text leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-brand-subtle text-sm">
            <span className="font-medium text-brand-muted">{post.author_name}</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(post.published_at)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {post.read_time_minutes} min read
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="container-site max-w-3xl mx-auto">
          {post.og_image_url && (
            <Image
              src={post.og_image_url}
              alt={post.title}
              width={800}
              height={400}
              className="w-full rounded-2xl mb-10 object-cover"
            />
          )}

          <div
            className="prose prose-lg max-w-none
                       prose-headings:font-display prose-headings:text-brand-text
                       prose-p:text-brand-muted prose-p:leading-relaxed
                       prose-a:text-brand-red prose-a:no-underline hover:prose-a:underline
                       prose-strong:text-brand-text
                       prose-code:text-brand-red prose-code:bg-brand-red/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
                       prose-pre:bg-brand-bg prose-pre:border prose-pre:border-brand-border
                       prose-blockquote:border-brand-red prose-blockquote:text-brand-muted
                       prose-li:text-brand-muted"
            dangerouslySetInnerHTML={{ __html: post.content || '<p>' + post.excerpt + '</p>' }}
          />
        </div>
      </section>
    </div>
  );
}
