'use client';

import { useState, useEffect, useCallback } from 'react';
import Header from '@/components/layout/Header';
import { api } from '@/lib/api';
import {
  Globe, Mail, BarChart2, Database,
  Webhook, Shield, Eye, EyeOff, CheckCircle, XCircle, Loader2,
  Save, Send, Linkedin, ToggleLeft, ToggleRight,
  Sparkles, Lock, ChevronDown,
} from 'lucide-react';

// ─── Types ─────────────────────────────────────────────────

interface SettingMeta {
  value:     string;
  group:     string;
  is_secret: boolean;
}
type SettingsMap = Record<string, SettingMeta>;
type FormValues  = Record<string, string>;

// ─── Helpers ───────────────────────────────────────────────

function extract(settings: SettingsMap, group: string): FormValues {
  return Object.fromEntries(
    Object.entries(settings)
      .filter(([, m]) => m.group === group)
      .map(([k, m]) => [k, m.value])
  );
}

// ─── Sub-components ────────────────────────────────────────

function Field({
  label, name, value, onChange, type = 'text', placeholder = '', rows, hint,
}: {
  label: string; name: string; value: string;
  onChange: (k: string, v: string) => void;
  type?: string; placeholder?: string; rows?: number; hint?: string;
}) {
  const [show, setShow] = useState(false);
  const isSecret = type === 'password';
  const inputType = isSecret ? (show ? 'text' : 'password') : type;

  return (
    <div>
      <label className="text-xs text-admin-text/40 uppercase tracking-wider mb-1.5 block">{label}</label>
      <div className="relative">
        {rows ? (
          <textarea
            rows={rows}
            value={value}
            onChange={(e) => onChange(name, e.target.value)}
            placeholder={placeholder}
            className="input-field resize-none w-full"
          />
        ) : (
          <input
            type={inputType}
            value={value}
            onChange={(e) => onChange(name, e.target.value)}
            placeholder={placeholder}
            className="input-field w-full pr-10"
          />
        )}
        {isSecret && !rows && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-admin-text/30 hover:text-admin-text/60"
          >
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {hint && <p className="text-admin-text/25 text-xs mt-1">{hint}</p>}
    </div>
  );
}

function StatusBadge({ configured }: { configured: boolean }) {
  return configured ? (
    <span className="flex items-center gap-1 text-xs text-admin-green">
      <CheckCircle className="w-3 h-3" /> Configured
    </span>
  ) : (
    <span className="flex items-center gap-1 text-xs text-admin-text/30">
      <XCircle className="w-3 h-3" /> Not set
    </span>
  );
}

function SaveBar({
  saving, saved, onSave,
}: { saving: boolean; saved: boolean; onSave: () => void }) {
  return (
    <div className="flex items-center gap-3 pt-4 border-t border-admin-border">
      <button onClick={onSave} disabled={saving} className="btn-primary gap-2">
        {saving
          ? <Loader2 className="w-4 h-4 animate-spin" />
          : <Save className="w-4 h-4" />}
        {saving ? 'Saving…' : 'Save Changes'}
      </button>
      {saved && (
        <span className="text-admin-green text-sm flex items-center gap-1">
          <CheckCircle className="w-3.5 h-3.5" /> Saved
        </span>
      )}
    </div>
  );
}

// ─── Tab definitions ───────────────────────────────────────

const TABS = [
  { key: 'general',    label: 'General',         icon: Globe    },
  { key: 'email',      label: 'Email / SMTP',     icon: Mail     },
  { key: 'analytics',  label: 'Analytics & SEO',  icon: BarChart2},
  { key: 'storage',    label: 'AWS S3',            icon: Database },
  { key: 'automation', label: 'Automation',        icon: Webhook  },
  { key: 'security',   label: 'Security',          icon: Shield   },
  { key: 'social',      label: 'Social Media',   icon: Linkedin  },
  { key: 'ai',          label: 'AI Assistant',   icon: Sparkles  },
  { key: 'permissions', label: 'Permissions',    icon: Lock      },
];

// ─── Main Page ─────────────────────────────────────────────

export default function SettingsPage() {
  const [settings,   setSettings]   = useState<SettingsMap>({});
  const [form,       setForm]       = useState<FormValues>({});
  const [activeTab,  setActiveTab]  = useState('general');
  const [loading,    setLoading]    = useState(true);
  const [saving,     setSaving]     = useState(false);
  const [saved,      setSaved]      = useState(false);
  const [smtpTesting, setSmtpTesting] = useState(false);
  const [smtpResult,  setSmtpResult]  = useState('');
  const [liTesting,   setLiTesting]   = useState(false);
  const [liResult,    setLiResult]    = useState('');
  const [aiTesting,   setAiTesting]   = useState(false);
  const [aiResult,    setAiResult]    = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.get<SettingsMap>('/api/v1/cms/admin/settings/');
      setSettings(data);
      // Flatten to form state
      const flat: FormValues = {};
      Object.entries(data).forEach(([k, m]) => { flat[k] = m.value; });
      setForm(flat);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function set(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  async function save() {
    setSaving(true);
    setSaved(false);
    // Only send keys belonging to the active tab
    const groupKeys = Object.entries(settings)
      .filter(([, m]) => m.group === activeTab)
      .map(([k]) => k);
    const payload: FormValues = {};
    groupKeys.forEach((k) => { payload[k] = form[k] ?? ''; });
    try {
      await api.patch('/api/v1/cms/admin/settings/', payload);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  }

  async function testSmtp() {
    setSmtpTesting(true);
    setSmtpResult('');
    try {
      const res = await api.post<{ detail: string }>('/api/v1/cms/admin/settings/test-smtp/', {});
      setSmtpResult(res.detail);
    } catch (e) {
      setSmtpResult(e instanceof Error ? e.message : 'SMTP test failed');
    } finally {
      setSmtpTesting(false);
    }
  }

  async function testAI() {
    setAiTesting(true);
    setAiResult('');
    try {
      const res = await api.post<{ detail: string }>('/api/v1/cms/admin/ai/test/', {
        provider: f.ai_provider || 'claude',
        api_key:  f.ai_api_key  || '',
        model:    f.ai_model    || '',
      });
      setAiResult(res.detail);
    } catch (e) {
      setAiResult(e instanceof Error ? e.message : 'Connection failed');
    } finally {
      setAiTesting(false);
    }
  }

  async function testLinkedIn() {
    setLiTesting(true);
    setLiResult('');
    try {
      const res = await api.post<{ detail: string; person_id?: string }>(
        '/api/v1/cms/admin/settings/test-linkedin/',
        { token: f.linkedin_access_token || '' },
      );
      setLiResult(res.detail);
    } catch (e) {
      setLiResult(e instanceof Error ? e.message : 'Connection failed');
    } finally {
      setLiTesting(false);
    }
  }

  const f = form;

  if (loading) {
    return (
      <div className="flex flex-col flex-1">
        <Header title="Settings" subtitle="Platform configuration" />
        <div className="flex-1 flex items-center justify-center text-admin-text/30 gap-2">
          <Loader2 className="w-5 h-5 animate-spin" /> Loading settings…
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1">
      <Header title="Settings" subtitle="Platform configuration — ADMIN only" />

      <main className="flex-1 overflow-y-auto p-6">
        <div className="flex gap-6 max-w-5xl">

          {/* Sidebar tabs */}
          <aside className="w-48 shrink-0">
            <div className="space-y-0.5">
              {TABS.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => { setActiveTab(key); setSaved(false); }}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all text-left ${
                    activeTab === key
                      ? 'bg-admin-teal/15 text-admin-teal border border-admin-teal/20'
                      : 'text-admin-text/50 hover:text-admin-text hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                </button>
              ))}
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1 min-w-0">

            {/* ── General ─────────────────────────────── */}
            {activeTab === 'general' && (
              <div className="card space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-admin-text font-semibold flex items-center gap-2">
                    <Globe className="w-4 h-4 text-admin-teal" /> General
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Site Name"       name="site_name"       value={f.site_name||''}       onChange={set} />
                  <Field label="Tagline"          name="tagline"         value={f.tagline||''}         onChange={set} placeholder="Your Gateway to Japan" />
                  <Field label="Main Site URL"    name="main_site_url"   value={f.main_site_url||''}   onChange={set} placeholder="https://mosaique.link" />
                  <Field label="Academy URL"      name="academy_url"     value={f.academy_url||''}     onChange={set} placeholder="https://nihon-go.academy" />
                  <Field label="Contact Email"    name="contact_email"   value={f.contact_email||''}   onChange={set} placeholder="info@mosaique.link" />
                  <Field label="WhatsApp Number"  name="whatsapp_number" value={f.whatsapp_number||''} onChange={set} placeholder="+91 98765 43210" />
                </div>
                <Field label="Office Address" name="address" value={f.address||''} onChange={set} rows={2}
                  placeholder="1st Floor, 116/6, 11th Cross Rd, Malleshwaram, Bengaluru 560 003" />

                <SaveBar saving={saving} saved={saved} onSave={save} />
              </div>
            )}

            {/* ── Email / SMTP ─────────────────────────── */}
            {activeTab === 'email' && (
              <div className="card space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-admin-text font-semibold flex items-center gap-2">
                    <Mail className="w-4 h-4 text-admin-teal" /> Email / SMTP
                  </h2>
                  <StatusBadge configured={!!(f.smtp_host && f.smtp_user && f.smtp_password)} />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="SMTP Host"     name="smtp_host"     value={f.smtp_host||''}     onChange={set} placeholder="smtp.gmail.com" />
                  <Field label="SMTP Port"     name="smtp_port"     value={f.smtp_port||''}     onChange={set} placeholder="587" />
                  <Field label="SMTP Username" name="smtp_user"     value={f.smtp_user||''}     onChange={set} placeholder="you@gmail.com" />
                  <Field label="SMTP Password" name="smtp_password" value={f.smtp_password||''} onChange={set} type="password" />
                  <Field label="From Email"    name="email_from"    value={f.email_from||''}    onChange={set} placeholder="Mosaique <noreply@mosaique.link>" />
                  <div>
                    <label className="text-xs text-admin-text/40 uppercase tracking-wider mb-1.5 block">TLS / STARTTLS</label>
                    <div className="flex items-center gap-3 mt-1">
                      {['true', 'false'].map((v) => (
                        <label key={v} className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="smtp_tls" value={v}
                            checked={f.smtp_tls === v}
                            onChange={() => set('smtp_tls', v)}
                            className="accent-admin-teal" />
                          <span className="text-admin-text/70 text-sm">{v === 'true' ? 'Enabled' : 'Disabled'}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Test SMTP */}
                <div className="flex items-center gap-3 p-4 bg-white/3 rounded-xl border border-admin-border">
                  <div className="flex-1">
                    <p className="text-admin-text/70 text-sm font-medium">Test Connection</p>
                    <p className="text-admin-text/30 text-xs mt-0.5">Sends a test email using the credentials above</p>
                    {smtpResult && (
                      <p className={`text-xs mt-1.5 ${smtpResult.includes('sent') ? 'text-admin-green' : 'text-admin-red'}`}>
                        {smtpResult}
                      </p>
                    )}
                  </div>
                  <button onClick={testSmtp} disabled={smtpTesting} className="btn-ghost gap-2 text-admin-teal border border-admin-teal/30 hover:bg-admin-teal/10">
                    {smtpTesting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    Send Test
                  </button>
                </div>

                <SaveBar saving={saving} saved={saved} onSave={save} />
              </div>
            )}

            {/* ── Analytics & SEO ──────────────────────── */}
            {activeTab === 'analytics' && (
              <div className="card space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-admin-text font-semibold flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-admin-teal" /> Analytics & SEO
                  </h2>
                  <StatusBadge configured={!!f.ga4_measurement_id} />
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold">Google Analytics</p>
                  <div className="grid sm:grid-cols-2 gap-4 pt-1">
                    <Field label="GA4 Measurement ID" name="ga4_measurement_id" value={f.ga4_measurement_id||''}
                      onChange={set} placeholder="G-XXXXXXXXXX"
                      hint="Found in GA4 → Admin → Data Streams" />
                  </div>
                </div>

                <div className="border-t border-admin-border pt-4 space-y-1">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold">Google Search Console</p>
                  <div className="grid sm:grid-cols-2 gap-4 pt-1">
                    <Field label="Verification Meta Tag Content" name="google_search_console_id"
                      value={f.google_search_console_id||''} onChange={set}
                      placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                      hint='The content value of the <meta name="google-site-verification"> tag' />
                    <Field label="Sitemap URL" name="sitemap_url" value={f.sitemap_url||''} onChange={set}
                      placeholder="https://mosaique.link/sitemap.xml" />
                  </div>
                </div>

                <div className="border-t border-admin-border pt-4 space-y-1">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold">SEO Defaults</p>
                  <div className="pt-1 space-y-4">
                    <Field label="Default OG Image Key (S3 path)" name="og_default_image"
                      value={f.og_default_image||''} onChange={set}
                      placeholder="seo/og-default.jpg"
                      hint="Used when a page has no specific OG image" />
                    <Field label="robots.txt Content" name="robots_txt" value={f.robots_txt||''} onChange={set} rows={4}
                      hint="Controls which pages search engines can crawl" />
                  </div>
                </div>

                <SaveBar saving={saving} saved={saved} onSave={save} />
              </div>
            )}

            {/* ── AWS S3 ───────────────────────────────── */}
            {activeTab === 'storage' && (
              <div className="card space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-admin-text font-semibold flex items-center gap-2">
                    <Database className="w-4 h-4 text-admin-teal" /> AWS S3 Storage
                  </h2>
                  <StatusBadge configured={!!(f.aws_bucket_name && f.aws_access_key && f.aws_secret_key)} />
                </div>

                <div className="p-3 bg-admin-yellow/5 border border-admin-yellow/20 rounded-lg text-admin-yellow text-xs">
                  S3 credentials stored here are used for the admin panel only. Production credentials are always set via server environment variables.
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Bucket Name"    name="aws_bucket_name"  value={f.aws_bucket_name||''}  onChange={set} placeholder="mosaique-media" />
                  <Field label="Region"         name="aws_region"       value={f.aws_region||''}        onChange={set} placeholder="ap-south-1" />
                  <Field label="Access Key ID"  name="aws_access_key"   value={f.aws_access_key||''}   onChange={set} type="password"
                    hint="IAM user with S3 PutObject + GetObject permissions" />
                  <Field label="Secret Access Key" name="aws_secret_key" value={f.aws_secret_key||''} onChange={set} type="password" />
                  <Field label="Pre-signed URL Expiry (seconds)" name="aws_presigned_expiry"
                    value={f.aws_presigned_expiry||'3600'} onChange={set}
                    placeholder="3600" hint="Default: 3600 (1 hour). Max: 604800 (7 days)" />
                </div>

                <div className="border-t border-admin-border pt-4">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold mb-3">S3 Path Patterns</p>
                  <div className="space-y-1.5 text-xs text-admin-text/40 font-mono bg-admin-bg rounded-lg p-4 border border-admin-border">
                    <p><span className="text-admin-teal">resumes/</span>job-applications/&#123;year&#125;/&#123;month&#125;/&#123;uuid&#125;.pdf</p>
                    <p><span className="text-admin-teal">gallery/</span>&#123;year&#125;/&#123;uuid&#125;.&#123;ext&#125;</p>
                    <p><span className="text-admin-teal">blog/</span>og/&#123;slug&#125;.jpg</p>
                    <p><span className="text-admin-teal">team/</span>&#123;uuid&#125;.&#123;ext&#125;</p>
                    <p><span className="text-admin-teal">courses/</span>thumbnails/&#123;uuid&#125;.&#123;ext&#125;</p>
                  </div>
                </div>

                <SaveBar saving={saving} saved={saved} onSave={save} />
              </div>
            )}

            {/* ── Automation ───────────────────────────── */}
            {activeTab === 'automation' && (
              <div className="card space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-admin-text font-semibold flex items-center gap-2">
                    <Webhook className="w-4 h-4 text-admin-teal" /> Automation / n8n
                  </h2>
                  <StatusBadge configured={!!f.n8n_webhook_base_url} />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="n8n Webhook Base URL" name="n8n_webhook_base_url"
                    value={f.n8n_webhook_base_url||''} onChange={set}
                    placeholder="http://localhost:5678/webhook"
                    hint="Your self-hosted n8n instance base URL" />
                  <Field label="n8n Auth Token" name="n8n_auth_token"
                    value={f.n8n_auth_token||''} onChange={set} type="password"
                    hint="Set in n8n → Settings → n8n API" />
                </div>

                <div className="border-t border-admin-border pt-4">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold mb-3">Active Workflows</p>
                  <div className="space-y-2">
                    {[
                      { event: 'Course Enrollment',  path: '/enrollment',        color: 'text-admin-teal'   },
                      { event: 'Job Application',     path: '/job-application',   color: 'text-admin-blue'   },
                      { event: 'Partner Submission',  path: '/partner',           color: 'text-admin-purple' },
                      { event: 'Enquiry Received',    path: '/enquiry',           color: 'text-admin-yellow' },
                    ].map(({ event, path, color }) => (
                      <div key={path} className="flex items-center justify-between px-4 py-2.5 bg-admin-bg rounded-lg border border-admin-border text-sm">
                        <span className={`font-medium ${color}`}>{event}</span>
                        <code className="text-admin-text/30 text-xs">{`{base_url}${path}`}</code>
                      </div>
                    ))}
                  </div>
                </div>

                <SaveBar saving={saving} saved={saved} onSave={save} />
              </div>
            )}

            {/* ── Security ─────────────────────────────── */}
            {activeTab === 'security' && (
              <div className="card space-y-5">
                <h2 className="text-admin-text font-semibold flex items-center gap-2">
                  <Shield className="w-4 h-4 text-admin-teal" /> Security
                </h2>

                <div className="space-y-1">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold">JWT Token Lifetimes</p>
                  <div className="grid sm:grid-cols-2 gap-4 pt-1">
                    <Field label="Access Token Lifetime (minutes)" name="jwt_access_lifetime_minutes"
                      value={f.jwt_access_lifetime_minutes||'60'} onChange={set}
                      placeholder="60" hint="Short-lived. Recommended: 15–60 min" />
                    <Field label="Refresh Token Lifetime (days)" name="jwt_refresh_lifetime_days"
                      value={f.jwt_refresh_lifetime_days||'7'} onChange={set}
                      placeholder="7" hint="Long-lived. Recommended: 7–30 days" />
                  </div>
                </div>

                <div className="border-t border-admin-border pt-4 space-y-1">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold">CORS</p>
                  <div className="pt-1">
                    <Field label="Allowed Origins (comma-separated)" name="cors_allowed_origins"
                      value={f.cors_allowed_origins||''} onChange={set}
                      placeholder="https://mosaique.link,https://nihon-go.academy"
                      hint="Frontend origins allowed to call the API" />
                  </div>
                </div>

                <div className="border-t border-admin-border pt-4 space-y-1">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold">Rate Limiting</p>
                  <div className="pt-1">
                    <Field label="Public POST Endpoint Limit" name="rate_limit_public_posts"
                      value={f.rate_limit_public_posts||'10/m'} onChange={set}
                      placeholder="10/m" hint="e.g. 10/m = 10 requests per minute per IP" />
                  </div>
                </div>

                <div className="border-t border-admin-border pt-4">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold mb-3">Environment Info</p>
                  <p className="text-admin-text/30 text-xs mb-3">
                    The following are set via server <code className="text-admin-teal bg-admin-teal/10 px-1.5 py-0.5 rounded">.env</code> and cannot be changed here.
                  </p>
                  <div className="space-y-1">
                    {[
                      ['SECRET_KEY',            'Django secret key'],
                      ['DATABASE_URL',           'PostgreSQL connection string'],
                      ['REDIS_URL',              'Redis / Celery broker'],
                      ['AWS_ACCESS_KEY_ID',      'AWS credentials (server)'],
                    ].map(([key, desc]) => (
                      <div key={key} className="flex items-center justify-between px-4 py-2 bg-admin-bg rounded-lg border border-admin-border">
                        <span className="text-admin-text/40 text-xs">{desc}</span>
                        <code className="text-admin-teal text-xs">{key}</code>
                      </div>
                    ))}
                  </div>
                </div>

                <SaveBar saving={saving} saved={saved} onSave={save} />
              </div>
            )}

            {/* ── AI Assistant ─────────────────────────── */}
            {activeTab === 'ai' && (
              <div className="card space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-admin-text font-semibold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-admin-teal" /> AI Assistant
                  </h2>
                  <StatusBadge configured={!!(f.ai_api_key && f.ai_enabled === 'true')} />
                </div>

                {/* Enable toggle */}
                <div className="flex items-center justify-between p-4 bg-admin-bg rounded-xl border border-admin-border">
                  <div>
                    <p className="text-sm font-medium text-admin-text">Enable AI Assistant</p>
                    <p className="text-xs text-admin-text/40 mt-0.5">
                      Adds an AI writing assistant to blog posts, articles, and job descriptions
                    </p>
                  </div>
                  <button onClick={() => set('ai_enabled', f.ai_enabled === 'true' ? 'false' : 'true')} className="shrink-0 ml-4">
                    {f.ai_enabled === 'true'
                      ? <ToggleRight className="w-8 h-8 text-admin-teal" />
                      : <ToggleLeft  className="w-8 h-8 text-admin-text/30" />}
                  </button>
                </div>

                {/* Provider selector */}
                <div className="border-t border-admin-border pt-4 space-y-4">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold">Provider</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { key: 'claude', label: 'Claude',     hint: 'Anthropic',     color: '#D97706', bg: '#FEF3DC' },
                      { key: 'openai', label: 'ChatGPT',    hint: 'OpenAI',        color: '#16A34A', bg: '#E8F5EC' },
                      { key: 'gemini', label: 'Gemini',     hint: 'Google',        color: '#2563EB', bg: '#EBF4FF' },
                    ].map(({ key, label, hint, color, bg }) => (
                      <button
                        key={key}
                        onClick={() => set('ai_provider', key)}
                        className="flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-150"
                        style={{
                          borderColor: f.ai_provider === key ? color : '#DDE8F5',
                          background:  f.ai_provider === key ? bg    : '#F8FAFE',
                        }}
                      >
                        <Sparkles className="w-5 h-5" style={{ color: f.ai_provider === key ? color : '#94A8BE' }} />
                        <div className="text-center">
                          <p className="text-xs font-semibold" style={{ color: f.ai_provider === key ? color : '#5A6E82' }}>{label}</p>
                          <p className="text-[10px]" style={{ color: '#94A8BE' }}>{hint}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Credentials */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field
                    label="API Key"
                    name="ai_api_key"
                    value={f.ai_api_key || ''}
                    onChange={set}
                    type="password"
                    hint={
                      f.ai_provider === 'claude' ? 'console.anthropic.com → API Keys' :
                      f.ai_provider === 'openai' ? 'platform.openai.com → API Keys' :
                      'aistudio.google.com → Get API Key'
                    }
                  />
                  <Field
                    label="Model (optional)"
                    name="ai_model"
                    value={f.ai_model || ''}
                    onChange={set}
                    placeholder={
                      f.ai_provider === 'claude' ? 'claude-sonnet-4-6' :
                      f.ai_provider === 'openai' ? 'gpt-4o' :
                      'gemini-1.5-flash'
                    }
                    hint="Leave blank to use the default model for your provider"
                  />
                </div>

                {/* Advanced */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field
                    label="Max Tokens"
                    name="ai_max_tokens"
                    value={f.ai_max_tokens || '1500'}
                    onChange={set}
                    placeholder="1500"
                    hint="Max length of AI response (500–4000 recommended)"
                  />
                  <Field
                    label="Temperature (0.0 – 1.0)"
                    name="ai_temperature"
                    value={f.ai_temperature || '0.7'}
                    onChange={set}
                    placeholder="0.7"
                    hint="Higher = more creative, Lower = more precise"
                  />
                </div>

                {/* Test Connection */}
                <div className="flex items-center gap-3 p-4 bg-white/3 rounded-xl border border-admin-border">
                  <div className="flex-1">
                    <p className="text-admin-text/70 text-sm font-medium">Test Connection</p>
                    <p className="text-admin-text/30 text-xs mt-0.5">Sends a minimal test prompt to verify the API key works</p>
                    {aiResult && (
                      <p className={`text-xs mt-1.5 ${aiResult.includes('Connected') ? 'text-admin-green' : 'text-admin-red'}`}>
                        {aiResult}
                      </p>
                    )}
                  </div>
                  <button onClick={testAI} disabled={aiTesting} className="btn-ghost gap-2 shrink-0 text-admin-teal border border-admin-teal/30 hover:bg-admin-teal/10">
                    {aiTesting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    Test
                  </button>
                </div>

                {/* What AI can do */}
                <div className="border-t border-admin-border pt-4">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold mb-3">Available in</p>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: 'Blog Posts',       hint: 'Write full articles, excerpts, SEO titles' },
                      { label: 'Articles',          hint: 'Generate structured articles with headings' },
                      { label: 'Job Descriptions', hint: 'Write responsibilities, requirements, benefits' },
                      { label: 'Course Content',   hint: 'Generate course descriptions and features' },
                    ].map(({ label, hint }) => (
                      <div key={label} className="flex items-start gap-2.5 p-3 rounded-lg bg-admin-bg border border-admin-border">
                        <CheckCircle className="w-3.5 h-3.5 text-admin-teal shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-admin-text">{label}</p>
                          <p className="text-[10px] text-admin-text/40 mt-0.5">{hint}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <SaveBar saving={saving} saved={saved} onSave={save} />
              </div>
            )}

            {/* ── Permissions ───────────────────────────── */}
            {activeTab === 'permissions' && (
              <div className="card space-y-5">
                <div>
                  <h2 className="text-admin-text font-semibold flex items-center gap-2">
                    <Lock className="w-4 h-4 text-admin-teal" /> Role Permissions
                  </h2>
                  <p className="text-xs text-admin-text/40 mt-1">
                    Control which roles can access each section. ADMIN always has full access.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr style={{ background: '#F6F9FD', borderBottom: '1px solid #DDE8F5' }}>
                        <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider" style={{ color: '#94A8BE', width: '40%' }}>
                          Feature
                        </th>
                        {['ADMIN', 'EDITOR', 'HR', 'VIEWER'].map((role) => (
                          <th key={role} className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-center" style={{ color: '#94A8BE' }}>
                            {role}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { section: 'Overview',  features: [
                          { key: 'dashboard', label: 'Dashboard' },
                          { key: 'analytics', label: 'Analytics' },
                        ]},
                        { section: 'Leads', features: [
                          { key: 'enrollments',  label: 'Enrollments'     },
                          { key: 'enquiries',    label: 'Enquiries'       },
                          { key: 'applications', label: 'Job Applications'},
                          { key: 'partners',     label: 'Partners'        },
                        ]},
                        { section: 'Content', features: [
                          { key: 'blog',         label: 'Blog Posts'   },
                          { key: 'articles',     label: 'Articles'     },
                          { key: 'courses',      label: 'Courses'      },
                          { key: 'jobs',         label: 'Job Listings' },
                          { key: 'gallery',      label: 'Gallery'      },
                          { key: 'testimonials', label: 'Testimonials' },
                          { key: 'team',         label: 'Team'         },
                        ]},
                        { section: 'Academy', features: [
                          { key: 'trainers', label: 'Trainers' },
                          { key: 'alumni',   label: 'Alumni'   },
                        ]},
                        { section: 'Admin', features: [
                          { key: 'users',    label: 'Users'        },
                          { key: 'settings', label: 'Settings'     },
                          { key: 'ai',       label: 'AI Assistant' },
                        ]},
                      ].map(({ section, features }) => (
                        <>
                          <tr key={section} style={{ background: '#F6F9FD' }}>
                            <td colSpan={5} className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: '#B0C0D0' }}>
                              {section}
                            </td>
                          </tr>
                          {features.map(({ key, label }) => (
                            <tr key={key} style={{ borderBottom: '1px solid rgba(221,232,245,0.6)' }}>
                              <td className="px-4 py-3 text-sm text-admin-text">{label}</td>
                              {/* ADMIN — always locked on */}
                              <td className="px-4 py-3 text-center">
                                <div className="flex justify-center">
                                  <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background: '#4A9FD4' }}>
                                    <CheckCircle className="w-3 h-3 text-white" />
                                  </div>
                                </div>
                              </td>
                              {/* EDITOR, HR, VIEWER — toggleable */}
                              {['EDITOR', 'HR', 'VIEWER'].map((role) => {
                                const settingKey = `perm_${key}_${role}`;
                                const allowed = f[settingKey] === 'true';
                                return (
                                  <td key={role} className="px-4 py-3 text-center">
                                    <div className="flex justify-center">
                                      <button
                                        onClick={() => set(settingKey, allowed ? 'false' : 'true')}
                                        className="w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-150"
                                        style={{
                                          borderColor: allowed ? '#4A9FD4' : '#DDE8F5',
                                          background:  allowed ? '#4A9FD4' : '#FFFFFF',
                                        }}
                                      >
                                        {allowed && <CheckCircle className="w-3 h-3 text-white" />}
                                      </button>
                                    </div>
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-lg bg-admin-yellow/5 border border-admin-yellow/20">
                  <ChevronDown className="w-3.5 h-3.5 text-admin-yellow shrink-0 mt-0.5 rotate-[-90deg]" />
                  <p className="text-xs text-admin-yellow">
                    These permissions control sidebar visibility and page access in the admin UI.
                    API-level access is always enforced by role regardless of these settings.
                  </p>
                </div>

                <SaveBar saving={saving} saved={saved} onSave={save} />
              </div>
            )}

            {/* ── Social Media ─────────────────────────── */}
            {activeTab === 'social' && (
              <div className="card space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-admin-text font-semibold flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-admin-teal" /> Social Media
                  </h2>
                  <StatusBadge configured={!!(f.linkedin_access_token && f.linkedin_person_urn)} />
                </div>

                {/* Enable toggle */}
                <div className="flex items-center justify-between p-4 bg-admin-bg rounded-xl border border-admin-border">
                  <div>
                    <p className="text-sm font-medium text-admin-text">Enable LinkedIn Auto-Posting</p>
                    <p className="text-xs text-admin-text/40 mt-0.5">
                      When enabled, you'll be asked to post to LinkedIn each time you publish a blog post.
                    </p>
                  </div>
                  <button
                    onClick={() => set('linkedin_enabled', f.linkedin_enabled === 'true' ? 'false' : 'true')}
                    className="shrink-0 ml-4"
                  >
                    {f.linkedin_enabled === 'true'
                      ? <ToggleRight className="w-8 h-8 text-admin-teal" />
                      : <ToggleLeft  className="w-8 h-8 text-admin-text/30" />}
                  </button>
                </div>

                {/* Credentials */}
                <div className="border-t border-admin-border pt-4 space-y-1">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold">LinkedIn Credentials</p>

                  <div className="p-3 bg-admin-blue/5 border border-admin-blue/20 rounded-lg text-admin-blue text-xs mt-2">
                    <strong>How to get these:</strong> Go to{' '}
                    <span className="font-mono">linkedin.com/developers</span> → Create App → OAuth 2.0 →
                    request <strong>w_member_social</strong> scope → generate an access token.
                    Then call <span className="font-mono">/v2/me</span> to get your Person ID.
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 pt-3">
                    <Field
                      label="Access Token"
                      name="linkedin_access_token"
                      value={f.linkedin_access_token || ''}
                      onChange={set}
                      type="password"
                      hint="OAuth 2.0 bearer token from LinkedIn Developer Portal"
                    />
                    <Field
                      label="Person ID (URN)"
                      name="linkedin_person_urn"
                      value={f.linkedin_person_urn || ''}
                      onChange={set}
                      placeholder="abc123XYZ"
                      hint='The ID part of urn:li:person:____ — click "Verify Token" to auto-detect'
                    />
                  </div>
                </div>

                {/* Test Connection */}
                <div className="flex items-center gap-3 p-4 bg-white/3 rounded-xl border border-admin-border">
                  <div className="flex-1">
                    <p className="text-admin-text/70 text-sm font-medium">Verify Token</p>
                    <p className="text-admin-text/30 text-xs mt-0.5">
                      Calls LinkedIn API to confirm the token is valid
                    </p>
                    {liResult && (
                      <p className={`text-xs mt-1.5 ${liResult.includes('Connected') ? 'text-admin-green' : 'text-admin-red'}`}>
                        {liResult}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={testLinkedIn}
                    disabled={liTesting}
                    className="btn-ghost gap-2 shrink-0"
                    style={{ color: '#0A66C2', borderColor: 'rgba(10,102,194,0.3)' }}
                  >
                    {liTesting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Linkedin className="w-4 h-4" />}
                    Verify Token
                  </button>
                </div>

                {/* Post format preview */}
                <div className="border-t border-admin-border pt-4 space-y-2">
                  <p className="text-xs text-admin-text/30 uppercase tracking-wider font-semibold">Post Format Preview</p>
                  <div className="p-4 bg-admin-bg rounded-xl border border-admin-border font-mono text-xs text-admin-text/50 space-y-1">
                    <p className="text-admin-text/70 font-semibold not-italic">[Blog Post Title]</p>
                    <p>[Post excerpt — first 200 characters]</p>
                    <p className="text-admin-teal">Read more → https://mosaique.link/blog/[slug]</p>
                    <p className="text-admin-text/30 text-[10px] mt-2">Article card with thumbnail will be attached automatically.</p>
                  </div>
                </div>

                <SaveBar saving={saving} saved={saved} onSave={save} />
              </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
}
