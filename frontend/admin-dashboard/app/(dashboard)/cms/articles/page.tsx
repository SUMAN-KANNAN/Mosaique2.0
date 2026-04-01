'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import LoadingRows from '@/components/ui/LoadingRows';
import EmptyState from '@/components/ui/EmptyState';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import { RefreshCw, Plus, Pencil, Trash2, X } from 'lucide-react';
import AIAssistPanel from '@/components/ui/AIAssistPanel';

interface Article {
  id:           number;
  title:        string;
  slug:         string;
  author_name:  string | null;
  excerpt:      string;
  content:      string;
  category:     string;
  tags:         string[];
  seo_title:    string;
  meta_description: string;
  is_published: boolean;
  published_at: string | null;
  created_at:   string;
}

function fmt(iso: string | null) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ─── Edit / New Modal ────────────────────────────────────────

function ArticleModal({ article, onClose, onSaved }: {
  article: Article | null; onClose: () => void; onSaved: () => void;
}) {
  const [title,    setTitle]    = useState(article?.title    ?? '');
  const [slug,     setSlug]     = useState(article?.slug     ?? '');
  const [excerpt,  setExcerpt]  = useState(article?.excerpt  ?? '');
  const [content,  setContent]  = useState(article?.content  ?? '');
  const [category, setCategory] = useState(article?.category ?? 'academy');
  const [tags,     setTags]     = useState((article?.tags ?? []).join(', '));
  const [saving,   setSaving]   = useState(false);
  const [error,    setError]    = useState('');

  async function save() {
    if (!title.trim()) { setError('Title is required.'); return; }
    setSaving(true); setError('');
    const payload = {
      title,
      slug:    slug || undefined,
      excerpt, content, category,
      tags:    tags.split(',').map((t) => t.trim()).filter(Boolean),
    };
    try {
      if (article) {
        await api.patch(`/api/v1/cms/admin/blogs/${article.slug}/`, payload);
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
          <h2 className="text-admin-text font-semibold">{article ? 'Edit Article' : 'New Article'}</h2>
          <button onClick={onClose} className="btn-ghost p-1.5"><X className="w-4 h-4" /></button>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="field-label">Title <span className="text-admin-red">*</span></label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="input-field w-full" placeholder="Article title" />
            </div>
            <div>
              <label className="field-label">Slug</label>
              <input value={slug} onChange={(e) => setSlug(e.target.value)} className="input-field w-full font-mono text-xs" placeholder="auto-generated if empty" />
            </div>
          </div>
          <div>
            <label className="field-label">Excerpt</label>
            <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} className="input-field w-full resize-none" placeholder="Short description…" />
          </div>
          <div>
            <label className="field-label">Content</label>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={8} className="input-field w-full resize-none font-mono text-xs" placeholder="Article body (Markdown supported)…" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="field-label">Category</label>
              <input value={category} onChange={(e) => setCategory(e.target.value)} className="input-field w-full" placeholder="e.g. academy, JLPT" />
            </div>
            <div>
              <label className="field-label">Tags (comma-separated)</label>
              <input value={tags} onChange={(e) => setTags(e.target.value)} className="input-field w-full" placeholder="jlpt, study, n3" />
            </div>
          </div>
          {error && <p className="text-xs text-admin-red bg-admin-red/5 px-3 py-2 rounded-lg">{error}</p>}
          <div className="flex gap-3 pt-1">
            <button onClick={onClose} className="btn-ghost flex-1">Cancel</button>
            <button onClick={save} disabled={saving} className="btn-primary flex-1">
              {saving ? 'Saving…' : article ? 'Save Changes' : 'Create Article'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────

export default function ArticlesPage() {
  const { data, loading, error, refetch } = useFetch<Article[]>('/api/v1/cms/admin/blogs/?category=academy');
  const [filter,   setFilter]   = useState('');
  const [deleting, setDeleting] = useState<number | null>(null);
  const [editArticle, setEditArticle] = useState<Article | null | undefined>(undefined);

  async function togglePublish(a: Article) {
    await api.patch(`/api/v1/cms/admin/blogs/${a.slug}/`, { is_published: !a.is_published });
    refetch();
  }

  async function deleteArticle(a: Article) {
    if (!confirm('Delete this article?')) return;
    setDeleting(a.id);
    try {
      await api.delete(`/api/v1/cms/admin/blogs/${a.slug}/`);
      refetch();
    } finally {
      setDeleting(null);
    }
  }

  const rows = (data || []).filter((a) =>
    !filter || a.title.toLowerCase().includes(filter.toLowerCase()) || a.slug.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Articles" subtitle="Academy blog articles shown on nihon-go.academy/articles" />
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search title or slug…" className="input-field max-w-xs" />
            <div className="flex-1" />
            <span className="text-admin-text/30 text-xs">{rows.length} article{rows.length !== 1 ? 's' : ''}</span>
            <button onClick={refetch} className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
            <AIAssistPanel defaultType="article" />
            <button onClick={() => setEditArticle(null)} className="btn-primary gap-1.5"><Plus className="w-4 h-4" /> New Article</button>
          </div>
          {error && <div className="p-4 text-admin-red text-sm text-center">{error}</div>}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th><th>Title</th><th>Author</th><th>Status</th><th>Tags</th><th>Published</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? <LoadingRows cols={7} /> : rows.length === 0 ? (
                  <tr><td colSpan={7}><EmptyState title="No articles yet" message="Write your first academy article." /></td></tr>
                ) : rows.map((a) => (
                  <tr key={a.id}>
                    <td className="text-admin-text/30 text-xs">{a.id}</td>
                    <td>
                      <p className="text-admin-text font-medium max-w-[240px] truncate">{a.title}</p>
                      <p className="text-admin-text/30 text-xs font-mono">{a.slug}</p>
                    </td>
                    <td className="text-admin-text/60">{a.author_name || '—'}</td>
                    <td>
                      <span className={a.is_published ? 'badge badge-green' : 'badge badge-yellow'}>
                        {a.is_published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="text-admin-text/40 text-xs max-w-[140px] truncate">
                      {a.tags?.join(', ') || '—'}
                    </td>
                    <td className="text-admin-text/40 text-xs">{fmt(a.published_at)}</td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button onClick={() => togglePublish(a)} className="btn-ghost text-xs py-1 px-2">
                          {a.is_published ? 'Unpublish' : 'Publish'}
                        </button>
                        <button onClick={() => setEditArticle(a)} className="btn-ghost p-1.5" title="Edit">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => deleteArticle(a)} disabled={deleting === a.id}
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
      <AnimatePresence>
        {editArticle !== undefined && (
          <ArticleModal article={editArticle} onClose={() => setEditArticle(undefined)} onSaved={refetch} />
        )}
      </AnimatePresence>
    </div>
  );
}
