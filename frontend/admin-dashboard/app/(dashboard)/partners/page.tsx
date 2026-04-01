'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import LoadingRows from '@/components/ui/LoadingRows';
import EmptyState from '@/components/ui/EmptyState';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import { RefreshCw, ChevronDown } from 'lucide-react';

interface PartnerSubmission {
  id:              number;
  company_name:    string;
  contact_name:    string;
  email:           string;
  phone:           string;
  partnership_type:'INVESTOR' | 'AGENCY' | 'UNIVERSITY' | 'CORPORATE' | 'OTHER';
  message:         string;
  status:          'NEW' | 'REVIEWING' | 'APPROVED' | 'REJECTED';
  created_at:      string;
}

const STATUSES = ['NEW', 'REVIEWING', 'APPROVED', 'REJECTED'] as const;

const TYPE_BADGE: Record<string, string> = {
  INVESTOR:  'badge badge-yellow',
  AGENCY:    'badge badge-blue',
  UNIVERSITY:'badge badge-purple',
  CORPORATE: 'badge badge-teal',
  OTHER:     'badge badge-gray',
};

const STATUS_BADGE: Record<string, string> = {
  NEW:       'badge badge-blue',
  REVIEWING: 'badge badge-yellow',
  APPROVED:  'badge badge-green',
  REJECTED:  'badge badge-red',
};

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function PartnersPage() {
  const { data, loading, error, refetch } = useFetch<PartnerSubmission[]>('/api/v1/forms/admin/partners/');
  const [filter,   setFilter]   = useState('');
  const [expanded, setExpanded] = useState<number | null>(null);
  const [updating, setUpdating] = useState<number | null>(null);

  async function updateStatus(id: number, status: string) {
    setUpdating(id);
    try {
      await api.patch(`/api/v1/forms/admin/partners/${id}/`, { status });
      refetch();
    } finally {
      setUpdating(null);
    }
  }

  const rows = (data || []).filter((p) =>
    !filter ||
    p.company_name.toLowerCase().includes(filter.toLowerCase()) ||
    p.contact_name.toLowerCase().includes(filter.toLowerCase()) ||
    p.email.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Partner Submissions" subtitle="Companies and organisations requesting partnerships" />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search company, contact, email…"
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
                  <th>Company</th>
                  <th>Contact</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <LoadingRows cols={8} />
                ) : rows.length === 0 ? (
                  <tr><td colSpan={8}><EmptyState message="No partner submissions yet." /></td></tr>
                ) : (
                  rows.flatMap((p) => [
                    <tr key={p.id} className="cursor-pointer" onClick={() => setExpanded(expanded === p.id ? null : p.id)}>
                      <td className="text-admin-text/30 text-xs">{p.id}</td>
                      <td className="text-admin-text font-medium">{p.company_name}</td>
                      <td>
                        <p className="text-admin-text/70">{p.contact_name}</p>
                        <p className="text-admin-text/40 text-xs">{p.email}</p>
                      </td>
                      <td><span className={TYPE_BADGE[p.partnership_type] || 'badge badge-gray'}>{p.partnership_type}</span></td>
                      <td><span className={STATUS_BADGE[p.status] || 'badge badge-gray'}>{p.status}</span></td>
                      <td className="text-admin-text/40 text-xs">{fmt(p.created_at)}</td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <select
                          value={p.status}
                          disabled={updating === p.id}
                          onChange={(ev) => updateStatus(p.id, ev.target.value)}
                          className="select-field w-auto text-xs py-1.5 px-2"
                        >
                          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td>
                        <ChevronDown className={`w-4 h-4 text-admin-text/30 transition-transform ${expanded === p.id ? 'rotate-180' : ''}`} />
                      </td>
                    </tr>,
                    expanded === p.id && (
                      <tr key={`${p.id}-msg`} className="bg-white/[0.02]">
                        <td colSpan={8} className="px-6 py-4">
                          <p className="text-xs text-admin-text/40 uppercase tracking-wider mb-2">Message</p>
                          <p className="text-admin-text/70 text-sm leading-relaxed">{p.message}</p>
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
