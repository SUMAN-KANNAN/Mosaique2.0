'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import LoadingRows from '@/components/ui/LoadingRows';
import EmptyState from '@/components/ui/EmptyState';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import { RefreshCw, Plus, Pencil, Trash2, Linkedin } from 'lucide-react';

interface TeamMember {
  id:          number;
  name:        string;
  initials:    string;
  role_title:  string;
  designation: string;
  department:  string;
  bio:         string;
  linkedin:    string;
  order:       number;
  created_at:  string;
}

const DEPARTMENTS = [
  { key: '',            label: 'All' },
  { key: 'MANAGEMENT',  label: 'Management' },
  { key: 'HR',          label: 'HR' },
  { key: 'MARKETING',   label: 'Marketing' },
  { key: 'OPERATIONS',  label: 'Operations' },
  { key: 'TECHNICAL',   label: 'Technical' },
  { key: 'ACADEMY',     label: 'Academy' },
];

const DEPT_BADGE: Record<string, string> = {
  MANAGEMENT: 'badge badge-purple',
  HR:         'badge badge-blue',
  MARKETING:  'badge badge-orange',
  OPERATIONS: 'badge badge-teal',
  TECHNICAL:  'badge badge-green',
  ACADEMY:    'badge badge-yellow',
};

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function TeamPage() {
  const { data, loading, error, refetch } = useFetch<TeamMember[]>('/api/v1/cms/admin/team/');
  const [search,     setSearch]     = useState('');
  const [activeDept, setActiveDept] = useState('');
  const [deleting,   setDeleting]   = useState<number | null>(null);

  async function deleteMember(id: number) {
    if (!confirm('Remove this team member?')) return;
    setDeleting(id);
    try {
      await api.delete(`/api/v1/cms/admin/team/${id}/`);
      refetch();
    } finally {
      setDeleting(null);
    }
  }

  const rows = (data || []).filter((m) => {
    const matchesDept   = !activeDept || m.department === activeDept;
    const matchesSearch = !search ||
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.designation.toLowerCase().includes(search.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const counts = (data || []).reduce<Record<string, number>>((acc, m) => {
    acc[m.department] = (acc[m.department] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="flex flex-col flex-1">
      <Header title="Team Members" subtitle="Manage team profiles shown on the main site" />

      <main className="flex-1 p-6 overflow-y-auto space-y-4">

        {/* Department tabs */}
        <div className="flex items-center gap-1 flex-wrap">
          {DEPARTMENTS.map(({ key, label }) => {
            const count  = key ? (counts[key] || 0) : (data?.length || 0);
            const active = activeDept === key;
            return (
              <button
                key={key}
                onClick={() => setActiveDept(key)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 flex items-center gap-2 ${
                  active
                    ? 'bg-admin-teal'
                    : 'text-admin-text/50 hover:text-admin-text hover:bg-admin-border/60'
                }`}
                style={active ? { color: '#ffffff' } : undefined}
              >
                {label}
                {!loading && (
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-md ${
                      active ? '' : 'bg-admin-border text-admin-text/40'
                    }`}
                    style={active ? { background: 'rgba(255,255,255,0.25)', color: '#ffffff' } : undefined}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="card p-0 overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, designation…"
              className="input-field max-w-xs"
            />
            <div className="flex-1" />
            <span className="text-admin-text/30 text-xs">{rows.length} member{rows.length !== 1 ? 's' : ''}</span>
            <button onClick={refetch} className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
            <button className="btn-primary gap-1.5"><Plus className="w-4 h-4" /> Add Member</button>
          </div>

          {error && <div className="p-4 text-admin-red text-sm text-center">{error}</div>}

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Designation</th>
                  <th>Department</th>
                  <th>Order</th>
                  <th>LinkedIn</th>
                  <th>Added</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <LoadingRows cols={8} />
                ) : rows.length === 0 ? (
                  <tr>
                    <td colSpan={8}>
                      <EmptyState
                        title={activeDept ? `No ${DEPARTMENTS.find(d => d.key === activeDept)?.label} members` : 'No team members'}
                        message="Add your first team member using the button above."
                      />
                    </td>
                  </tr>
                ) : (
                  rows.map((m) => (
                    <tr key={m.id}>
                      <td className="text-admin-text/30 text-xs">{m.id}</td>
                      <td>
                        <p className="text-admin-text font-medium">{m.name}</p>
                        <p className="text-admin-text/30 text-xs">{m.role_title}</p>
                      </td>
                      <td className="text-admin-text/60 text-sm">{m.designation}</td>
                      <td>
                        <span className={DEPT_BADGE[m.department] || 'badge badge-gray'}>
                          {m.department}
                        </span>
                      </td>
                      <td className="text-admin-text/40 text-xs text-center">{m.order}</td>
                      <td>
                        {m.linkedin ? (
                          <a href={m.linkedin} target="_blank" rel="noopener noreferrer"
                            className="btn-ghost p-1.5 text-blue-400">
                            <Linkedin className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="text-admin-text/20 text-xs">—</span>
                        )}
                      </td>
                      <td className="text-admin-text/30 text-xs">{fmt(m.created_at)}</td>
                      <td>
                        <div className="flex items-center gap-1">
                          <button className="btn-ghost p-1.5"><Pencil className="w-3.5 h-3.5" /></button>
                          <button
                            onClick={() => deleteMember(m.id)}
                            disabled={deleting === m.id}
                            className="btn-ghost p-1.5 text-admin-red/60 hover:text-admin-red hover:bg-admin-red/5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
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
