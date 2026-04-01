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

interface Course {
  id:          number;
  title:       string;
  slug:        string;
  description: string;
  duration:    string;
  level:       string;
  price:       string | null;
  features:    string[];
  is_active:   boolean;
  created_at:  string;
}

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1', 'TECHNICAL', 'BUSINESS'] as const;

const LEVEL_BADGE: Record<string, string> = {
  N5: 'badge badge-green', N4: 'badge badge-teal', N3: 'badge badge-blue',
  N2: 'badge badge-yellow', N1: 'badge badge-red',
  TECHNICAL: 'badge badge-purple', BUSINESS: 'badge badge-orange',
};

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ─── Edit / New Modal ────────────────────────────────────────

function CourseModal({ course, onClose, onSaved }: {
  course: Course | null; onClose: () => void; onSaved: () => void;
}) {
  const [title,       setTitle]       = useState(course?.title       ?? '');
  const [description, setDescription] = useState(course?.description ?? '');
  const [duration,    setDuration]    = useState(course?.duration    ?? '');
  const [level,       setLevel]       = useState(course?.level       ?? 'N5');
  const [price,       setPrice]       = useState(course?.price       ?? '');
  const [features,    setFeatures]    = useState((course?.features ?? []).join('\n'));
  const [saving,      setSaving]      = useState(false);
  const [error,       setError]       = useState('');

  async function save() {
    if (!title.trim()) { setError('Title is required.'); return; }
    if (!duration.trim()) { setError('Duration is required.'); return; }
    setSaving(true); setError('');
    const payload = {
      title, description, duration, level,
      price:    price ? parseFloat(price) : null,
      features: features.split('\n').map((f) => f.trim()).filter(Boolean),
    };
    try {
      if (course) {
        await api.patch(`/api/v1/cms/admin/courses/${course.slug}/`, payload);
      } else {
        await api.post('/api/v1/cms/admin/courses/', payload);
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
        className="card w-full max-w-xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-admin-text font-semibold">{course ? 'Edit Course' : 'New Course'}</h2>
          <button onClick={onClose} className="btn-ghost p-1.5"><X className="w-4 h-4" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="field-label">Title <span className="text-admin-red">*</span></label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="input-field w-full" placeholder="e.g. JLPT N3 Complete Course" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="field-label">Level</label>
              <select value={level} onChange={(e) => setLevel(e.target.value)} className="select-field w-full">
                {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">Duration <span className="text-admin-red">*</span></label>
              <input value={duration} onChange={(e) => setDuration(e.target.value)} className="input-field w-full" placeholder="e.g. 3 months" />
            </div>
            <div>
              <label className="field-label">Price (₹)</label>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="input-field w-full" placeholder="Leave blank if free" />
            </div>
          </div>
          <div>
            <label className="field-label">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className="input-field w-full resize-none" placeholder="What students will learn…" />
          </div>
          <div>
            <label className="field-label">Features (one per line)</label>
            <textarea value={features} onChange={(e) => setFeatures(e.target.value)} rows={4} className="input-field w-full resize-none" placeholder={"Live classes\nPractice tests\nCertificate"} />
          </div>
          {error && <p className="text-xs text-admin-red bg-admin-red/5 px-3 py-2 rounded-lg">{error}</p>}
          <div className="flex gap-3 pt-1">
            <button onClick={onClose} className="btn-ghost flex-1">Cancel</button>
            <button onClick={save} disabled={saving} className="btn-primary flex-1">
              {saving ? 'Saving…' : course ? 'Save Changes' : 'Create Course'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────

export default function CoursesPage() {
  const { data, loading, error, refetch } = useFetch<Course[]>('/api/v1/cms/admin/courses/');
  const [filter,    setFilter]    = useState('');
  const [deleting,  setDeleting]  = useState<number | null>(null);
  const [editCourse,setEditCourse]= useState<Course | null | undefined>(undefined);

  async function toggleActive(course: Course) {
    await api.patch(`/api/v1/cms/admin/courses/${course.slug}/`, { is_active: !course.is_active });
    refetch();
  }

  async function deleteCourse(course: Course) {
    if (!confirm('Delete this course?')) return;
    setDeleting(course.id);
    try {
      await api.delete(`/api/v1/cms/admin/courses/${course.slug}/`);
      refetch();
    } finally {
      setDeleting(null);
    }
  }

  const rows = (data || []).filter((c) =>
    !filter || c.title.toLowerCase().includes(filter.toLowerCase()) || c.slug.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Courses" subtitle="Manage courses on the academy site" />
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search title or slug…" className="input-field max-w-xs" />
            <div className="flex-1" />
            <span className="text-admin-text/30 text-xs">{rows.length} course{rows.length !== 1 ? 's' : ''}</span>
            <AIAssistPanel defaultType="general" />
            <button onClick={refetch} className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
            <button onClick={() => setEditCourse(null)} className="btn-primary gap-1.5"><Plus className="w-4 h-4" /> New Course</button>
          </div>
          {error && <div className="p-4 text-admin-red text-sm text-center">{error}</div>}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th><th>Title</th><th>Level</th><th>Duration</th><th>Price</th><th>Active</th><th>Created</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? <LoadingRows cols={8} /> : rows.length === 0 ? (
                  <tr><td colSpan={8}><EmptyState message="No courses yet." /></td></tr>
                ) : rows.map((c) => (
                  <tr key={c.id}>
                    <td className="text-admin-text/30 text-xs">{c.id}</td>
                    <td>
                      <p className="text-admin-text font-medium">{c.title}</p>
                      <p className="text-admin-text/30 text-xs font-mono">{c.slug}</p>
                    </td>
                    <td><span className={LEVEL_BADGE[c.level] || 'badge badge-gray'}>{c.level}</span></td>
                    <td className="text-admin-text/60 text-sm">{c.duration}</td>
                    <td className="text-admin-text/60 text-sm">{c.price ? `₹${c.price}` : 'Free'}</td>
                    <td>
                      <button onClick={() => toggleActive(c)} className={`badge cursor-pointer ${c.is_active ? 'badge-green' : 'badge-gray'}`}>
                        {c.is_active ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="text-admin-text/40 text-xs">{fmt(c.created_at)}</td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button onClick={() => setEditCourse(c)} className="btn-ghost p-1.5" title="Edit">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => deleteCourse(c)} disabled={deleting === c.id}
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
        {editCourse !== undefined && (
          <CourseModal course={editCourse} onClose={() => setEditCourse(undefined)} onSaved={refetch} />
        )}
      </AnimatePresence>
    </div>
  );
}
