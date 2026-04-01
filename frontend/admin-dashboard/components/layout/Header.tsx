'use client';

import { useState, useRef, useEffect } from 'react';
import { Bell, Search, ChevronDown, LogOut, Settings, User } from 'lucide-react';
import { logout } from '@/lib/auth';
import { useI18n } from '@/lib/i18n';
import { useUser } from '@/lib/useUser';
import Link from 'next/link';

interface HeaderProps {
  title:     string;
  subtitle?: string;
}

const ROLE_BADGE: Record<string, { bg: string; color: string }> = {
  ADMIN:  { bg: '#FDECEA', color: '#C0443A' },
  EDITOR: { bg: '#E4F0FA', color: '#2A72AA' },
  HR:     { bg: '#E8F5EC', color: '#3A9452' },
  VIEWER: { bg: '#F0F4F8', color: '#6A7A8A' },
};

export default function Header({ title, subtitle }: HeaderProps) {
  const { lang, setLang }   = useI18n();
  const user                = useUser();
  const [open, setOpen]     = useState(false);
  const dropdownRef         = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  const roleBadge = user ? (ROLE_BADGE[user.role] ?? ROLE_BADGE.VIEWER) : null;

  return (
    <header
      className="h-16 flex items-center justify-between px-6 shrink-0 sticky top-0 z-30"
      style={{
        background: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #DDE8F5',
        boxShadow: '0 1px 4px rgba(26,45,66,0.04)',
      }}
    >
      {/* Left — page title with brand accent */}
      <div className="flex items-center gap-3">
        <div className="flex flex-col gap-0.5 w-1 self-stretch py-3.5">
          <div className="flex-1 rounded-full" style={{ background: '#4A9FD4' }} />
          <div className="flex-1 rounded-full" style={{ background: '#5AB86A' }} />
          <div className="flex-1 rounded-full" style={{ background: '#F0A428' }} />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-none" style={{ color: '#1A2D42' }}>{title}</h1>
          {subtitle && <p className="text-xs mt-0.5" style={{ color: '#94A8BE' }}>{subtitle}</p>}
        </div>
      </div>

      {/* Right — search · lang · profile */}
      <div className="flex items-center gap-2">

        {/* Search */}
        <button className="btn-ghost p-2">
          <Search className="w-4 h-4" />
        </button>

        {/* Notifications */}
        <button className="btn-ghost p-2 relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
                style={{ background: '#4A9FD4' }} />
        </button>

        {/* Language toggle */}
        <div className="flex items-center gap-0.5 p-0.5 rounded-lg ml-1"
             style={{ background: '#F0F5FB', border: '1px solid #DDE8F5' }}>
          {(['en', 'ja'] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className="px-2.5 py-1 rounded-md text-xs font-semibold transition-all duration-150"
              style={lang === l
                ? { background: '#4A9FD4', color: '#fff', boxShadow: '0 1px 4px rgba(74,159,212,.35)' }
                : { color: '#5A6E82' }}
            >
              {l === 'en' ? 'EN' : 'JA'}
            </button>
          ))}
        </div>

        {/* Profile dropdown */}
        <div className="relative ml-1" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl transition-all duration-150"
            style={{
              background: open ? '#E4F0FA' : 'transparent',
              border: `1px solid ${open ? '#c0daf2' : '#DDE8F5'}`,
            }}
            onMouseEnter={(e) => { if (!open) (e.currentTarget as HTMLButtonElement).style.background = '#F0F5FB'; }}
            onMouseLeave={(e) => { if (!open) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
          >
            {/* Mini mosaic avatar */}
            <div className="w-7 h-7 rounded-lg overflow-hidden grid grid-cols-2 gap-px shrink-0"
                 style={{ background: '#DDE8F5', padding: '2px' }}>
              <div style={{ background: '#4A9FD4', borderRadius: '2px' }} />
              <div style={{ background: '#5AB86A', borderRadius: '2px' }} />
              <div style={{ background: '#D85C50', borderRadius: '2px' }} />
              <div style={{ background: '#F0A428', borderRadius: '2px' }} />
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-xs font-semibold leading-none" style={{ color: '#1A2D42' }}>
                {user?.full_name?.split(' ')[0] || 'Admin'}
              </p>
              {user && roleBadge && (
                <span className="text-[10px] font-bold px-1.5 rounded mt-0.5 inline-block"
                      style={{ background: roleBadge.bg, color: roleBadge.color }}>
                  {user.role}
                </span>
              )}
            </div>
            <ChevronDown className="w-3.5 h-3.5 ml-0.5 transition-transform duration-150"
                         style={{ color: '#94A8BE', transform: open ? 'rotate(180deg)' : 'rotate(0)' }} />
          </button>

          {/* Dropdown panel */}
          {open && (
            <div
              className="absolute right-0 top-full mt-2 w-64 rounded-2xl overflow-hidden z-50"
              style={{
                background: '#FFFFFF',
                border: '1px solid #DDE8F5',
                boxShadow: '0 8px 32px rgba(26,45,66,0.12), 0 2px 8px rgba(26,45,66,0.06)',
              }}
            >
              {/* User info */}
              <div className="px-4 py-4" style={{ borderBottom: '1px solid #DDE8F5' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl overflow-hidden grid grid-cols-2 gap-px shrink-0"
                       style={{ background: '#DDE8F5', padding: '2px' }}>
                    <div style={{ background: '#4A9FD4', borderRadius: '2px' }} />
                    <div style={{ background: '#5AB86A', borderRadius: '2px' }} />
                    <div style={{ background: '#D85C50', borderRadius: '2px' }} />
                    <div style={{ background: '#F0A428', borderRadius: '2px' }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: '#1A2D42' }}>
                      {user?.full_name || 'Admin User'}
                    </p>
                    <p className="text-xs truncate" style={{ color: '#94A8BE' }}>{user?.email}</p>
                    {user && roleBadge && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded mt-1 inline-block"
                            style={{ background: roleBadge.bg, color: roleBadge.color }}>
                        {user.role}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Language */}
              <div className="px-4 py-3" style={{ borderBottom: '1px solid #DDE8F5' }}>
                <p className="text-xs uppercase tracking-wider mb-2" style={{ color: '#94A8BE' }}>Language</p>
                <div className="flex gap-2">
                  {(['en', 'ja'] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLang(l)}
                      className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-150"
                      style={lang === l
                        ? { background: '#4A9FD4', color: '#fff' }
                        : { background: '#F0F5FB', color: '#5A6E82', border: '1px solid #DDE8F5' }}
                    >
                      {l === 'en' ? '🇬🇧 English' : '🇯🇵 日本語'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="p-2">
                <Link
                  href="/settings"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm transition-all duration-150"
                  style={{ color: '#5A6E82' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = '#F0F5FB'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </Link>
                <button
                  onClick={() => { setOpen(false); logout(); }}
                  className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm transition-all duration-150"
                  style={{ color: '#D85C50' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#FDECEA'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
