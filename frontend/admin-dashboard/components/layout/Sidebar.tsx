'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, BookOpen, FileText, Briefcase,
  GraduationCap, BarChart2, Settings, LogOut, ChevronRight,
  MessageSquare, ClipboardList, UserCheck, Image, Star,
  UsersRound, UserCog, Newspaper, History,
} from 'lucide-react';
import { logout } from '@/lib/auth';
import type { AuthUser } from '@/lib/auth';
import { clsx } from 'clsx';
import { useI18n, type TKey } from '@/lib/i18n';
import { api } from '@/lib/api';

interface NavItem {
  labelKey: TKey;
  href:     string;
  icon:     React.ElementType;
  permKey:  string;               // matches perm_{permKey}_{ROLE} in SiteSettings
  roles?:   AuthUser['role'][];   // hard role gate (in addition to settings)
}
interface NavSection { titleKey: TKey; items: NavItem[]; }

const NAV: NavSection[] = [
  {
    titleKey: 'navOverview',
    items: [
      { labelKey: 'dashboard', href: '/dashboard', icon: LayoutDashboard, permKey: 'dashboard' },
      { labelKey: 'analytics', href: '/analytics', icon: BarChart2,       permKey: 'analytics' },
    ],
  },
  {
    titleKey: 'navLeads',
    items: [
      { labelKey: 'enrollments',  href: '/enrollments',  icon: GraduationCap, permKey: 'enrollments'  },
      { labelKey: 'enquiries',    href: '/enquiries',    icon: MessageSquare, permKey: 'enquiries'    },
      { labelKey: 'applications', href: '/applications', icon: ClipboardList, permKey: 'applications' },
      { labelKey: 'partners',     href: '/partners',     icon: UserCheck,     permKey: 'partners'     },
    ],
  },
  {
    titleKey: 'navContent',
    items: [
      { labelKey: 'blogPosts',    href: '/cms/blog',         icon: FileText,   permKey: 'blog',         roles: ['ADMIN', 'EDITOR'] },
      { labelKey: 'articles',     href: '/cms/articles',     icon: Newspaper,  permKey: 'articles',     roles: ['ADMIN', 'EDITOR'] },
      { labelKey: 'courses',      href: '/cms/courses',      icon: BookOpen,   permKey: 'courses',      roles: ['ADMIN', 'EDITOR'] },
      { labelKey: 'jobListings',  href: '/cms/jobs',         icon: Briefcase,  permKey: 'jobs',         roles: ['ADMIN', 'EDITOR'] },
      { labelKey: 'gallery',      href: '/cms/gallery',      icon: Image,      permKey: 'gallery',      roles: ['ADMIN', 'EDITOR'] },
      { labelKey: 'testimonials', href: '/cms/testimonials', icon: Star,       permKey: 'testimonials', roles: ['ADMIN', 'EDITOR'] },
      { labelKey: 'team',         href: '/cms/team',         icon: UsersRound, permKey: 'team',         roles: ['ADMIN', 'EDITOR'] },
    ],
  },
  {
    titleKey: 'navAcademy',
    items: [
      { labelKey: 'trainers', href: '/academy/trainers', icon: UserCog,       permKey: 'trainers', roles: ['ADMIN', 'EDITOR'] },
      { labelKey: 'alumni',   href: '/academy/alumni',   icon: GraduationCap, permKey: 'alumni',   roles: ['ADMIN', 'EDITOR'] },
    ],
  },
  {
    titleKey: 'navAdmin',
    items: [
      { labelKey: 'history',  href: '/history',  icon: History,  permKey: 'history',  roles: ['ADMIN', 'EDITOR'] },
      { labelKey: 'users',    href: '/users',     icon: Users,    permKey: 'users',    roles: ['ADMIN'] },
      { labelKey: 'settings', href: '/settings',  icon: Settings, permKey: 'settings', roles: ['ADMIN'] },
    ],
  },
];

// Module-level permission cache (refreshed per session)
let _permCache: Record<string, string> | null = null;
let _permPromise: Promise<Record<string, string>> | null = null;

