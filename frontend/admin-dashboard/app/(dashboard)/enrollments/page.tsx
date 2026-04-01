'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import LoadingRows from '@/components/ui/LoadingRows';
import EmptyState from '@/components/ui/EmptyState';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import { RefreshCw } from 'lucide-react';

interface Enrollment {
  id:         number;
  full_name:  string;
  email:      string;
  phone:      string;
  message:    string;
  status:     'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  created_at: string;
}

const STATUSES = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'] as const;

const BADGE: Record<string, string> = {
  PENDING:   'badge badge-yellow',
  CONFIRMED: 'badge badge-teal',
  COMPLETED: 'badge badge-green',
  CANCELLED: 'badge badge-red',
};

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function EnrollmentsPage() {
  const { data, loading, error, refetch } = useFetch<Enrollment[]>('/api/v1/forms/admin/enrollments/');
  const [filter, setFilter]               = useState('');
  const [updating, setUpdating]           = useState<number | null>(null);

  async function updateStatus(id: number, status: string) {
    setUpdating(id);
    try {
      await api.patch(`/api/v1/forms/admin/enrollments/${id}/`, { status });
      refetch();
    } finally {
      setUpdating(null);
    }
  }

  const rows = (data || []).filter((e) =>
    !filter || e.full_name.toLowerCase().includes(filter.toLowerCase()) ||
    e.email.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Enrollments" subtitle="Course enrollment requests from students" />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="card p-0 overflow-hidden">
          {/* Toolbar */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search by name or email…"
              className="input-field max-w-xs"
            />
            <div className="flex-1" />
            <span className="text-admin-text/30 text-xs">{rows.length} record{rows.length !== 1 ? 's' : ''}</span>
            <button onClick={refetch} className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
          </div>

          {error && (
            <div className="p-4 text-admin-red text-sm text-center">{error}</div>
          )}

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Phone</th>
                  <th>Course / Batch</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <LoadingRows cols={7} />
                ) : rows.length === 0 ? (
                  <tr><td colSpan={7}><EmptyState message="No enrollment submissions yet." /></td></tr>
                ) : (
                  rows.map((e) => (
                    <tr key={e.id}>
                      <td className="text-admin-text/30 text-xs">{e.id}</td>
                      <td>
                        <p className="text-admin-text font-medium">{e.full_name}</p>
                        <p className="text-admin-text/40 text-xs">{e.email}</p>
                      </td>
                      <td className="text-admin-text/60">{e.phone}</td>
                      <td className="text-admin-text/60 text-xs max-w-[180px]">{e.message}</td>
                      <td><span className={BADGE[e.status] || 'badge badge-gray'}>{e.status}</span></td>
                      <td className="text-admin-text/40 text-xs">{fmt(e.created_at)}</td>
                      <td>
                        <select
                          value={e.status}
                          disabled={updating === e.id}
                          onChange={(ev) => updateStatus(e.id, ev.target.value)}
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
