'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, X, Copy, RefreshCw, ChevronDown,
  CheckCircle, Loader2, AlertCircle,
} from 'lucide-react';
import { api } from '@/lib/api';

const CONTEXT_TYPES = [
  { key: 'blog_post',        label: 'Blog Post',        hint: 'Full article draft'              },
  { key: 'article',          label: 'Article',          hint: 'Structured article with headings' },
  { key: 'job_description',  label: 'Job Description',  hint: 'Role, responsibilities, requirements' },
  { key: 'excerpt',          label: 'Excerpt / Summary',hint: 'Short 1–2 line summary'           },
  { key: 'general',          label: 'General',          hint: 'Anything else'                    },
];

const SUGGESTIONS: Record<string, string[]> = {
  blog_post: [
    'Write a blog post about how to get a Japan job from India',
    'Write about SSW visa process for Indian candidates',
    'Write about top 5 JLPT tips for beginners',
  ],
  article: [
    'Write an article comparing JLPT N5 vs N4 difficulty',
    'Write about Japanese work culture for Indian employees',
    'Write about Specified Skilled Worker visa requirements',
  ],
  job_description: [
    'Write a job description for a Japanese Language Instructor (N3 level)',
    'Write a job description for a Japan Placement Coordinator',
    'Write a job description for a JLPT Trainer at an academy',
  ],
  excerpt: [
    'Summarise this: [paste your content here]',
  ],
  general: [
    'Write an email to a student who enrolled in JLPT N4 course',
    'Write a WhatsApp message about an upcoming Japan job fair',
  ],
};

interface Props {
  defaultType?: string;
}

