'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import LoadingRows from '@/components/ui/LoadingRows';
import EmptyState from '@/components/ui/EmptyState';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import { RefreshCw, Plus, Shield } from 'lucide-react';

interface AdminUser {
  id:         number;
  email:      string;
  full_name:  string;
  role:       'ADMIN' | 'EDITOR' | 'HR' | 'VIEWER';
  is_active:  boolean;
  last_login: string | null;
  date_joined:string;
}

const ROLES = ['ADMIN', 'EDITOR', 'HR', 'VIEWER'] as const;

const ROLE_BADGE: Record<string, string> = {
  ADMIN:  'badge badge-red',
  EDITOR: 'badge badge-teal',
  HR:     'badge badge-blue',
  VIEWER: 'badge badge-gray',
};

function fmt(iso: string | null) {
  if (!iso) return 'Never';
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function UsersPage() {
  const { data, loading, error, refetch } = useFetch<AdminUser[]>('/api/v1/auth/users/');
  const [filter,   setFilter]   = useState('');
  const [updating, setUpdating] = useState<number | null>(null);

  async function updateRole(id: number, role: string) {
    setUpdating(id);
    try {
      await api.patch(`/api/v1/auth/users/${id}/`, { role });
      refetch();
    } finally {
      setUpdating(null);
    }
  }

  async function toggleActive(user: AdminUser) {
    setUpdating(user.id);
    try {
      await api.patch(`/api/v1/auth/users/${user.id}/`, { is_active: !user.is_active });
      refetch();
    } finally {
      setUpdating(null);
    }
  }

  const rows = (data || []).filter((u) =>
    !filter ||
    u.email.toLowerCase().includes(filter.toLowerCase()) ||
    u.full_name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Users" subtitle="Admin panel user management — ADMIN access only" />

      <main className="flex-1 p-6 overflow-y-auto">
        {/* Warning banner */}
        <div className="flex items-start gap-3 p-4 mb-5 bg-admin-red/5 border border-admin-red/20 rounded-xl">
          <Shield className="w-4 h-4 text-admin-red shrink-0 mt-0.5" />
          <p className="text-admin-red/80 text-sm">
            This section is restricted to ADMIN role. Changes here affect who can access the admin panel.
          </p>
        </div>

        <div className="card p-0 overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-admin-border">
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search email or name…"
              className="input-field max-w-xs"
            />
            <div className="flex-1" />
            <span className="text-admin-text/30 text-xs">{rows.length} user{rows.length !== 1 ? 's' : ''}</span>
            <button onClick={refetch} className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
            <button className="btn-primary gap-1.5">
              <Plus className="w-4 h-4" /> Invite User
            </button>
          </div>

          {error && <div className="p-4 text-admin-red text-sm text-center">{error}</div>}

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>User</th>
                  <th>Role</th>
                  <th>Active</th>
                  <th>Last Login</th>
                  <th>Joined</th>
                  <th>Change Role</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <LoadingRows cols={7} />
                ) : rows.length === 0 ? (
                  <tr><td colSpan={7}><EmptyState message="No users found." /></td></tr>
                ) : (
                  rows.map((u) => (
                    <tr key={u.id}>
                      <td className="text-admin-text/30 text-xs">{u.id}</td>
                      <td>
                        <p className="text-admin-text font-medium">{u.full_name}</p>
                        <p className="text-admin-text/40 text-xs">{u.email}</p>
                      </td>
                      <td><span className={ROLE_BADGE[u.role] || 'badge badge-gray'}>{u.role}</span></td>
                      <td>
                        <button
                          onClick={() => toggleActive(u)}
                          disabled={updating === u.id}
                          className={`badge cursor-pointer ${u.is_active ? 'badge-green' : 'badge-red'}`}
                        >
                          {u.is_active ? 'Active' : 'Inactive'}
                        </button>
                      </td>
                      <td className="text-admin-text/40 text-xs">{fmt(u.last_login)}</td>
                      <td className="text-admin-text/40 text-xs">{fmt(u.date_joined)}</td>
                      <td>
                        <select
                          value={u.role}
                          disabled={updating === u.id}
                          onChange={(ev) => updateRole(u.id, ev.target.value)}
                          className="select-field w-auto text-xs py-1.5 px-2"
                        >
                          {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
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
