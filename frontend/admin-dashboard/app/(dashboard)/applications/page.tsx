'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import LoadingRows from '@/components/ui/LoadingRows';
import EmptyState from '@/components/ui/EmptyState';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import { RefreshCw, Download } from 'lucide-react';

interface JobApplication {
  id:            number;
  full_name:     string;
  email:         string;
  phone:         string;
  job_listing:   { id: number; title: string } | null;
  resume_url:    string | null;
  cover_letter:  string;
  status:        'NEW' | 'REVIEWING' | 'SHORTLISTED' | 'REJECTED' | 'HIRED';
  created_at:    string;
}

const STATUSES = ['NEW', 'REVIEWING', 'SHORTLISTED', 'REJECTED', 'HIRED'] as const;

const BADGE: Record<string, string> = {
  NEW:         'badge badge-blue',
  REVIEWING:   'badge badge-yellow',
  SHORTLISTED: 'badge badge-teal',
  REJECTED:    'badge badge-red',
  HIRED:       'badge badge-green',
};

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function ApplicationsPage() {
  const { data, loading, error, refetch } = useFetch<JobApplication[]>('/api/v1/forms/admin/applications/');
  const [filter,   setFilter]   = useState('');
  const [updating, setUpdating] = useState<number | null>(null);

  async function updateStatus(id: number, status: string) {
    setUpdating(id);
    try {
      await api.patch(`/api/v1/forms/admin/applications/${id}/`, { status });
      refetch();
    } finally {
      setUpdating(null);
    }
  }

  async function downloadResume(id: number) {
    try {
      const data = await api.get<{ url: string }>(`/api/v1/forms/job-application/${id}/resume-url/`);
      window.open(data.url, '_blank');
    } catch {
      alert('Could not fetch resume link.');
    }
  }

  const rows = (data || []).filter((a) =>
    !filter ||
    a.full_name.toLowerCase().includes(filter.toLowerCase()) ||
    a.email.toLowerCase().includes(filter.toLowerCase()) ||
    (a.job_listing?.title || '').toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Job Applications" subtitle="Applications submitted for job listings" />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search name, email, job title…"
              className="input-field max-w-xs"
            />
            <div className="flex-1" />
            <span className="text-admin-text/30 text-xs">{rows.length} record{rows.length !== 1 ? 's' : ''}</span>
            <button onClick={refetch} className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
          </div>

          {error && <div className="p-4 text-admin-red text-sm text-center">{error}</div>}

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Applicant</th>
                  <th>Job Position</th>
                  <th>Resume</th>
                  <th>Status</th>
                  <th>Applied</th>
                  <th>Update</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <LoadingRows cols={7} />
                ) : rows.length === 0 ? (
                  <tr><td colSpan={7}><EmptyState message="No job applications yet." /></td></tr>
                ) : (
                  rows.map((a) => (
                    <tr key={a.id}>
                      <td className="text-admin-text/30 text-xs">{a.id}</td>
                      <td>
                        <p className="text-admin-text font-medium">{a.full_name}</p>
                        <p className="text-admin-text/40 text-xs">{a.email}</p>
                        <p className="text-admin-text/30 text-xs">{a.phone}</p>
                      </td>
                      <td className="text-admin-text/70">{a.job_listing?.title || <span className="text-admin-text/30">—</span>}</td>
                      <td>
                        {a.resume_url ? (
                          <button onClick={() => downloadResume(a.id)} className="btn-ghost text-xs gap-1.5 py-1.5 px-2.5">
                            <Download className="w-3 h-3" /> Resume
                          </button>
                        ) : (
                          <span className="text-admin-text/25 text-xs">No file</span>
                        )}
                      </td>
                      <td><span className={BADGE[a.status] || 'badge badge-gray'}>{a.status}</span></td>
                      <td className="text-admin-text/40 text-xs">{fmt(a.created_at)}</td>
                      <td>
                        <select
                          value={a.status}
                          disabled={updating === a.id}
                          onChange={(ev) => updateStatus(a.id, ev.target.value)}
                          className="select-field w-auto text-xs py-1.5 px-2"
                        >
                          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
