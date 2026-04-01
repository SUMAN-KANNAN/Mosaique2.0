'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import LoadingRows from '@/components/ui/LoadingRows';
import EmptyState from '@/components/ui/EmptyState';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import {
  RefreshCw, Plus, Pencil, Trash2, Linkedin, Globe,
  Loader2, CheckCircle, X,
} from 'lucide-react';
import AIAssistPanel from '@/components/ui/AIAssistPanel';

interface BlogPost {
  id:           number;
  title:        string;
  slug:         string;
  excerpt:      string;
  content:      string;
  author_name:  string | null;
  category:     string;
  tags:         string[];
  seo_title:    string;
  meta_description: string;
  is_published: boolean;
  published_at: string | null;
  created_at:   string;
}

interface PublishResult {
  detail:            string;
  already_published: boolean;
  linkedin:          { success: boolean; message: string } | null;
}

function fmt(iso: string | null) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ─── Publish Modal ──────────────────────────────────────────

function PublishModal({ post, linkedInEnabled, onConfirm, onCancel, loading, result }: {
  post: BlogPost; linkedInEnabled: boolean;
  onConfirm: (postToLinkedIn: boolean) => void;
  onCancel: () => void; loading: boolean; result: PublishResult | null;
}) {
  const [withLinkedIn, setWithLinkedIn] = useState(linkedInEnabled);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ background: 'rgba(26,45,66,0.35)', backdropFilter: 'blur(4px)' }}>
      <div className="w-full max-w-md rounded-2xl overflow-hidden"
           style={{ background: '#FFFFFF', border: '1px solid #DDE8F5', boxShadow: '0 20px 60px rgba(26,45,66,0.18)' }}>
        <div className="px-6 pt-6 pb-4 border-b border-admin-border">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#E8F5EC' }}>
              <Globe className="w-4 h-4 text-admin-green" />
            </div>
            <div>
              <h3 className="font-semibold text-admin-text text-sm">Publish Blog Post</h3>
              <p className="text-xs text-admin-text/40 mt-0.5">This will make the post live on the website</p>
            </div>
          </div>
        </div>
        <div className="px-6 py-4">
          <p className="text-admin-text/40 text-xs uppercase tracking-wider mb-1.5">Post</p>
          <p className="text-admin-text font-semibold text-sm leading-snug line-clamp-2">{post.title}</p>
          {post.excerpt && <p className="text-admin-text/40 text-xs mt-1.5 line-clamp-2">{post.excerpt}</p>}
        </div>
        <div className="px-6 pb-4">
          <button
            onClick={() => setWithLinkedIn((v) => !v)} disabled={loading}
            className="w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left"
            style={{ borderColor: withLinkedIn ? '#0A66C2' : '#DDE8F5', background: withLinkedIn ? 'rgba(10,102,194,0.04)' : '#F8FAFE' }}
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: withLinkedIn ? 'rgba(10,102,194,0.12)' : '#EEF4FB' }}>
              <Linkedin className="w-4 h-4" style={{ color: withLinkedIn ? '#0A66C2' : '#94A8BE' }} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold" style={{ color: withLinkedIn ? '#0A66C2' : '#5A6E82' }}>Also share on LinkedIn</p>
              <p className="text-xs mt-0.5" style={{ color: '#94A8BE' }}>
                {linkedInEnabled ? 'Post as article link on your LinkedIn profile' : 'LinkedIn not configured — go to Settings → Social Media'}
              </p>
            </div>
            <div className="w-5 h-5 rounded-md border-2 flex items-center justify-center"
                 style={{ borderColor: withLinkedIn ? '#0A66C2' : '#DDE8F5', background: withLinkedIn ? '#0A66C2' : '#FFFFFF' }}>
              {withLinkedIn && <CheckCircle className="w-3 h-3 text-white" />}
            </div>
          </button>
        </div>
        {result && (
          <div className="px-6 pb-4">
            <div className={`p-3 rounded-xl text-xs ${result.linkedin?.success === false ? 'bg-admin-red/5 text-admin-red border border-admin-red/20' : 'bg-admin-green/5 text-admin-green border border-admin-green/20'}`}>
              <p className="font-semibold">{result.detail}</p>
              {result.linkedin && <p className="mt-1 opacity-80">{result.linkedin.message}</p>}
            </div>
          </div>
        )}
        <div className="px-6 pb-6 flex gap-3 justify-end">
          <button onClick={onCancel} disabled={loading} className="btn-ghost">Cancel</button>
          <button onClick={() => onConfirm(withLinkedIn && linkedInEnabled)} disabled={loading} className="btn-primary gap-2">
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {withLinkedIn && linkedInEnabled ? 'Publish + LinkedIn' : 'Publish'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Edit / New Modal ────────────────────────────────────────

function PostModal({ post, onClose, onSaved }: {
  post: BlogPost | null; onClose: () => void; onSaved: () => void;
}) {
  const [title,       setTitle]       = useState(post?.title            ?? '');
  const [slug,        setSlug]        = useState(post?.slug             ?? '');
  const [excerpt,     setExcerpt]     = useState(post?.excerpt          ?? '');
  const [content,     setContent]     = useState(post?.content          ?? '');
  const [category,    setCategory]    = useState(post?.category         ?? '');
  const [tags,        setTags]        = useState((post?.tags ?? []).join(', '));
  const [seoTitle,    setSeoTitle]    = useState(post?.seo_title        ?? '');
  const [metaDesc,    setMetaDesc]    = useState(post?.meta_description ?? '');
  const [saving,      setSaving]      = useState(false);
  const [error,       setError]       = useState('');

  async function save() {
    if (!title.trim()) { setError('Title is required.'); return; }
    setSaving(true); setError('');
    const payload = {
      title,
      slug:             slug || undefined,
      excerpt,
      content,
      category,
      tags:             tags.split(',').map((t) => t.trim()).filter(Boolean),
      seo_title:        seoTitle,
      meta_description: metaDesc,
    };
    try {
      if (post) {
        await api.patch(`/api/v1/cms/admin/blogs/${post.slug}/`, payload);
      } else {
        await api.post('/api/v1/cms/admin/blogs/', payload);
      }
      onSaved(); onClose();
    } catch {
      setError('Failed to save. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ background: 'rgba(10,20,35,0.55)', backdropFilter: 'blur(4px)' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-admin-text font-semibold">{post ? 'Edit Post' : 'New Blog Post'}</h2>
          <button onClick={onClose} className="btn-ghost p-1.5"><X className="w-4 h-4" /></button>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="field-label">Title <span className="text-admin-red">*</span></label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="input-field w-full" placeholder="Post title" />
            </div>
            <div>
              <label className="field-label">Slug</label>
              <input value={slug} onChange={(e) => setSlug(e.target.value)} className="input-field w-full font-mono text-xs" placeholder="auto-generated if empty" />
            </div>
          </div>
          <div>
            <label className="field-label">Excerpt</label>
            <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} className="input-field w-full resize-none" placeholder="Short description shown in listings…" />
          </div>
          <div>
            <label className="field-label">Content</label>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={8} className="input-field w-full resize-none font-mono text-xs" placeholder="Full article content (Markdown supported)…" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="field-label">Category</label>
              <input value={category} onChange={(e) => setCategory(e.target.value)} className="input-field w-full" placeholder="e.g. Japan, JLPT, Career" />
            </div>
            <div>
              <label className="field-label">Tags (comma-separated)</label>
              <input value={tags} onChange={(e) => setTags(e.target.value)} className="input-field w-full" placeholder="jlpt, japan, ssw" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="field-label">SEO Title</label>
              <input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="input-field w-full" placeholder="max 70 chars" maxLength={70} />
            </div>
            <div>
              <label className="field-label">Meta Description</label>
              <input value={metaDesc} onChange={(e) => setMetaDesc(e.target.value)} className="input-field w-full" placeholder="max 160 chars" maxLength={160} />
            </div>
          </div>
          {error && <p className="text-xs text-admin-red bg-admin-red/5 px-3 py-2 rounded-lg">{error}</p>}
          <div className="flex gap-3 pt-1">
            <button onClick={onClose} className="btn-ghost flex-1">Cancel</button>
            <button onClick={save} disabled={saving} className="btn-primary flex-1">
              {saving ? 'Saving…' : post ? 'Save Changes' : 'Create Post'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────

export default function BlogPage() {
  const { data, loading, error, refetch } = useFetch<BlogPost[]>('/api/v1/cms/admin/blogs/');
  const { data: settings } = useFetch<Record<string, { value: string }>>('/api/v1/cms/admin/settings/');

  const [filter,        setFilter]        = useState('');
  const [deleting,      setDeleting]      = useState<number | null>(null);
  const [publishPost,   setPublishPost]   = useState<BlogPost | null>(null);
  const [publishing,    setPublishing]    = useState(false);
  const [publishResult, setPublishResult] = useState<PublishResult | null>(null);
  const [editPost,      setEditPost]      = useState<BlogPost | null | undefined>(undefined);
  // undefined = modal closed, null = new post, BlogPost = edit

  const linkedInEnabled = settings?.linkedin_enabled?.value === 'true';

  async function unpublish(post: BlogPost) {
    await api.patch(`/api/v1/cms/admin/blogs/${post.slug}/`, { is_published: false });
    refetch();
  }

  async function handlePublishConfirm(postToLinkedIn: boolean) {
    if (!publishPost) return;
    setPublishing(true); setPublishResult(null);
    try {
      const res = await api.post<PublishResult>(`/api/v1/cms/admin/blogs/${publishPost.id}/publish/`, { post_to_linkedin: postToLinkedIn });
      setPublishResult(res);
      setTimeout(() => { setPublishPost(null); setPublishResult(null); refetch(); }, 2000);
    } catch (e) {
      setPublishResult({ detail: e instanceof Error ? e.message : 'Publish failed', already_published: false, linkedin: null });
    } finally {
      setPublishing(false);
    }
  }

  async function deletePost(post: BlogPost) {
    if (!confirm('Delete this post permanently?')) return;
    setDeleting(post.id);
    try {
      await api.delete(`/api/v1/cms/admin/blogs/${post.slug}/`);
      refetch();
    } finally {
      setDeleting(null);
    }
  }

  const rows = (data || []).filter((p) =>
    !filter || p.title.toLowerCase().includes(filter.toLowerCase()) || p.slug.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Blog Posts" subtitle="Manage articles published on mosaique.link/blog" />
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search title or slug…" className="input-field max-w-xs" />
            <div className="flex-1" />
            <span className="text-admin-text/30 text-xs">{rows.length} post{rows.length !== 1 ? 's' : ''}</span>
            <AIAssistPanel defaultType="blog_post" />
            <button onClick={refetch} className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
            <button onClick={() => setEditPost(null)} className="btn-primary gap-1.5"><Plus className="w-4 h-4" /> New Post</button>
          </div>
          {error && <div className="p-4 text-admin-red text-sm text-center">{error}</div>}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th><th>Title</th><th>Slug</th><th>Author</th><th>Status</th><th>Published</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? <LoadingRows cols={7} /> : rows.length === 0 ? (
                  <tr><td colSpan={7}><EmptyState message="No blog posts yet. Create your first post." /></td></tr>
                ) : rows.map((p) => (
                  <tr key={p.id}>
                    <td className="text-admin-text/30 text-xs">{p.id}</td>
                    <td>
                      <p className="text-admin-text font-medium max-w-[220px] truncate">{p.title}</p>
                      {p.excerpt && <p className="text-admin-text/30 text-xs max-w-[220px] truncate mt-0.5">{p.excerpt}</p>}
                    </td>
                    <td className="text-admin-text/40 text-xs font-mono">{p.slug}</td>
                    <td className="text-admin-text/60">{p.author_name || '—'}</td>
                    <td>
                      <span className={p.is_published ? 'badge badge-green' : 'badge badge-yellow'}>
                        {p.is_published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="text-admin-text/40 text-xs">{fmt(p.published_at)}</td>
                    <td>
                      <div className="flex items-center gap-1">
                        {p.is_published ? (
                          <button onClick={() => unpublish(p)} className="btn-ghost text-xs py-1 px-2">Unpublish</button>
                        ) : (
                          <button onClick={() => { setPublishPost(p); setPublishResult(null); }}
                            className="btn-ghost text-xs py-1 px-2 text-admin-green border border-admin-green/20 hover:bg-admin-green/5">
                            Publish
                          </button>
                        )}
                        <button onClick={() => setEditPost(p)} className="btn-ghost p-1.5" title="Edit">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => deletePost(p)} disabled={deleting === p.id}
                          className="btn-ghost p-1.5 text-admin-red/60 hover:text-admin-red hover:bg-admin-red/5">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {publishPost && (
        <PublishModal post={publishPost} linkedInEnabled={linkedInEnabled}
          onConfirm={handlePublishConfirm} onCancel={() => { setPublishPost(null); setPublishResult(null); }}
          loading={publishing} result={publishResult} />
      )}

      <AnimatePresence>
        {editPost !== undefined && (
          <PostModal post={editPost} onClose={() => setEditPost(undefined)} onSaved={refetch} />
        )}
      </AnimatePresence>
    </div>
  );
}
