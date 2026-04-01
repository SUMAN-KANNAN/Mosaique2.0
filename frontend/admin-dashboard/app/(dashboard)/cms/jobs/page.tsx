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

interface JobListing {
  id:          number;
  title:       string;
  slug:        string;
  description: string;
  requirements:string;
  location:    string;
  job_type:    'FULL_TIME' | 'PART_TIME' | 'INTERNSHIP' | 'CONTRACT';
  is_active:   boolean;
  deadline:    string | null;
  created_at:  string;
}

const JOB_TYPE_BADGE: Record<string, string> = {
  FULL_TIME:  'badge badge-green',
  PART_TIME:  'badge badge-blue',
  INTERNSHIP: 'badge badge-yellow',
  CONTRACT:   'badge badge-purple',
};

const JOB_TYPES = ['FULL_TIME', 'PART_TIME', 'INTERNSHIP', 'CONTRACT'] as const;

function fmt(iso: string | null) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ─── Edit / New Modal ────────────────────────────────────────

function JobModal({ job, onClose, onSaved }: {
  job: JobListing | null; onClose: () => void; onSaved: () => void;
}) {
  const [title,        setTitle]        = useState(job?.title        ?? '');
  const [location,     setLocation]     = useState(job?.location     ?? 'Bengaluru');
  const [jobType,      setJobType]      = useState<string>(job?.job_type ?? 'FULL_TIME');
  const [description,  setDescription]  = useState(job?.description  ?? '');
  const [requirements, setRequirements] = useState(job?.requirements ?? '');
  const [deadline,     setDeadline]     = useState(job?.deadline?.slice(0, 10) ?? '');
  const [saving,       setSaving]       = useState(false);
  const [error,        setError]        = useState('');

  async function save() {
    if (!title.trim()) { setError('Title is required.'); return; }
    setSaving(true); setError('');
    const payload = { title, location, job_type: jobType, description, requirements, deadline: deadline || null };
    try {
      if (job) {
        await api.patch(`/api/v1/cms/admin/jobs/${job.slug}/`, payload);
      } else {
        await api.post('/api/v1/cms/admin/jobs/', payload);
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
          <h2 className="text-admin-text font-semibold">{job ? 'Edit Job Listing' : 'New Job Listing'}</h2>
          <button onClick={onClose} className="btn-ghost p-1.5"><X className="w-4 h-4" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="field-label">Job Title <span className="text-admin-red">*</span></label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="input-field w-full" placeholder="e.g. Japanese Language Instructor" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="field-label">Location</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} className="input-field w-full" />
            </div>
            <div>
              <label className="field-label">Job Type</label>
              <select value={jobType} onChange={(e) => setJobType(e.target.value)} className="select-field w-full">
                {JOB_TYPES.map((t) => <option key={t} value={t}>{t.replace('_', ' ')}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">Deadline</label>
              <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="input-field w-full" />
            </div>
          </div>
          <div>
            <label className="field-label">Job Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={5} className="input-field w-full resize-none" placeholder="Role overview, responsibilities…" />
          </div>
          <div>
            <label className="field-label">Requirements</label>
            <textarea value={requirements} onChange={(e) => setRequirements(e.target.value)} rows={4} className="input-field w-full resize-none" placeholder="Skills, qualifications, experience required…" />
          </div>
          {error && <p className="text-xs text-admin-red bg-admin-red/5 px-3 py-2 rounded-lg">{error}</p>}
          <div className="flex gap-3 pt-1">
            <button onClick={onClose} className="btn-ghost flex-1">Cancel</button>
            <button onClick={save} disabled={saving} className="btn-primary flex-1">
              {saving ? 'Saving…' : job ? 'Save Changes' : 'Create Listing'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────

export default function JobsPage() {
  const { data, loading, error, refetch } = useFetch<JobListing[]>('/api/v1/cms/admin/jobs/');
  const [filter,  setFilter]  = useState('');
  const [deleting,setDeleting]= useState<number | null>(null);
  const [editJob, setEditJob] = useState<JobListing | null | undefined>(undefined);

  async function toggleActive(job: JobListing) {
    await api.patch(`/api/v1/cms/admin/jobs/${job.slug}/`, { is_active: !job.is_active });
    refetch();
  }

  async function deleteJob(job: JobListing) {
    if (!confirm('Delete this job listing?')) return;
    setDeleting(job.id);
    try {
      await api.delete(`/api/v1/cms/admin/jobs/${job.slug}/`);
      refetch();
    } finally {
      setDeleting(null);
    }
  }

  const rows = (data || []).filter((j) =>
    !filter || j.title.toLowerCase().includes(filter.toLowerCase()) || j.location.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Job Listings" subtitle="Manage job opportunities posted on the main site" />
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search title, location…" className="input-field max-w-xs" />
            <div className="flex-1" />
            <span className="text-admin-text/30 text-xs">{rows.length} listing{rows.length !== 1 ? 's' : ''}</span>
            <AIAssistPanel defaultType="job_description" />
            <button onClick={refetch} className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
            <button onClick={() => setEditJob(null)} className="btn-primary gap-1.5"><Plus className="w-4 h-4" /> New Job</button>
          </div>
          {error && <div className="p-4 text-admin-red text-sm text-center">{error}</div>}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th><th>Title</th><th>Location</th><th>Type</th><th>Deadline</th><th>Active</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? <LoadingRows cols={7} /> : rows.length === 0 ? (
                  <tr><td colSpan={7}><EmptyState message="No job listings yet." /></td></tr>
                ) : rows.map((j) => (
                  <tr key={j.id}>
                    <td className="text-admin-text/30 text-xs">{j.id}</td>
                    <td>
                      <p className="text-admin-text font-medium">{j.title}</p>
                      <p className="text-admin-text/30 text-xs font-mono">{j.slug}</p>
                    </td>
                    <td className="text-admin-text/60 text-sm">{j.location}</td>
                    <td><span className={JOB_TYPE_BADGE[j.job_type] || 'badge badge-gray'}>{j.job_type.replace('_', ' ')}</span></td>
                    <td className="text-admin-text/40 text-xs">{fmt(j.deadline)}</td>
                    <td>
                      <button onClick={() => toggleActive(j)} className={`badge cursor-pointer ${j.is_active ? 'badge-green' : 'badge-gray'}`}>
                        {j.is_active ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button onClick={() => setEditJob(j)} className="btn-ghost p-1.5" title="Edit">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => deleteJob(j)} disabled={deleting === j.id}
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
        {editJob !== undefined && (
          <JobModal job={editJob} onClose={() => setEditJob(undefined)} onSaved={refetch} />
        )}
      </AnimatePresence>
    </div>
  );
}
