'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import { useFetch } from '@/lib/hooks';
import {
  MousePointerClick, Eye, FileText, MessageSquare,
  TrendingUp, Users, GraduationCap, ClipboardList, Handshake,
} from 'lucide-react';
import {
  AreaChart, Area,
  BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';

// ─── Types ─────────────────────────────────────────────────

interface AnalyticsSummary {
  total_events:    number;
  page_views:      number;
  form_submits:    number;
  cta_clicks:      number;
  chatbot_opens:   number;
  unique_sessions: number;
}
interface DailyEvent   { date: string;             count:      number; }
interface TopPage      { page_url: string;          count:      number; }
interface UTMBreakdown { utm_source: string | null; count:      number; }
interface AnalyticsData {
  summary:      AnalyticsSummary;
  daily_events: DailyEvent[];
  top_pages:    TopPage[];
  utm_sources:  UTMBreakdown[];
}

interface OverviewStats {
  website: {
    page_views_total: number; page_views_today: number;
    page_views_week: number; page_views_month: number;
    page_views_lmonth: number; unique_sessions: number;
  };
  enrollments: { total: number; pending: number; confirmed: number; this_month: number; last_month: number; };
  enquiries:   { total: number; new: number; replied: number; this_month: number; last_month: number; };
  applications:{ total: number; new: number; hired: number; this_month: number; last_month: number; };
  partners:    { total: number; new: number; this_month: number; last_month: number; };
  trend_30d: {
    date: string; page_views: number;
    enrollments: number; enquiries: number; applications: number;
  }[];
}

// ─── Demo data (shown when API is empty) ───────────────────

const DEMO_DAILY: DailyEvent[] = Array.from({ length: 30 }, (_, i) => ({
  date:  `Mar ${i + 1}`,
  count: Math.floor(Math.sin(i / 3) * 30 + 50 + Math.random() * 20),
}));

const DEMO_TREND = Array.from({ length: 30 }, (_, i) => ({
  date:         `Mar ${i + 1}`,
  page_views:   Math.floor(Math.sin(i / 3) * 30 + 50 + Math.random() * 20),
  enrollments:  Math.floor(Math.random() * 6 + 1),
  enquiries:    Math.floor(Math.random() * 8 + 1),
  applications: Math.floor(Math.random() * 4 + 1),
}));

const DEMO_UTM: UTMBreakdown[] = [
  { utm_source: 'google',    count: 142 },
  { utm_source: 'instagram', count: 87  },
  { utm_source: 'linkedin',  count: 64  },
  { utm_source: 'direct',    count: 210 },
  { utm_source: 'referral',  count: 38  },
];

const DEMO_SUMMARY: AnalyticsSummary = {
  total_events: 541, page_views: 312, form_submits: 48,
  cta_clicks: 97, chatbot_opens: 34, unique_sessions: 204,
};

// ─── Count-up hook ──────────────────────────────────────────

function useCountUp(target: number, duration = 1400) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!target) { setCount(0); return; }
    const start = Date.now();
    const timer = setInterval(() => {
      const t = Math.min((Date.now() - start) / duration, 1);
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * target));
      if (t >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

// ─── Styled tooltip ────────────────────────────────────────

const TOOLTIP: React.CSSProperties = {
  backgroundColor: '#FFFFFF',
  border: '1px solid #DDE8F5',
  borderRadius: '10px',
  color: '#1A2D42',
  fontSize: '12px',
  boxShadow: '0 4px 20px rgba(26,45,66,0.10)',
  padding: '8px 12px',
};

const TICK = { fill: '#94A8BE', fontSize: 10 };

// ─── Stat card with count-up ────────────────────────────────

function AnimatedStatCard({
  label, value, icon: Icon, color, bg, delay,
}: { label: string; value: number; icon: React.ElementType; color: string; bg: string; delay: number }) {
  const count = useCountUp(value);
  return (
    <motion.div
      className="card flex items-start justify-between"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <div>
        <p className="text-xs uppercase tracking-wider mb-1" style={{ color: '#94A8BE' }}>{label}</p>
        <p className="text-2xl font-bold" style={{ color: '#1A2D42' }}>{count.toLocaleString()}</p>
      </div>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
           style={{ background: bg, borderColor: color + '33' }}>
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
    </motion.div>
  );
}

// ─── Pie custom label ───────────────────────────────────────

function PieLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }: {
  cx: number; cy: number; midAngle: number;
  innerRadius: number; outerRadius: number; percent: number;
}) {
  if (percent < 0.05) return null;
  const RADIAN = Math.PI / 180;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central"
          style={{ fontSize: 11, fontWeight: 700 }}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

// ─── UTM bar colours ────────────────────────────────────────

const UTM_COLORS = ['#4A9FD4', '#5AB86A', '#F0A428', '#D85C50', '#7C5CBF', '#F07030'];

// ─── Main Page ──────────────────────────────────────────────

export default function AnalyticsPage() {
  const { data, loading }         = useFetch<AnalyticsData>('/api/v1/analytics/summary/');
  const { data: ov, loading: ol } = useFetch<OverviewStats>('/api/v1/forms/admin/overview/');

  const isDemo   = !loading && !ol && !data?.summary;
  const s        = data?.summary      ?? (isDemo ? DEMO_SUMMARY : undefined);
  const utmSrc   = data?.utm_sources?.length  ? data.utm_sources  : (isDemo ? DEMO_UTM   : []);
  const topPages = data?.top_pages ?? [];

  // Multi-line trend: prefer overview trend_30d; fall back to single daily_events; fall back to demo
  const trendData = ov?.trend_30d?.length
    ? ov.trend_30d
    : data?.daily_events?.length
      ? data.daily_events.map((d) => ({ date: d.date, page_views: d.count, enrollments: 0, enquiries: 0, applications: 0 }))
      : (isDemo ? DEMO_TREND : []);

  const utmDisplay = utmSrc.map((u) => ({ ...u, utm_source: u.utm_source || 'direct' }));

  // Website stat cards
  const WEBSITE_STATS = [
    { key: 'total_events',    label: 'Total Events',    icon: TrendingUp,        color: '#4A9FD4', bg: '#E4F0FA', value: s?.total_events    ?? 0 },
    { key: 'page_views',      label: 'Page Views',      icon: Eye,               color: '#4A9FD4', bg: '#E4F0FA', value: s?.page_views       ?? 0 },
    { key: 'form_submits',    label: 'Form Submits',    icon: FileText,          color: '#5AB86A', bg: '#E8F5EC', value: s?.form_submits     ?? 0 },
    { key: 'cta_clicks',      label: 'CTA Clicks',      icon: MousePointerClick, color: '#F0A428', bg: '#FEF3DC', value: s?.cta_clicks       ?? 0 },
    { key: 'chatbot_opens',   label: 'Chatbot Opens',   icon: MessageSquare,     color: '#7C5CBF', bg: '#F0EAF9', value: s?.chatbot_opens    ?? 0 },
    { key: 'unique_sessions', label: 'Unique Sessions', icon: Users,             color: '#D85C50', bg: '#FDECEA', value: s?.unique_sessions  ?? 0 },
  ];

  // Lead/form stat cards
  const LEAD_STATS = [
    { key: 'enrollments',  label: 'Enrollments',    icon: GraduationCap,  color: '#4A9FD4', bg: '#E4F0FA', value: ov?.enrollments?.total  ?? 0 },
    { key: 'enquiries',    label: 'Enquiries',      icon: MessageSquare,  color: '#5AB86A', bg: '#E8F5EC', value: ov?.enquiries?.total    ?? 0 },
    { key: 'applications', label: 'Job Apps',       icon: ClipboardList,  color: '#7C5CBF', bg: '#F0EAF9', value: ov?.applications?.total ?? 0 },
    { key: 'partners',     label: 'Partner Reqs',   icon: Handshake,      color: '#D85C50', bg: '#FDECEA', value: ov?.partners?.total     ?? 0 },
  ];

  // Donut: lead breakdown
  const leadsTotal = (ov?.enrollments?.total ?? 0) + (ov?.enquiries?.total ?? 0) + (ov?.applications?.total ?? 0) + (ov?.partners?.total ?? 0);
  const donutData = leadsTotal > 0 ? [
    { name: 'Enrollments',   value: ov?.enrollments?.total  ?? 0, color: '#4A9FD4' },
    { name: 'Enquiries',     value: ov?.enquiries?.total    ?? 0, color: '#5AB86A' },
    { name: 'Applications',  value: ov?.applications?.total ?? 0, color: '#7C5CBF' },
    { name: 'Partners',      value: ov?.partners?.total     ?? 0, color: '#D85C50' },
  ].filter((d) => d.value > 0) : [
    // demo
    { name: 'Enrollments',  value: 38, color: '#4A9FD4' },
    { name: 'Enquiries',    value: 52, color: '#5AB86A' },
    { name: 'Applications', value: 24, color: '#7C5CBF' },
    { name: 'Partners',     value: 14, color: '#D85C50' },
  ];

  return (
    <div className="flex flex-col flex-1">
      <Header title="Analytics" subtitle="Website traffic, lead pipeline and UTM attribution" />

      <main className="flex-1 p-6 space-y-6 overflow-y-auto">

        {isDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm"
            style={{ background: 'rgba(240,164,40,.06)', border: '1px solid rgba(240,164,40,.2)', color: '#B87810' }}
          >
            ℹ️ Showing demo data — real analytics will appear once your site is live.
          </motion.div>
        )}

        {/* ── Website stat cards ────────────────────────── */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#B0C0D0' }}>
            Website Events
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {WEBSITE_STATS.map((m, i) => (
              <AnimatedStatCard
                key={m.key}
                label={m.label}
                value={loading ? 0 : m.value}
                icon={m.icon}
                color={m.color}
                bg={m.bg}
                delay={i * 0.06}
              />
            ))}
          </div>
        </div>

        {/* ── Lead pipeline stat cards ───────────────────── */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#B0C0D0' }}>
            Leads &amp; Submissions
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {LEAD_STATS.map((m, i) => (
              <AnimatedStatCard
                key={m.key}
                label={m.label}
                value={ol ? 0 : m.value}
                icon={m.icon}
                color={m.color}
                bg={m.bg}
                delay={0.36 + i * 0.06}
              />
            ))}
          </div>
        </div>

        {/* ── Row 2: Multi-line area chart + Leads donut ─── */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Multi-line area chart — 30-day trend */}
          <motion.div
            className="card lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-admin-text font-semibold text-sm">30-Day Activity Trend</h2>
                <p className="text-admin-text/40 text-xs mt-0.5">Page views, enrollments, enquiries &amp; applications</p>
              </div>
              <span className="badge badge-teal text-[10px]">Area</span>
            </div>
            {!trendData.length ? (
              <div className="h-52 flex items-center justify-center text-admin-text/25 text-sm">No data yet</div>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={trendData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%"   stopColor="#4A9FD4" stopOpacity={0.18} />
                      <stop offset="100%" stopColor="#4A9FD4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gEnroll" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%"   stopColor="#5AB86A" stopOpacity={0.18} />
                      <stop offset="100%" stopColor="#5AB86A" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gEnq" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%"   stopColor="#F0A428" stopOpacity={0.18} />
                      <stop offset="100%" stopColor="#F0A428" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gApp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%"   stopColor="#7C5CBF" stopOpacity={0.18} />
                      <stop offset="100%" stopColor="#7C5CBF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#DDE8F5" vertical={false} />
                  <XAxis dataKey="date" tick={TICK} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                  <YAxis tick={TICK} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={TOOLTIP} cursor={{ stroke: '#4A9FD4', strokeWidth: 1, strokeDasharray: '4 4' }} />
                  <Legend iconType="circle" iconSize={7}
                    formatter={(v) => <span style={{ color: '#5A6E82', fontSize: 11 }}>{v}</span>} />
                  <Area type="monotone" dataKey="page_views"   name="Page Views"   stroke="#4A9FD4" strokeWidth={2}
                        fill="url(#gViews)"  dot={false} animationDuration={1400} />
                  <Area type="monotone" dataKey="enrollments"  name="Enrollments"  stroke="#5AB86A" strokeWidth={2}
                        fill="url(#gEnroll)" dot={false} animationDuration={1400} animationBegin={150} />
                  <Area type="monotone" dataKey="enquiries"    name="Enquiries"    stroke="#F0A428" strokeWidth={2}
                        fill="url(#gEnq)"    dot={false} animationDuration={1400} animationBegin={300} />
                  <Area type="monotone" dataKey="applications" name="Applications" stroke="#7C5CBF" strokeWidth={2}
                        fill="url(#gApp)"    dot={false} animationDuration={1400} animationBegin={450} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </motion.div>

          {/* Donut chart — Leads breakdown */}
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-admin-text font-semibold text-sm">Leads Breakdown</h2>
                <p className="text-admin-text/40 text-xs mt-0.5">By submission type</p>
              </div>
              <span className="badge badge-purple text-[10px]">Donut</span>
            </div>
            <>
              <ResponsiveContainer width="100%" height={175}>
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={3}
                    dataKey="value"
                    labelLine={false}
                    label={PieLabel}
                    animationBegin={200}
                    animationDuration={1400}
                    animationEasing="ease-out"
                  >
                    {donutData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={TOOLTIP} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1.5 mt-2">
                {donutData.map((d) => (
                  <div key={d.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: d.color }} />
                      <span style={{ color: '#5A6E82' }}>{d.name}</span>
                    </div>
                    <span className="font-semibold" style={{ color: '#1A2D42' }}>{d.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </>
          </motion.div>
        </div>

        {/* ── Row 3: Bar chart (UTM) + Top pages ─────────── */}
        <div className="grid lg:grid-cols-2 gap-6">

          {/* Bar chart — UTM Sources */}
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-admin-text font-semibold text-sm">Traffic by Source</h2>
                <p className="text-admin-text/40 text-xs mt-0.5">UTM source attribution</p>
              </div>
              <span className="badge badge-green text-[10px]">Bar</span>
            </div>
            {!utmDisplay.length ? (
              <div className="h-52 flex items-center justify-center text-admin-text/25 text-sm">No UTM data yet</div>
            ) : (
              <ResponsiveContainer width="100%" height={210}>
                <BarChart data={utmDisplay} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#DDE8F5" vertical={false} />
                  <XAxis dataKey="utm_source" tick={TICK} tickLine={false} axisLine={false} />
                  <YAxis tick={TICK} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={TOOLTIP} cursor={{ fill: 'rgba(74,159,212,0.06)' }} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]} animationDuration={1400} animationEasing="ease-out" animationBegin={300}>
                    {utmDisplay.map((_, i) => (
                      <Cell key={i} fill={UTM_COLORS[i % UTM_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </motion.div>

          {/* Top pages */}
          <motion.div
            className="card p-0 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <div className="px-5 py-4 border-b border-admin-border flex items-center justify-between">
              <div>
                <h2 className="text-admin-text font-semibold text-sm">Top Pages</h2>
                <p className="text-admin-text/40 text-xs mt-0.5">Most visited URLs</p>
              </div>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Page URL</th>
                    <th>Views</th>
                    <th>Share</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={3} className="text-center py-8 text-admin-text/25 text-sm">Loading…</td></tr>
                  ) : !topPages.length ? (
                    <tr><td colSpan={3} className="text-center py-8 text-admin-text/25 text-sm">No page view data yet</td></tr>
                  ) : (
                    topPages.map((p, i) => {
                      const total    = topPages.reduce((acc, x) => acc + x.count, 0);
                      const pct      = total ? Math.round((p.count / total) * 100) : 0;
                      const barColor = UTM_COLORS[i % UTM_COLORS.length];
                      return (
                        <tr key={i}>
                          <td className="font-mono text-xs" style={{ color: '#5A6E82' }}>{p.page_url}</td>
                          <td className="font-semibold text-admin-text">{p.count}</td>
                          <td>
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-1.5 bg-admin-border rounded-full overflow-hidden max-w-[100px]">
                                <motion.div
                                  className="h-full rounded-full"
                                  style={{ background: barColor }}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  transition={{ duration: 0.8, delay: 0.9 + i * 0.08, ease: 'easeOut' }}
                                />
                              </div>
                              <span className="text-admin-text/40 text-xs">{pct}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

      </main>
    </div>
  );
}
