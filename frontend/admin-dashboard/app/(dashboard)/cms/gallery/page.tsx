'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/layout/Header';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import {
  Plus, RefreshCw, FolderOpen, ImageIcon, X, ChevronRight,
  Eye, EyeOff, Trash2, Edit2,
} from 'lucide-react';

interface Album {
  id:           number;
  title:        string;
  description:  string;
  cover_url:    string | null;
  cover_key:    string;
  category:     string;
  is_published: boolean;
  photo_count:  number;
  created_at:   string;
  updated_at:   string;
}

const CATEGORIES = ['CAMPUS', 'TRAINING', 'JAPAN', 'EVENTS', 'TEAM'] as const;

const CAT_BADGE: Record<string, string> = {
  CAMPUS:   'badge badge-teal',
  TRAINING: 'badge badge-blue',
  JAPAN:    'badge badge-red',
  EVENTS:   'badge badge-purple',
  TEAM:     'badge badge-green',
};

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ─── Create / Edit Album Modal ──────────────────────────────

interface AlbumModalProps {
  existing?: Album;
  onClose:   () => void;
  onSaved:   () => void;
}

function AlbumModal({ existing, onClose, onSaved }: AlbumModalProps) {
  const [title,       setTitle]       = useState(existing?.title       ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [category,    setCategory]    = useState<string>(existing?.category ?? 'EVENTS');
  const [saving,      setSaving]      = useState(false);
  const [error,       setError]       = useState('');

  async function save() {
    if (!title.trim()) { setError('Title is required.'); return; }
    setSaving(true); setError('');
    try {
      if (existing) {
        await api.patch(`/api/v1/cms/admin/gallery/albums/${existing.id}/`, { title, description, category });
      } else {
        await api.post('/api/v1/cms/admin/gallery/albums/', { title, description, category });
      }
      onSaved();
      onClose();
    } catch {
      setError('Failed to save album. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ background: 'rgba(10,20,35,0.55)', backdropFilter: 'blur(4px)' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        className="card w-full max-w-md"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-admin-text font-semibold text-base">
            {existing ? 'Edit Album' : 'New Album'}
          </h2>
          <button onClick={onClose} className="btn-ghost p-1.5"><X className="w-4 h-4" /></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: '#5A6E82' }}>
              Album Title <span className="text-admin-red">*</span>
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Japan Campus Tour 2024"
              className="input-field w-full"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: '#5A6E82' }}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="select-field w-full"
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: '#5A6E82' }}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Optional short description…"
              className="input-field w-full resize-none"
            />
          </div>

          {error && (
            <p className="text-xs text-admin-red bg-admin-red/5 px-3 py-2 rounded-lg">{error}</p>
          )}

          <div className="flex gap-3 pt-1">
            <button onClick={onClose} className="btn-ghost flex-1">Cancel</button>
            <button onClick={save} disabled={saving} className="btn-primary flex-1">
              {saving ? 'Saving…' : existing ? 'Save Changes' : 'Create Album'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Album Card ─────────────────────────────────────────────

function AlbumCard({
  album, onEdit, onDelete, onTogglePublish, onClick,
}: {
  album: Album;
  onEdit:          () => void;
  onDelete:        () => void;
  onTogglePublish: () => void;
  onClick:         () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-0 overflow-hidden cursor-pointer group"
      style={{ outline: 'none' }}
    >
      {/* Cover image */}
      <div
        className="relative w-full h-40 bg-admin-border/30 overflow-hidden"
        onClick={onClick}
      >
        {album.cover_url ? (
          <img
            src={album.cover_url}
            alt={album.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2"
               style={{ background: 'linear-gradient(135deg,#E4F0FA 0%,#F0EAF9 100%)' }}>
            <FolderOpen className="w-10 h-10" style={{ color: '#94A8BE' }} />
            <span className="text-[10px] font-medium" style={{ color: '#94A8BE' }}>No cover photo</span>
          </div>
        )}

        {/* Photo count overlay */}
        <div className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold"
             style={{ background: 'rgba(10,20,35,0.65)', color: '#fff' }}>
          <ImageIcon className="w-3 h-3" />
          {album.photo_count} photo{album.photo_count !== 1 ? 's' : ''}
        </div>

        {/* Published badge */}
        {!album.is_published && (
          <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold"
               style={{ background: '#F0A428', color: '#fff' }}>
            Draft
          </div>
        )}
      </div>

      {/* Info row */}
      <div className="px-4 pt-3 pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p
              className="text-sm font-semibold text-admin-text truncate hover:text-admin-teal transition-colors cursor-pointer"
              onClick={onClick}
            >
              {album.title}
            </p>
            <p className="text-[10px] mt-0.5" style={{ color: '#94A8BE' }}>{fmt(album.created_at)}</p>
          </div>
          <span className={`${CAT_BADGE[album.category] || 'badge badge-gray'} shrink-0 text-[9px]`}>
            {album.category}
          </span>
        </div>

        {album.description && (
          <p className="text-[11px] mt-1.5 line-clamp-2" style={{ color: '#7A90A8' }}>{album.description}</p>
        )}

        {/* Actions */}
        <div className="flex items-center gap-1 mt-3 pt-2.5 border-t border-admin-border/50">
          <button
            onClick={onClick}
            className="flex-1 flex items-center justify-center gap-1.5 text-[11px] font-medium py-1.5 rounded-lg transition-colors"
            style={{ color: '#4A9FD4' }}
          >
            Open <ChevronRight className="w-3 h-3" />
          </button>
          <button onClick={onEdit} className="btn-ghost p-1.5" title="Edit">
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button onClick={onTogglePublish} className="btn-ghost p-1.5"
                  title={album.is_published ? 'Unpublish' : 'Publish'}>
            {album.is_published
              ? <EyeOff className="w-3.5 h-3.5 text-admin-text/40" />
              : <Eye className="w-3.5 h-3.5 text-admin-green" />}
          </button>
          <button onClick={onDelete} className="btn-ghost p-1.5 text-admin-red/50 hover:text-admin-red hover:bg-admin-red/5" title="Delete">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Page ──────────────────────────────────────────────

export default function GalleryPage() {
  const router = useRouter();
  const { data, loading, error, refetch } = useFetch<Album[]>('/api/v1/cms/admin/gallery/albums/');

  const [showModal,    setShowModal]    = useState(false);
  const [editAlbum,    setEditAlbum]    = useState<Album | null>(null);
  const [catFilter,    setCatFilter]    = useState('');
  const [search,       setSearch]       = useState('');
  const [deletingId,   setDeletingId]   = useState<number | null>(null);

  const albums = (data || []).filter((a) =>
    (!catFilter || a.category === catFilter) &&
    (!search    || a.title.toLowerCase().includes(search.toLowerCase()))
  );

  async function deleteAlbum(album: Album) {
    if (!confirm(`Delete album "${album.title}" and all its photos? This cannot be undone.`)) return;
    setDeletingId(album.id);
    try {
      await api.delete(`/api/v1/cms/admin/gallery/albums/${album.id}/`);
      refetch();
    } finally {
      setDeletingId(null);
    }
  }

  async function togglePublish(album: Album) {
    await api.patch(`/api/v1/cms/admin/gallery/albums/${album.id}/`, { is_published: !album.is_published });
    refetch();
  }

  return (
    <div className="flex flex-col flex-1">
      <Header title="Gallery" subtitle="Manage photo albums" />

      <main className="flex-1 p-6 overflow-y-auto">

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search albums…"
            className="input-field max-w-xs"
          />
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="select-field w-auto"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <div className="flex-1" />
          <span className="text-admin-text/30 text-xs">{albums.length} album{albums.length !== 1 ? 's' : ''}</span>
          <button onClick={refetch} className="btn-ghost p-2" title="Refresh">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => { setEditAlbum(null); setShowModal(true); }}
            className="btn-primary gap-1.5"
          >
            <Plus className="w-4 h-4" /> New Album
          </button>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl text-sm text-admin-red bg-admin-red/5 border border-admin-red/15">
            {error}
          </div>
        )}

        {/* Albums grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="card p-0 overflow-hidden animate-pulse">
                <div className="w-full h-40 bg-admin-border/40 rounded-b-none" />
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-admin-border/40 rounded w-3/4" />
                  <div className="h-2 bg-admin-border/30 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : albums.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg,#E4F0FA,#F0EAF9)' }}>
              <FolderOpen className="w-8 h-8" style={{ color: '#7C9CBF' }} />
            </div>
            <div>
              <p className="font-semibold text-admin-text">No albums yet</p>
              <p className="text-xs mt-1" style={{ color: '#94A8BE' }}>
                Create your first album to start organising photos.
              </p>
            </div>
            <button
              onClick={() => { setEditAlbum(null); setShowModal(true); }}
              className="btn-primary gap-1.5 mt-2"
            >
              <Plus className="w-4 h-4" /> Create Album
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {albums.map((album) => (
              <AlbumCard
                key={album.id}
                album={album}
                onClick={() => router.push(`/cms/gallery/${album.id}`)}
                onEdit={() => { setEditAlbum(album); setShowModal(true); }}
                onDelete={() => deleteAlbum(album)}
                onTogglePublish={() => togglePublish(album)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <AlbumModal
            existing={editAlbum ?? undefined}
            onClose={() => { setShowModal(false); setEditAlbum(null); }}
            onSaved={refetch}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
