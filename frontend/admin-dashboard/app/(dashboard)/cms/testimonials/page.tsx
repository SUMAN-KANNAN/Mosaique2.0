'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import LoadingRows from '@/components/ui/LoadingRows';
import EmptyState from '@/components/ui/EmptyState';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import { RefreshCw, Plus, Trash2, Star, ChevronDown } from 'lucide-react';

interface Testimonial {
  id:          number;
  student_name:string;
  course:      string;
  batch_year:  number;
  rating:      number;
  body:        string;
  is_featured: boolean;
  is_approved: boolean;
  created_at:  string;
}

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5">
      {[1,2,3,4,5].map((i) => (
        <Star key={i} className={`w-3 h-3 ${i <= n ? 'text-admin-yellow fill-admin-yellow' : 'text-admin-text/20'}`} />
      ))}
    </span>
  );
}

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function TestimonialsPage() {
  const { data, loading, error, refetch } = useFetch<Testimonial[]>('/api/v1/cms/testimonials/');
  const [filter,   setFilter]   = useState('');
  const [expanded, setExpanded] = useState<number | null>(null);
  const [deleting, setDeleting] = useState<number | null>(null);

  async function toggleApproved(t: Testimonial) {
    await api.patch(`/api/v1/cms/testimonials/${t.id}/`, { is_approved: !t.is_approved });
    refetch();
  }

  async function toggleFeatured(t: Testimonial) {
    await api.patch(`/api/v1/cms/testimonials/${t.id}/`, { is_featured: !t.is_featured });
    refetch();
  }

  async function deleteItem(id: number) {
    if (!confirm('Delete this testimonial?')) return;
    setDeleting(id);
    try {
      await api.delete(`/api/v1/cms/testimonials/${id}/`);
      refetch();
    } finally {
      setDeleting(null);
    }
  }

  const rows = (data || []).filter((t) =>
    !filter ||
    t.student_name.toLowerCase().includes(filter.toLowerCase()) ||
    t.course.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Testimonials" subtitle="Student reviews and feedback" />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search student or course…"
              className="input-field max-w-xs"
            />
            <div className="flex-1" />
            <span className="text-admin-text/30 text-xs">{rows.length} review{rows.length !== 1 ? 's' : ''}</span>
            <button onClick={refetch} className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
            <button className="btn-primary gap-1.5"><Plus className="w-4 h-4" /> Add Review</button>
          </div>

          {error && <div className="p-4 text-admin-red text-sm text-center">{error}</div>}

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Rating</th>
                  <th>Approved</th>
                  <th>Featured</th>
                  <th>Date</th>
                  <th>Actions</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <LoadingRows cols={9} />
                ) : rows.length === 0 ? (
                  <tr><td colSpan={9}><EmptyState title="No testimonials" message="Reviews submitted by students will appear here." /></td></tr>
                ) : (
                  rows.flatMap((t) => [
                    <tr key={t.id} className="cursor-pointer" onClick={() => setExpanded(expanded === t.id ? null : t.id)}>
                      <td className="text-admin-text/30 text-xs">{t.id}</td>
                      <td className="text-admin-text font-medium">{t.student_name}</td>
                      <td className="text-admin-text/60 text-sm">{t.course}</td>
                      <td><Stars n={t.rating} /></td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <button onClick={() => toggleApproved(t)} className={`badge cursor-pointer ${t.is_approved ? 'badge-green' : 'badge-red'}`}>
                          {t.is_approved ? 'Approved' : 'Pending'}
                        </button>
                      </td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <button onClick={() => toggleFeatured(t)} className={`badge cursor-pointer ${t.is_featured ? 'badge-yellow' : 'badge-gray'}`}>
                          {t.is_featured ? '★ Yes' : 'No'}
                        </button>
                      </td>
                      <td className="text-admin-text/40 text-xs">{fmt(t.created_at)}</td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => deleteItem(t.id)}
                          disabled={deleting === t.id}
                          className="btn-ghost p-1.5 text-admin-red/60 hover:text-admin-red hover:bg-admin-red/5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                      <td>
                        <ChevronDown className={`w-4 h-4 text-admin-text/30 transition-transform ${expanded === t.id ? 'rotate-180' : ''}`} />
                      </td>
                    </tr>,
                    expanded === t.id && (
                      <tr key={`${t.id}-body`} className="bg-white/[0.02]">
                        <td colSpan={9} className="px-6 py-4">
                          <p className="text-xs text-admin-text/40 uppercase tracking-wider mb-2">Review</p>
                          <p className="text-admin-text/70 text-sm leading-relaxed italic">&ldquo;{t.body}&rdquo;</p>
                        </td>
                      </tr>
                    ),
                  ])
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