function usePermissions() {
  const [perms, setPerms] = React.useState<Record<string, string>>(_permCache ?? {});
  React.useEffect(() => {
    if (_permCache) { setPerms(_permCache); return; }
    if (!_permPromise) {
      _permPromise = api.get<Record<string, { value: string }>>('/api/v1/cms/admin/settings/')
        .then((data) => {
          const flat: Record<string, string> = {};
          Object.entries(data).forEach(([k, v]) => { flat[k] = v.value; });
          _permCache = flat;
          return flat;
        })
        .catch(() => ({}));
    }
    _permPromise.then(setPerms);
  }, []);
  return perms;
}

interface SidebarProps { user: AuthUser | null; loading?: boolean; }

export default function Sidebar({ user, loading = false }: SidebarProps) {
  const pathname = usePathname();
  const { t }   = useI18n();
  const perms   = usePermissions();

  const isActive = (href: string) =>
    href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(href);

  const canSee = (item: NavItem) => {
    // Still loading — show all to avoid flash of missing items
    if (loading || !user) return true;
    // ADMIN always has full access
    if (user.role === 'ADMIN') return true;
    // Hard role gate (e.g. CMS content requires EDITOR at minimum)
    if (item.roles && !item.roles.includes(user.role)) return false;
    // Settings-based permission check
    const permKey = `perm_${item.permKey}_${user.role}`;
    // If setting exists and is explicitly 'false', hide. Default to visible.
    if (permKey in perms) return perms[permKey] === 'true';
    return true;
  };

  return (
    <aside
      className="w-60 shrink-0 flex flex-col min-h-screen"
      style={{ background: '#FFFFFF', borderRight: '1px solid #DDE8F5', boxShadow: '2px 0 12px rgba(26,45,66,0.06)' }}
    >
      {/* Brand */}
      <div className="px-5 py-5" style={{ borderBottom: '1px solid #DDE8F5' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl overflow-hidden grid grid-cols-2 gap-px shrink-0"
               style={{ background: '#DDE8F5', padding: '2px' }}>
            <div style={{ background: '#4A9FD4', borderRadius: '3px' }} />
            <div style={{ background: '#5AB86A', borderRadius: '3px' }} />
            <div style={{ background: '#D85C50', borderRadius: '3px' }} />
            <div style={{ background: '#F0A428', borderRadius: '3px' }} />
          </div>
          <div>
            <p className="font-bold text-sm leading-none" style={{ color: '#1A2D42' }}>{t('brand')}</p>
            <p className="text-xs mt-0.5" style={{ color: '#94A8BE' }}>{t('brandSub')}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
        {NAV.map((section) => {
          const visible = section.items.filter(canSee);
          if (!visible.length) return null;
          return (
            <div key={section.titleKey}>
              <p className="text-xs font-bold uppercase tracking-widest px-3 mb-2"
                 style={{ color: '#B0C0D0' }}>
                {t(section.titleKey)}
              </p>
              <div className="space-y-0.5">
                {visible.map((item) => {
                  const Icon   = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link key={item.href} href={item.href}
                      className={clsx(active ? 'nav-item-active' : 'nav-item')}>
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="flex-1">{t(item.labelKey)}</span>
                      {active && <ChevronRight className="w-3 h-3 opacity-50" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="px-3 pb-4 space-y-1" style={{ borderTop: '1px solid #DDE8F5', paddingTop: '12px' }}>
        {user && (
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-7 h-7 rounded-lg overflow-hidden grid grid-cols-2 gap-px shrink-0"
                 style={{ background: '#DDE8F5', padding: '1.5px' }}>
              <div style={{ background: '#4A9FD4', borderRadius: '2px' }} />
              <div style={{ background: '#5AB86A', borderRadius: '2px' }} />
              <div style={{ background: '#D85C50', borderRadius: '2px' }} />
              <div style={{ background: '#F0A428', borderRadius: '2px' }} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold truncate" style={{ color: '#1A2D42' }}>
                {user.full_name || user.email}
              </p>
              <p className="text-[10px] uppercase tracking-wider" style={{ color: '#94A8BE' }}>{user.role}</p>
            </div>
          </div>
        )}
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
          style={{ color: '#D85C50' }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#FDECEA'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {t('signOut')}
        </button>
      </div>
    </aside>
  );
}