export default function AIAssistPanel({ defaultType = 'blog_post' }: Props) {
  const [open,       setOpen]       = useState(false);
  const [type,       setType]       = useState(defaultType);
  const [prompt,     setPrompt]     = useState('');
  const [result,     setResult]     = useState('');
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState('');
  const [copied,     setCopied]     = useState(false);
  const [showTypes,  setShowTypes]  = useState(false);
  const panelRef  = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => promptRef.current?.focus(), 150);
  }, [open]);

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setShowTypes(false);
      }
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  async function generate() {
    if (!prompt.trim()) return;
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await api.post<{ text: string }>('/api/v1/cms/admin/ai/generate/', {
        prompt,
        type,
      });
      setResult(res.text);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'AI request failed');
    } finally {
      setLoading(false);
    }
  }

  function copyResult() {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const selectedType = CONTEXT_TYPES.find((c) => c.key === type) ?? CONTEXT_TYPES[0];

  return (
    <>
      {/* Trigger button */}
      <motion.button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-150"
        style={{
          background: 'linear-gradient(135deg, #4A9FD4, #7C5CBF)',
          color: '#fff',
          boxShadow: '0 4px 16px rgba(74,159,212,0.35)',
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        <Sparkles className="w-4 h-4" />
        AI Assist
      </motion.button>

      {/* Panel overlay */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40"
              style={{ background: 'rgba(26,45,66,0.25)', backdropFilter: 'blur(2px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Slide-in panel */}
            <motion.div
              ref={panelRef}
              className="fixed top-0 right-0 bottom-0 z-50 flex flex-col"
              style={{
                width: '420px',
                background: '#FFFFFF',
                borderLeft: '1px solid #DDE8F5',
                boxShadow: '-8px 0 40px rgba(26,45,66,0.12)',
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 shrink-0"
                   style={{ borderBottom: '1px solid #DDE8F5' }}>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                       style={{ background: 'linear-gradient(135deg,#4A9FD4,#7C5CBF)' }}>
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: '#1A2D42' }}>AI Writing Assistant</p>
                    <p className="text-[10px]" style={{ color: '#94A8BE' }}>Powered by your configured AI provider</p>
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="btn-ghost p-1.5">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">

                {/* Content type selector */}
                <div className="relative">
                  <p className="text-xs text-admin-text/40 uppercase tracking-wider mb-1.5">Content Type</p>
                  <button
                    onClick={() => setShowTypes((v) => !v)}
                    className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border transition-all text-sm"
                    style={{ borderColor: showTypes ? '#4A9FD4' : '#DDE8F5', background: '#F8FAFE' }}
                  >
                    <div className="text-left">
                      <span className="font-medium" style={{ color: '#1A2D42' }}>{selectedType.label}</span>
                      <span className="text-xs ml-2" style={{ color: '#94A8BE' }}>{selectedType.hint}</span>
                    </div>
                    <ChevronDown className="w-4 h-4 shrink-0" style={{ color: '#94A8BE', transform: showTypes ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform .15s' }} />
                  </button>

                  <AnimatePresence>
                    {showTypes && (
                      <motion.div
                        className="absolute top-full left-0 right-0 mt-1 rounded-xl overflow-hidden z-10"
                        style={{ background: '#FFFFFF', border: '1px solid #DDE8F5', boxShadow: '0 8px 24px rgba(26,45,66,0.10)' }}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.12 }}
                      >
                        {CONTEXT_TYPES.map((c) => (
                          <button
                            key={c.key}
                            onClick={() => { setType(c.key); setShowTypes(false); setPrompt(''); setResult(''); }}
                            className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-left transition-colors"
                            style={{ background: type === c.key ? '#EBF5FF' : 'transparent' }}
                            onMouseEnter={(e) => { if (type !== c.key) (e.currentTarget as HTMLButtonElement).style.background = '#F6F9FD'; }}
                            onMouseLeave={(e) => { if (type !== c.key) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
                          >
                            <span className="font-medium" style={{ color: '#1A2D42' }}>{c.label}</span>
                            <span className="text-xs" style={{ color: '#94A8BE' }}>{c.hint}</span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Prompt */}
                <div>
                  <p className="text-xs text-admin-text/40 uppercase tracking-wider mb-1.5">Your Prompt</p>
                  <textarea
                    ref={promptRef}
                    rows={4}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) generate(); }}
                    placeholder={`Describe what you want to write…\nE.g. "${SUGGESTIONS[type]?.[0] ?? 'Write about Japan job opportunities'}"`}
                    className="input-field resize-none w-full text-sm"
                    style={{ minHeight: '100px' }}
                  />
                  <p className="text-[10px] text-admin-text/25 mt-1">Ctrl+Enter to generate</p>
                </div>

                {/* Suggestions */}
                <div>
                  <p className="text-xs text-admin-text/40 uppercase tracking-wider mb-2">Suggestions</p>
                  <div className="space-y-1.5">
                    {(SUGGESTIONS[type] ?? []).map((s) => (
                      <button
                        key={s}
                        onClick={() => setPrompt(s)}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs transition-colors"
                        style={{ color: '#5A6E82', background: '#F6F9FD', border: '1px solid #DDE8F5' }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = '#4A9FD4'; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = '#DDE8F5'; }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div className="flex items-start gap-2 p-3 rounded-xl text-xs"
                       style={{ background: '#FDECEA', border: '1px solid rgba(216,92,80,0.2)', color: '#C0443A' }}>
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    {error}
                  </div>
                )}

                {/* Result */}
                {result && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <p className="text-xs text-admin-text/40 uppercase tracking-wider">Generated</p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={generate}
                          className="btn-ghost p-1 text-admin-text/40 hover:text-admin-text"
                          title="Regenerate"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={copyResult}
                          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all"
                          style={{
                            background: copied ? '#E8F5EC' : '#E4F0FA',
                            color:      copied ? '#3A9452' : '#2A72AA',
                          }}
                        >
                          {copied
                            ? <><CheckCircle className="w-3 h-3" /> Copied!</>
                            : <><Copy className="w-3 h-3" /> Copy</>}
                        </button>
                      </div>
                    </div>
                    <div
                      className="rounded-xl p-4 text-sm leading-relaxed whitespace-pre-wrap overflow-y-auto"
                      style={{
                        background: '#F6F9FD',
                        border: '1px solid #DDE8F5',
                        color: '#1A2D42',
                        maxHeight: '360px',
                      }}
                    >
                      {result}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Footer — Generate button */}
              <div className="shrink-0 px-5 py-4" style={{ borderTop: '1px solid #DDE8F5' }}>
                <button
                  onClick={generate}
                  disabled={loading || !prompt.trim()}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: 'linear-gradient(135deg, #4A9FD4, #7C5CBF)',
                    color: '#fff',
                    boxShadow: '0 4px 16px rgba(74,159,212,0.30)',
                  }}
                >
                  {loading
                    ? <><Loader2 className="w-4 h-4 animate-spin" /> Generating…</>
                    : <><Sparkles className="w-4 h-4" /> Generate</>}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
