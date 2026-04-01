'use client';

import { useState, useEffect, useCallback } from 'react';
import Header from '@/components/layout/Header';
import LoadingRows from '@/components/ui/LoadingRows';
import EmptyState from '@/components/ui/EmptyState';
import { api } from '@/lib/api';
import { RefreshCw, Filter } from 'lucide-react';

interface ActivityLog {
  id:            number;
  action:        'CREATE' | 'UPDATE' | 'DELETE';
  model_name:    string;
  object_id:     string;
  object_repr:   string;
  ip_address:    string | null;
  created_at:    string;
  user_email:    string | null;
  user_name:     string;
  user_initials: string;
  user_role:     string | null;
}

interface PagedResponse {
  count:   number;
  next:    string | null;
  results: ActivityLog[];
}

const ACTION_BADGE: Record<string, string> = {
  CREATE: 'badge badge-green',
  UPDATE: 'badge badge-blue',
  DELETE: 'badge badge-red',
};

const ACTION_LABEL: Record<string, string> = {
  CREATE: 'Created',
  UPDATE: 'Updated',
  DELETE: 'Deleted',
};

const MODEL_COLORS: Record<string, string> = {
  BlogPost:          '#4A9FD4',
  JobListing:        '#5AB86A',
  Course:            '#7C5CBF',
  GalleryAlbum:      '#F0A428',
  GalleryImage:      '#F0A428',
  Trainer:           '#D85C50',
  Alumni:            '#3A8FC4',
  Enquiry:           '#5AB86A',
  Enrollment:        '#7C5CBF',
  JobApplication:    '#D85C50',
  PartnerSubmission: '#94A8BE',
};

function fmt(iso: string) {
  return new Date(iso).toLocaleString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function Avatar({ initials, role }: { initials: string; role: string | null }) {
  const bg =
    role === 'ADMIN'  ? '#4A9FD4' :
    role === 'EDITOR' ? '#5AB86A' :
    role === 'HR'     ? '#F0A428' : '#94A8BE';
  return (
    <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0"
         style={{ background: bg, color: '#fff' }}>
      {initials}
    </div>
  );
}

export default function HistoryPage() {
  const [action,   setAction]   = useState('');
  const [model,    setModel]    = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo,   setDateTo]   = useState('');
  const [page,     setPage]     = useState(1);

  const [data,    setData]    = useState<PagedResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  const load = useCallback(async (
    act: string, mdl: string, df: string, dt: string, pg: number,
  ) => {
    setLoading(true); setError('');
    try {
      const params = new URLSearchParams();
      if (act)  params.set('action', act);
      if (mdl)  params.set('model', mdl);
      if (df)   params.set('date_from', df);
      if (dt)   params.set('date_to', dt);
      if (pg > 1) params.set('page', String(pg));
      const qs  = params.toString();
      const url = `/api/v1/analytics/admin/activity/${qs ? '?' + qs : ''}`;
      const res = await api.get<PagedResponse>(url);
      setData(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(action, model, dateFrom, dateTo, page); }, []);  // eslint-disable-line

  function applyFilter() { setPage(1); load(action, model, dateFrom, dateTo, 1); }
  function clearFilter()  {
    setAction(''); setModel(''); setDateFrom(''); setDateTo(''); setPage(1);
    load('', '', '', '', 1);
  }
  function goPage(p: number) { setPage(p); load(action, model, dateFrom, dateTo, p); }

  const logs  = data?.results ?? [];
  const total = data?.count   ?? 0;
  const pages = Math.ceil(total / 20);

  return (
    <div className="flex flex-col flex-1">
      <Header title="Activity History" subtitle="Every create, update, and delete action by admin users" />
      <main className="flex-1 p-6 overflow-y-auto">

        {/* Filters */}
        <div className="card mb-5">
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label className="field-label">Action</label>
              <select value={action} onChange={(e) => setAction(e.target.value)} className="select-field w-36">
                <option value="">All actions</option>
                <option value="CREATE">Created</option>
                <option value="UPDATE">Updated</option>
                <option value="DELETE">Deleted</option>
              </select>
            </div>
            <div>
              <label className="field-label">Model / Resource</label>
              <input value={model} onChange={(e) => setModel(e.target.value)}
                className="input-field w-44" placeholder="e.g. BlogPost" />
            </div>
            <div>
              <label className="field-label">From</label>
              <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="field-label">To</label>
              <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="input-field" />
            </div>
            <button onClick={applyFilter} className="btn-primary gap-1.5">
              <Filter className="w-3.5 h-3.5" /> Filter
            </button>
            <button onClick={clearFilter} className="btn-ghost">Clear</button>
            <div className="flex-1" />
            <span className="text-xs" style={{ color: '#94A8BE' }}>{total} records</span>
            <button onClick={() => load(action, model, dateFrom, dateTo, page)} className="btn-ghost p-2">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="card p-0 overflow-hidden">
          {error && <div className="p-4 text-center text-sm" style={{ color: '#D85C50' }}>{error}</div>}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>When</th>
                  <th>Who</th>
                  <th>Action</th>
                  <th>Resource</th>
                  <th>Record</th>
                  <th>IP</th>
                </tr>
              </thead>
              <tbody>
                {loading ? <LoadingRows cols={6} /> : logs.length === 0 ? (
                  <tr>
                    <td colSpan={6}>
                      <EmptyState title="No activity yet" message="Actions by admin users will appear here." />
                    </td>
                  </tr>
                ) : logs.map((log) => (
                  <tr key={log.id}>
                    <td className="text-xs whitespace-nowrap" style={{ color: '#5A6E82' }}>
                      {fmt(log.created_at)}
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Avatar initials={log.user_initials} role={log.user_role} />
                        <div>
                          <p className="text-sm font-medium" style={{ color: '#1A2D42' }}>{log.user_name}</p>
                          {log.user_email && (
                            <p className="text-[10px]" style={{ color: '#94A8BE' }}>{log.user_email}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={ACTION_BADGE[log.action] || 'badge badge-gray'}>
                        {ACTION_LABEL[log.action] || log.action}
                      </span>
                    </td>
                    <td>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold"
                            style={{
                              background: (MODEL_COLORS[log.model_name] || '#94A8BE') + '18',
                              color: MODEL_COLORS[log.model_name] || '#5A6E82',
                            }}>
                        {log.model_name}
                      </span>
                    </td>
                    <td>
                      <p className="text-sm" style={{ color: '#1A2D42', maxWidth: '280px' }}>
                        {log.object_repr || `#${log.object_id}`}
                      </p>
                      {log.object_id && (
                        <p className="text-[10px]" style={{ color: '#94A8BE' }}>ID: {log.object_id}</p>
                      )}
                    </td>
                    <td className="text-xs font-mono" style={{ color: '#94A8BE' }}>
                      {log.ip_address || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pages > 1 && (
            <div className="flex items-center justify-between px-5 py-3" style={{ borderTop: '1px solid #DDE8F5' }}>
              <button
                onClick={() => goPage(page - 1)}
                disabled={page === 1}
                className="btn-ghost text-xs disabled:opacity-40"
              >
                ← Previous
              </button>
              <span className="text-xs" style={{ color: '#5A6E82' }}>
                Page {page} of {pages}
              </span>
              <button
                onClick={() => goPage(page + 1)}
                disabled={page === pages}
                className="btn-ghost text-xs disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
