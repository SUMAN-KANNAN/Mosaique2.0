'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import { useFetch } from '@/lib/hooks';
import {
  Eye, Users, GraduationCap, MessageSquare,
  ClipboardList, Handshake, TrendingUp, TrendingDown,
  Clock, CheckCircle, ArrowRight,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

// ─── Types ─────────────────────────────────────────────────

interface OverviewStats {
  website: {
    page_views_total:  number;
    page_views_today:  number;
    page_views_week:   number;
    page_views_month:  number;
    page_views_lmonth: number;
    unique_sessions:   number;
    total_events:      number;
  };
  enrollments: {
    total: number; pending: number; confirmed: number;
    rejected: number; waitlisted: number;
    this_month: number; last_month: number;
  };
  enquiries: {
    total: number; new: number; read: number; replied: number;
    this_month: number; last_month: number;
  };
  applications: {
    total: number; new: number; reviewing: number;
    shortlisted: number; hired: number;
    this_month: number; last_month: number;
  };
  partners: {
    total: number; new: number; in_review: number;
    this_month: number; last_month: number;
  };
  trend_30d: {
    date: string; page_views: number;
    enrollments: number; enquiries: number; applications: number;
  }[];
  recent_enrollments: {
    id: number; full_name: string; email: string;
    status: string; created_at: string;
    course: { title: string } | null;
  }[];
  recent_enquiries: {
    id: number; name: string; email: string;
    subject: string; status: string; created_at: string;
  }[];
}

// ─── Count-up ──────────────────────────────────────────────

function useCountUp(target: number, delay = 0) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!target) return;
    const t = setTimeout(() => {
      const start = Date.now();
      const dur = 1200;
      const id = setInterval(() => {
        const p = Math.min((Date.now() - start) / dur, 1);
        setN(Math.round((1 - Math.pow(1 - p, 3)) * target));
        if (p >= 1) clearInterval(id);
      }, 16);
      return () => clearInterval(id);
    }, delay);
    return () => clearTimeout(t);
  }, [target, delay]);
  return n;
}

// ─── Trend badge ───────────────────────────────────────────

function TrendBadge({ current, previous, label }: { current: number; previous: number; label: string }) {
  if (!previous) return null;
  const diff = current - previous;
  const pct  = Math.round(Math.abs(diff / previous) * 100);
  const up   = diff >= 0;
  return (
    <div className={`flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
      up ? 'text-admin-green' : 'text-admin-red'
    }`} style={{ background: up ? '#E8F5EC' : '#FDECEA' }}>
      {up ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
      {pct}% {label}
    </div>
  );
}

// ─── KPI card ──────────────────────────────────────────────

function KPICard({
  label, value, sub, icon: Icon, color, bg, borderColor,
  badge, delay, href,
}: {
  label: string; value: number; sub?: string;
  icon: React.ElementType; color: string; bg: string; borderColor: string;
  badge?: React.ReactNode; delay: number; href?: string;
}) {
  const count = useCountUp(value, delay);
  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay / 1000 }}
      className="card flex flex-col gap-3 cursor-pointer hover:shadow-md transition-shadow duration-200"
      style={{ textDecoration: 'none' }}
    >
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0"
             style={{ background: bg, borderColor }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        {badge}
      </div>
      <div>
        <p className="text-2xl font-bold" style={{ color: '#1A2D42' }}>{count.toLocaleString()}</p>
        <p className="text-xs font-semibold mt-0.5" style={{ color: '#5A6E82' }}>{label}</p>
        {sub && <p className="text-[10px] mt-0.5" style={{ color: '#94A8BE' }}>{sub}</p>}
      </div>
    </motion.a>
  );
}

// ─── Status pill row ────────────────────────────────────────

