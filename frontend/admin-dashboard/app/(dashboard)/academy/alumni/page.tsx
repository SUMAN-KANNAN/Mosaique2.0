'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import LoadingRows from '@/components/ui/LoadingRows';
import EmptyState from '@/components/ui/EmptyState';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import { RefreshCw, Plus, Pencil, Trash2, ChevronDown, X } from 'lucide-react';

interface Alumni {
  id:              number;
  name:            string;
  batch_year:      number;
  current_company: string;
  current_city:    string;
  testimonial:     string;
  dispatch_year:   number | null;
  jlpt_level:      string;
  industry:        string;
  is_featured:     boolean;
  order:           number;
  created_at:      string;
}

const JLPT_LEVELS = ['', 'N1', 'N2', 'N3', 'N4', 'N5'] as const;
const JLPT_BADGE: Record<string, string> = {
  N1: 'badge badge-red', N2: 'badge badge-yellow',
  N3: 'badge badge-blue', N4: 'badge badge-teal', N5: 'badge badge-green',
};

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ─── Edit / New Modal ────────────────────────────────────────

function AlumniModal({ alumni, onClose, onSaved }: {
  alumni: Alumni | null; onClose: () => void; onSaved: () => void;
}) {
  const [name,        setName]        = useState(alumni?.name            ?? '');
  const [batchYear,   setBatchYear]   = useState(String(alumni?.batch_year     ?? new Date().getFullYear()));
  const [dispatchYear,setDispatchYear]= useState(String(alumni?.dispatch_year  ?? ''));
  const [company,     setCompany]     = useState(alumni?.current_company  ?? '');
  const [city,        setCity]        = useState(alumni?.current_city     ?? '');
  const [jlptLevel,   setJlptLevel]   = useState(alumni?.jlpt_level      ?? '');
  const [industry,    setIndustry]    = useState(alumni?.industry         ?? '');
  const [testimonial, setTestimonial] = useState(alumni?.testimonial     ?? '');
  const [saving,      setSaving]      = useState(false);
  const [error,       setError]       = useState('');

  async function save() {
    if (!name.trim()) { setError('Name is required.'); return; }
    if (!batchYear)   { setError('Batch year is required.'); return; }
    setSaving(true); setError('');
    const payload = {
      name,
      batch_year:      parseInt(batchYear),
      dispatch_year:   dispatchYear ? parseInt(dispatchYear) : null,
      current_company: company,
      current_city:    city,
      jlpt_level:      jlptLevel,
      industry,
      testimonial,
    };
    try {
      if (alumni) {
        await api.patch(`/api/v1/academy/admin/alumni/${alumni.id}/`, payload);
      } else {
        await api.post('/api/v1/academy/admin/alumni/', payload);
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
          <h2 className="text-admin-text font-semibold">{alumni ? 'Edit Alumni' : 'Add Alumni'}</h2>
          <button onClick={onClose} className="btn-ghost p-1.5"><X className="w-4 h-4" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="field-label">Full Name <span className="text-admin-red">*</span></label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="input-field w-full" placeholder="Alumni full name" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="field-label">Batch Year <span className="text-admin-red">*</span></label>
              <input type="number" value={batchYear} onChange={(e) => setBatchYear(e.target.value)} className="input-field w-full" placeholder="e.g. 2022" />
            </div>
            <div>
              <label className="field-label">Dispatch Year (Japan)</label>
              <input type="number" value={dispatchYear} onChange={(e) => setDispatchYear(e.target.value)} className="input-field w-full" placeholder="e.g. 2023" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="field-label">Current Company</label>
              <input value={company} onChange={(e) => setCompany(e.target.value)} className="input-field w-full" placeholder="Company name in Japan" />
            </div>
            <div>
              <label className="field-label">Current City</label>
              <input value={city} onChange={(e) => setCity(e.target.value)} className="input-field w-full" placeholder="e.g. Tokyo, Osaka" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="field-label">JLPT Level</label>
              <select value={jlptLevel} onChange={(e) => setJlptLevel(e.target.value)} className="select-field w-full">
                {JLPT_LEVELS.map((l) => <option key={l} value={l}>{l || 'Not specified'}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">Industry</label>
              <input value={industry} onChange={(e) => setIndustry(e.target.value)} className="input-field w-full" placeholder="e.g. Manufacturing, IT" />
            </div>
          </div>
          <div>
            <label className="field-label">Testimonial</label>
            <textarea value={testimonial} onChange={(e) => setTestimonial(e.target.value)} rows={4} className="input-field w-full resize-none" placeholder="Their experience and success story…" />
          </div>
          {error && <p className="text-xs text-admin-red bg-admin-red/5 px-3 py-2 rounded-lg">{error}</p>}
          <div className="flex gap-3 pt-1">
            <button onClick={onClose} className="btn-ghost flex-1">Cancel</button>
            <button onClick={save} disabled={saving} className="btn-primary flex-1">
              {saving ? 'Saving…' : alumni ? 'Save Changes' : 'Add Alumni'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────

export default function AlumniPage() {
  const { data, loading, error, refetch } = useFetch<Alumni[]>('/api/v1/academy/admin/alumni/');
  const [filter,    setFilter]    = useState('');
  const [expanded,  setExpanded]  = useState<number | null>(null);
  const [deleting,  setDeleting]  = useState<number | null>(null);
  const [editAlumni,setEditAlumni]= useState<Alumni | null | undefined>(undefined);

  async function toggleFeatured(a: Alumni) {
    await api.patch(`/api/v1/academy/admin/alumni/${a.id}/`, { is_featured: !a.is_featured });
    refetch();
  }

  async function deleteAlumni(a: Alumni) {
    if (!confirm(`Remove ${a.name}?`)) return;
    setDeleting(a.id);
    try {
      await api.delete(`/api/v1/academy/admin/alumni/${a.id}/`);
      refetch();
    } finally {
      setDeleting(null);
    }
  }

  const rows = (data || []).filter((a) =>
    !filter ||
    a.name.toLowerCase().includes(filter.toLowerCase()) ||
    a.current_company.toLowerCase().includes(filter.toLowerCase()) ||
    a.industry.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Alumni" subtitle="Manage alumni profiles and success stories" />
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search name, company, industry…" className="input-field max-w-xs" />
            <div className="flex-1" />
            <span className="text-admin-text/30 text-xs">{rows.length} alumni</span>
            <button onClick={refetch} className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
            <button onClick={() => setEditAlumni(null)} className="btn-primary gap-1.5"><Plus className="w-4 h-4" /> Add Alumni</button>
          </div>
          {error && <div className="p-4 text-admin-red text-sm text-center">{error}</div>}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th><th>Name</th><th>Batch</th><th>Company (Japan)</th><th>City</th><th>JLPT</th><th>Featured</th><th>Actions</th><th></th>
                </tr>
              </thead>
              <tbody>
                {loading ? <LoadingRows cols={9} /> : rows.length === 0 ? (
                  <tr><td colSpan={9}><EmptyState title="No alumni yet" message="Add alumni success stories to inspire new students." /></td></tr>
                ) : rows.flatMap((a) => [
                  <tr key={a.id} className="cursor-pointer" onClick={() => setExpanded(expanded === a.id ? null : a.id)}>
                    <td className="text-admin-text/30 text-xs">{a.id}</td>
                    <td>
                      <p className="text-admin-text font-medium">{a.name}</p>
                      <p className="text-admin-text/40 text-xs">{a.industry || '—'}</p>
                    </td>
                    <td className="text-admin-text/50 text-sm">{a.batch_year}</td>
                    <td className="text-admin-text/70">{a.current_company || '—'}</td>
                    <td className="text-admin-text/40 text-xs">{a.current_city || '—'}</td>
                    <td>
                      {a.jlpt_level
                        ? <span className={JLPT_BADGE[a.jlpt_level] || 'badge badge-gray'}>{a.jlpt_level}</span>
                        : <span className="text-admin-text/20 text-xs">—</span>}
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <button onClick={() => toggleFeatured(a)} className={`badge cursor-pointer ${a.is_featured ? 'badge-yellow' : 'badge-gray'}`}>
                        {a.is_featured ? '★ Yes' : 'No'}
                      </button>
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center gap-1">
                        <button onClick={() => setEditAlumni(a)} className="btn-ghost p-1.5" title="Edit">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => deleteAlumni(a)} disabled={deleting === a.id}
                          className="btn-ghost p-1.5 text-admin-red/60 hover:text-admin-red hover:bg-admin-red/5">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                    <td>
                      <ChevronDown className={`w-4 h-4 text-admin-text/30 transition-transform ${expanded === a.id ? 'rotate-180' : ''}`} />
                    </td>
                  </tr>,
                  expanded === a.id && (
                    <tr key={`${a.id}-t`} className="bg-white/[0.02]">
                      <td colSpan={9} className="px-6 py-4">
                        <p className="text-xs text-admin-text/40 uppercase tracking-wider mb-2">Testimonial</p>
                        <p className="text-admin-text/70 text-sm leading-relaxed italic">&ldquo;{a.testimonial || '—'}&rdquo;</p>
                        {a.dispatch_year && (
                          <p className="text-xs text-admin-text/30 mt-2">Dispatched to Japan: {a.dispatch_year}</p>
                        )}
                      </td>
                    </tr>
                  ),
                ])}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <AnimatePresence>
        {editAlumni !== undefined && (
          <AlumniModal alumni={editAlumni} onClose={() => setEditAlumni(undefined)} onSaved={refetch} />
        )}
      </AnimatePresence>
    </div>
  );
}
