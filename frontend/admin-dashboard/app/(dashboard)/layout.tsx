'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import QuickActionsFAB from '@/components/ui/QuickActionsFAB';
import { api } from '@/lib/api';
import type { AuthUser } from '@/lib/auth';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user,    setUser]    = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<AuthUser>('/api/v1/auth/me/')
      .then(setUser)
      .catch(() => null)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} loading={loading} />
      <div className="flex-1 flex flex-col min-w-0">
        {children}
      </div>
      <QuickActionsFAB />
    </div>
  );
}