function StatusRow({ items }: { items: { label: string; value: number; color: string }[] }) {
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {items.map(({ label, value, color }) => (
        <span key={label} className="flex items-center gap-1.5 text-[10px] font-semibold px-2 py-1 rounded-full border"
              style={{ background: color + '12', borderColor: color + '30', color }}>
          {value} {label}
        </span>
      ))}
    </div>
  );
}

// ─── Helpers ───────────────────────────────────────────────

const STATUS_COLOR: Record<string, string> = {
  PENDING:     '#F0A428', CONFIRMED:  '#4A9FD4', COMPLETED: '#5AB86A',
  CANCELLED:   '#D85C50', NEW:        '#4A9FD4', REPLIED:   '#5AB86A',
  CLOSED:      '#94A8BE', REVIEWING:  '#7C5CBF', SHORTLISTED: '#F0A428',
  HIRED:       '#5AB86A', REJECTED:   '#D85C50', WAITLISTED: '#94A8BE',
};

function StatusBadge({ s }: { s: string }) {
  const color = STATUS_COLOR[s] ?? '#94A8BE';
  return (
    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border"
          style={{ background: color + '15', borderColor: color + '35', color }}>
      {s}
    </span>
  );
}

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

const TOOLTIP: React.CSSProperties = {
  backgroundColor: '#FFFFFF', border: '1px solid #DDE8F5',
  borderRadius: '10px', color: '#1A2D42', fontSize: '11px',
  boxShadow: '0 4px 20px rgba(26,45,66,0.10)',
};
const TICK = { fill: '#94A8BE', fontSize: 10 };

// ─── Main page ─────────────────────────────────────────────

