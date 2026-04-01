'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import LoadingRows from '@/components/ui/LoadingRows';
import EmptyState from '@/components/ui/EmptyState';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import { RefreshCw, Plus, Pencil, Trash2, Linkedin, X } from 'lucide-react';

interface Trainer {
  id:               number;
  name:             string;
  bio:              string;
  specialization:   string;
  experience_years: number;
  jlpt_level:       string;
  linkedin:         string;
  is_active:        boolean;
  order:            number;
  created_at:       string;
}

const JLPT_LEVELS = ['', 'N1', 'N2', 'N3', 'N4', 'N5'] as const;

const JLPT_BADGE: Record<string, string> = {
  N1: 'badge badge-red', N2: 'badge badge-yellow',
  N3: 'badge badge-blue', N4: 'badge badge-teal', N5: 'badge badge-green',
};

// ─── Edit / New Modal ────────────────────────────────────────

function TrainerModal({ trainer, onClose, onSaved }: {
  trainer: Trainer | null; onClose: () => void; onSaved: () => void;
}) {
  const [name,        setName]        = useState(trainer?.name             ?? '');
  const [specialization, setSpec]     = useState(trainer?.specialization   ?? '');
  const [bio,         setBio]         = useState(trainer?.bio              ?? '');
  const [expYears,    setExpYears]    = useState(String(trainer?.experience_years ?? 0));
  const [jlptLevel,   setJlptLevel]   = useState(trainer?.jlpt_level      ?? '');
  const [linkedin,    setLinkedin]    = useState(trainer?.linkedin         ?? '');
  const [saving,      setSaving]      = useState(false);
  const [error,       setError]       = useState('');

  async function save() {
    if (!name.trim()) { setError('Name is required.'); return; }
    setSaving(true); setError('');
    const payload = {
      name, specialization, bio,
      experience_years: parseInt(expYears) || 0,
      jlpt_level: jlptLevel || '',
      linkedin: linkedin || '',
    };
    try {
      if (trainer) {
        await api.patch(`/api/v1/academy/admin/trainers/${trainer.id}/`, payload);
      } else {
        await api.post('/api/v1/academy/admin/trainers/', payload);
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
          <h2 className="text-admin-text font-semibold">{trainer ? 'Edit Trainer' : 'Add Trainer'}</h2>
          <button onClick={onClose} className="btn-ghost p-1.5"><X className="w-4 h-4" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="field-label">Full Name <span className="text-admin-red">*</span></label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="input-field w-full" placeholder="e.g. Yamada Sensei" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="field-label">JLPT Level</label>
              <select value={jlptLevel} onChange={(e) => setJlptLevel(e.target.value)} className="select-field w-full">
                {JLPT_LEVELS.map((l) => <option key={l} value={l}>{l || 'Not specified'}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">Experience (years)</label>
              <input type="number" min={0} value={expYears} onChange={(e) => setExpYears(e.target.value)} className="input-field w-full" />
            </div>
            <div>
              <label className="field-label">LinkedIn URL</label>
              <input value={linkedin} onChange={(e) => setLinkedin(e.target.value)} className="input-field w-full" placeholder="https://linkedin.com/in/…" />
            </div>
          </div>
          <div>
            <label className="field-label">Specialization</label>
            <input value={specialization} onChange={(e) => setSpec(e.target.value)} className="input-field w-full" placeholder="e.g. JLPT N1-N3, Business Japanese" />
          </div>
          <div>
            <label className="field-label">Bio</label>
            <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={4} className="input-field w-full resize-none" placeholder="Background, certifications, teaching philosophy…" />
          </div>
          {error && <p className="text-xs text-admin-red bg-admin-red/5 px-3 py-2 rounded-lg">{error}</p>}
          <div className="flex gap-3 pt-1">
            <button onClick={onClose} className="btn-ghost flex-1">Cancel</button>
            <button onClick={save} disabled={saving} className="btn-primary flex-1">
              {saving ? 'Saving…' : trainer ? 'Save Changes' : 'Add Trainer'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────

export default function TrainersPage() {
  const { data, loading, error, refetch } = useFetch<Trainer[]>('/api/v1/academy/admin/trainers/');
  const [filter,     setFilter]     = useState('');
  const [deleting,   setDeleting]   = useState<number | null>(null);
  const [editTrainer,setEditTrainer]= useState<Trainer | null | undefined>(undefined);

  async function toggleActive(t: Trainer) {
    await api.patch(`/api/v1/academy/admin/trainers/${t.id}/`, { is_active: !t.is_active });
    refetch();
  }

  async function deleteTrainer(t: Trainer) {
    if (!confirm(`Remove ${t.name}?`)) return;
    setDeleting(t.id);
    try {
      await api.delete(`/api/v1/academy/admin/trainers/${t.id}/`);
      refetch();
    } finally {
      setDeleting(null);
    }
  }

  const rows = (data || []).filter((t) =>
    !filter || t.name.toLowerCase().includes(filter.toLowerCase()) || t.specialization.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Trainers" subtitle="Manage academy instructors and teachers" />
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search name, specialization…" className="input-field max-w-xs" />
            <div className="flex-1" />
            <span className="text-admin-text/30 text-xs">{rows.length} trainer{rows.length !== 1 ? 's' : ''}</span>
            <button onClick={refetch} className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
            <button onClick={() => setEditTrainer(null)} className="btn-primary gap-1.5"><Plus className="w-4 h-4" /> Add Trainer</button>
          </div>
          {error && <div className="p-4 text-admin-red text-sm text-center">{error}</div>}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th><th>Name</th><th>Specialization</th><th>JLPT</th><th>Experience</th><th>Active</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? <LoadingRows cols={7} /> : rows.length === 0 ? (
                  <tr><td colSpan={7}><EmptyState title="No trainers yet" message="Add your first academy trainer." /></td></tr>
                ) : rows.map((t) => (
                  <tr key={t.id}>
                    <td className="text-admin-text/30 text-xs">{t.id}</td>
                    <td>
                      <p className="text-admin-text font-medium">{t.name}</p>
                      {t.bio && <p className="text-admin-text/40 text-xs max-w-[200px] truncate">{t.bio}</p>}
                    </td>
                    <td className="text-admin-text/60 text-sm">{t.specialization}</td>
                    <td>
                      {t.jlpt_level
                        ? <span className={JLPT_BADGE[t.jlpt_level] || 'badge badge-gray'}>{t.jlpt_level}</span>
                        : <span className="text-admin-text/20 text-xs">—</span>}
                    </td>
                    <td className="text-admin-text/60 text-sm">{t.experience_years} yr{t.experience_years !== 1 ? 's' : ''}</td>
                    <td>
                      <button onClick={() => toggleActive(t)} className={`badge cursor-pointer ${t.is_active ? 'badge-green' : 'badge-gray'}`}>
                        {t.is_active ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        {t.linkedin && (
                          <a href={t.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost p-1.5 text-blue-400">
                            <Linkedin className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <button onClick={() => setEditTrainer(t)} className="btn-ghost p-1.5" title="Edit">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => deleteTrainer(t)} disabled={deleting === t.id}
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
        {editTrainer !== undefined && (
          <TrainerModal trainer={editTrainer} onClose={() => setEditTrainer(undefined)} onSaved={refetch} />
        )}
      </AnimatePresence>
    </div>
  );
}
