'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import LoadingRows from '@/components/ui/LoadingRows';
import EmptyState from '@/components/ui/EmptyState';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import { RefreshCw, ChevronDown } from 'lucide-react';

interface Enquiry {
  id:         number;
  name:       string;
  email:      string;
  phone:      string;
  subject:    'COURSE' | 'JOB' | 'SSW_VISA' | 'GENERAL';
  message:    string;
  status:     'NEW' | 'REPLIED' | 'CLOSED';
  created_at: string;
  utm_source?: string;
}

const STATUSES   = ['NEW', 'REPLIED', 'CLOSED'] as const;
const SUBJECT_LABEL: Record<string, string> = {
  COURSE: 'Course', JOB: 'Job', SSW_VISA: 'SSW Visa', GENERAL: 'General',
};

const BADGE: Record<string, string> = {
  NEW:     'badge badge-blue',
  REPLIED: 'badge badge-green',
  CLOSED:  'badge badge-gray',
};

const SUBJECT_BADGE: Record<string, string> = {
  COURSE:   'badge badge-teal',
  JOB:      'badge badge-purple',
  SSW_VISA: 'badge badge-yellow',
  GENERAL:  'badge badge-gray',
};

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function EnquiriesPage() {
  const { data, loading, error, refetch } = useFetch<Enquiry[]>('/api/v1/forms/admin/enquiries/');
  const [filter,   setFilter]   = useState('');
  const [expanded, setExpanded] = useState<number | null>(null);
  const [updating, setUpdating] = useState<number | null>(null);

  async function updateStatus(id: number, status: string) {
    setUpdating(id);
    try {
      await api.patch(`/api/v1/forms/admin/enquiries/${id}/`, { status });
      refetch();
    } finally {
      setUpdating(null);
    }
  }

  const rows = (data || []).filter((q) =>
    !filter ||
    q.name.toLowerCase().includes(filter.toLowerCase()) ||
    q.email.toLowerCase().includes(filter.toLowerCase()) ||
    q.message.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Enquiries" subtitle="General enquiries submitted via the contact form" />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search name, email, message…"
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
                  <th>Contact</th>
                  <th>Subject</th>
                  <th>Status</th>
                  <th>Source</th>
                  <th>Date</th>
                  <th>Action</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <LoadingRows cols={8} />
                ) : rows.length === 0 ? (
                  <tr><td colSpan={8}><EmptyState message="No enquiries submitted yet." /></td></tr>
                ) : (
                  rows.flatMap((q) => [
                    <tr key={q.id} className="cursor-pointer" onClick={() => setExpanded(expanded === q.id ? null : q.id)}>
                      <td className="text-admin-text/30 text-xs">{q.id}</td>
                      <td>
                        <p className="text-admin-text font-medium">{q.name}</p>
                        <p className="text-admin-text/40 text-xs">{q.email}</p>
                        <p className="text-admin-text/30 text-xs">{q.phone}</p>
                      </td>
                      <td><span className={SUBJECT_BADGE[q.subject] || 'badge badge-gray'}>{SUBJECT_LABEL[q.subject] || q.subject}</span></td>
                      <td><span className={BADGE[q.status] || 'badge badge-gray'}>{q.status}</span></td>
                      <td className="text-admin-text/40 text-xs">{q.utm_source || '—'}</td>
                      <td className="text-admin-text/40 text-xs">{fmt(q.created_at)}</td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <select
                          value={q.status}
                          disabled={updating === q.id}
                          onChange={(ev) => updateStatus(q.id, ev.target.value)}
                          className="select-field w-auto text-xs py-1.5 px-2"
                        >
                          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td>
                        <ChevronDown className={`w-4 h-4 text-admin-text/30 transition-transform ${expanded === q.id ? 'rotate-180' : ''}`} />
                      </td>
                    </tr>,
                    expanded === q.id && (
                      <tr key={`${q.id}-msg`} className="bg-white/[0.02]">
                        <td colSpan={8} className="px-6 py-4">
                          <p className="text-xs text-admin-text/40 uppercase tracking-wider mb-2">Message</p>
                          <p className="text-admin-text/70 text-sm leading-relaxed">{q.message}</p>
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