export default function DashboardPage() {
  const { data, loading } = useFetch<OverviewStats>('/api/v1/forms/admin/overview/');

  const w  = data?.website;
  const en = data?.enrollments;
  const eq = data?.enquiries;
  const ap = data?.applications;
  const pa = data?.partners;

  return (
    <div className="flex flex-col flex-1">
      <Header title="Dashboard" subtitle="Live overview of your website and leads" />

      <main className="flex-1 p-6 space-y-6 overflow-y-auto">

        {/* ── Row 1: Website metrics ─────────────────── */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#B0C0D0' }}>
            Website Traffic
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard label="Total Page Views"   value={loading ? 0 : (w?.page_views_total  ?? 0)}
              sub={`${w?.page_views_today ?? 0} today`}
              icon={Eye} color="#4A9FD4" bg="#E4F0FA" borderColor="#c0daf2"
              badge={<TrendBadge current={w?.page_views_month ?? 0} previous={w?.page_views_lmonth ?? 0} label="vs last month" />}
              delay={0} href="/analytics" />
            <KPICard label="Unique Visitors"    value={loading ? 0 : (w?.unique_sessions   ?? 0)}
              sub="Distinct sessions"
              icon={Users} color="#7C5CBF" bg="#F0EAF9" borderColor="#d8c8f0"
              delay={60} href="/analytics" />
            <KPICard label="Views This Week"    value={loading ? 0 : (w?.page_views_week   ?? 0)}
              sub="Last 7 days"
              icon={TrendingUp} color="#5AB86A" bg="#E8F5EC" borderColor="#c3e8cc"
              delay={120} href="/analytics" />
            <KPICard label="Views This Month"   value={loading ? 0 : (w?.page_views_month  ?? 0)}
              sub={`${w?.page_views_lmonth ?? 0} last month`}
              icon={Eye} color="#F0A428" bg="#FEF3DC" borderColor="#fde0a0"
              delay={180} href="/analytics" />
          </div>
        </div>

        {/* ── Row 2: Lead metrics ────────────────────── */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#B0C0D0' }}>
            Leads & Submissions
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard label="Total Enrollments"  value={loading ? 0 : (en?.total ?? 0)}
              icon={GraduationCap} color="#4A9FD4" bg="#E4F0FA" borderColor="#c0daf2"
              badge={en?.pending ? (
                <span className="flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                      style={{ background: '#FEF3DC', color: '#B87810' }}>
                  <Clock className="w-2.5 h-2.5" /> {en.pending} pending
                </span>
              ) : undefined}
              delay={0} href="/enrollments" />
            <KPICard label="Total Enquiries"    value={loading ? 0 : (eq?.total ?? 0)}
              icon={MessageSquare} color="#5AB86A" bg="#E8F5EC" borderColor="#c3e8cc"
              badge={eq?.new ? (
                <span className="flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                      style={{ background: '#E4F0FA', color: '#2A72AA' }}>
                  {eq.new} new
                </span>
              ) : undefined}
              delay={60} href="/enquiries" />
            <KPICard label="Job Applications"   value={loading ? 0 : (ap?.total ?? 0)}
              icon={ClipboardList} color="#7C5CBF" bg="#F0EAF9" borderColor="#d8c8f0"
              badge={ap?.new ? (
                <span className="flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                      style={{ background: '#F0EAF9', color: '#6040A8' }}>
                  {ap.new} new
                </span>
              ) : undefined}
              delay={120} href="/applications" />
            <KPICard label="Partner Requests"   value={loading ? 0 : (pa?.total ?? 0)}
              icon={Handshake} color="#D85C50" bg="#FDECEA" borderColor="#f8c8c4"
              badge={pa?.new ? (
                <span className="flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                      style={{ background: '#FDECEA', color: '#C0443A' }}>
                  {pa.new} new
                </span>
              ) : undefined}
              delay={180} href="/partners" />
          </div>
        </div>

        {/* ── Row 3: 30-day multi-line trend ────────── */}
        <motion.div className="card"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-admin-text font-semibold text-sm">30-Day Activity Trend</h2>
              <p className="text-admin-text/40 text-xs mt-0.5">Page views, enrollments, enquiries and applications combined</p>
            </div>
          </div>
          {loading || !data?.trend_30d?.length ? (
            <div className="h-52 flex items-center justify-center text-admin-text/25 text-sm">Loading…</div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={data.trend_30d} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4A9FD4" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#4A9FD4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gEnroll" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5AB86A" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#5AB86A" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gEnq" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F0A428" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#F0A428" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gApp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7C5CBF" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#7C5CBF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#DDE8F5" vertical={false} />
                <XAxis dataKey="date" tick={TICK} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                <YAxis tick={TICK} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={TOOLTIP} />
                <Legend iconType="circle" iconSize={7}
                  formatter={(v) => <span style={{ color: '#5A6E82', fontSize: 11 }}>{v}</span>} />
                <Area type="monotone" dataKey="page_views"   name="Page Views"   stroke="#4A9FD4" strokeWidth={2} fill="url(#gViews)"  dot={false} animationDuration={1400} />
                <Area type="monotone" dataKey="enrollments"  name="Enrollments"  stroke="#5AB86A" strokeWidth={2} fill="url(#gEnroll)" dot={false} animationDuration={1400} animationBegin={150} />
                <Area type="monotone" dataKey="enquiries"    name="Enquiries"    stroke="#F0A428" strokeWidth={2} fill="url(#gEnq)"    dot={false} animationDuration={1400} animationBegin={300} />
                <Area type="monotone" dataKey="applications" name="Applications" stroke="#7C5CBF" strokeWidth={2} fill="url(#gApp)"    dot={false} animationDuration={1400} animationBegin={450} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        {/* ── Row 4: Status breakdowns + recent ─────── */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Status breakdowns */}
          <motion.div className="card space-y-4"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.45 }}>
            <h2 className="text-admin-text font-semibold text-sm">Pipeline Status</h2>

            {[
              {
                label: 'Enrollments', href: '/enrollments', total: en?.total ?? 0,
                items: [
                  { label: 'Pending',   value: en?.pending   ?? 0, color: '#F0A428' },
                  { label: 'Confirmed', value: en?.confirmed ?? 0, color: '#4A9FD4' },
                  { label: 'Rejected',  value: en?.rejected  ?? 0, color: '#D85C50' },
                ],
              },
              {
                label: 'Enquiries', href: '/enquiries', total: eq?.total ?? 0,
                items: [
                  { label: 'New',     value: eq?.new     ?? 0, color: '#4A9FD4' },
                  { label: 'Read',    value: eq?.read    ?? 0, color: '#7C5CBF' },
                  { label: 'Replied', value: eq?.replied ?? 0, color: '#5AB86A' },
                ],
              },
              {
                label: 'Applications', href: '/applications', total: ap?.total ?? 0,
                items: [
                  { label: 'New',        value: ap?.new        ?? 0, color: '#4A9FD4' },
                  { label: 'Shortlisted',value: ap?.shortlisted?? 0, color: '#F0A428' },
                  { label: 'Hired',      value: ap?.hired      ?? 0, color: '#5AB86A' },
                ],
              },
              {
                label: 'Partners', href: '/partners', total: pa?.total ?? 0,
                items: [
                  { label: 'New',       value: pa?.new       ?? 0, color: '#4A9FD4' },
                  { label: 'In Review', value: pa?.in_review ?? 0, color: '#F0A428' },
                ],
              },
            ].map(({ label, href, total, items }) => (
              <div key={label}>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-semibold text-admin-text/70">{label}</p>
                  <a href={href} className="flex items-center gap-0.5 text-[10px] text-admin-teal hover:underline">
                    {total} total <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
                <StatusRow items={items} />
              </div>
            ))}
          </motion.div>

          {/* Recent enrollments */}
          <motion.div className="card p-0 overflow-hidden"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-admin-border">
              <h2 className="text-admin-text font-semibold text-sm flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-admin-teal" /> Recent Enrollments
              </h2>
              <a href="/enrollments" className="text-admin-teal text-xs hover:underline">View all →</a>
            </div>
            <div className="divide-y divide-admin-border/60">
              {loading ? (
                <div className="py-8 text-center text-admin-text/25 text-sm">Loading…</div>
              ) : !data?.recent_enrollments?.length ? (
                <div className="py-8 text-center text-admin-text/25 text-sm">No enrollments yet</div>
              ) : (
                data.recent_enrollments.map((e) => (
                  <div key={e.id} className="flex items-center gap-3 px-5 py-3">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-[10px] font-bold"
                         style={{ background: '#E4F0FA', color: '#2A72AA' }}>
                      {e.full_name.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-admin-text truncate">{e.full_name}</p>
                      <p className="text-[10px] text-admin-text/40 truncate">{e.course?.title ?? 'No course'}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <StatusBadge s={e.status} />
                      <span className="text-[10px] text-admin-text/30">{fmt(e.created_at)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>

          {/* Recent enquiries */}
          <motion.div className="card p-0 overflow-hidden"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.55 }}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-admin-border">
              <h2 className="text-admin-text font-semibold text-sm flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-admin-green" /> Recent Enquiries
              </h2>
              <a href="/enquiries" className="text-admin-teal text-xs hover:underline">View all →</a>
            </div>
            <div className="divide-y divide-admin-border/60">
              {loading ? (
                <div className="py-8 text-center text-admin-text/25 text-sm">Loading…</div>
              ) : !data?.recent_enquiries?.length ? (
                <div className="py-8 text-center text-admin-text/25 text-sm">No enquiries yet</div>
              ) : (
                data.recent_enquiries.map((q) => (
                  <div key={q.id} className="flex items-center gap-3 px-5 py-3">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-[10px] font-bold"
                         style={{ background: '#E8F5EC', color: '#3A9452' }}>
                      {q.name.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-admin-text truncate">{q.name}</p>
                      <p className="text-[10px] text-admin-text/40 truncate">{q.subject}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <StatusBadge s={q.status} />
                      <span className="text-[10px] text-admin-text/30">{fmt(q.created_at)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>

        </div>

      </main>
    </div>
  );
}
