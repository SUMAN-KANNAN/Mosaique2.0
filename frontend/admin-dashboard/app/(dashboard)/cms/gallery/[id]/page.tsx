'use client';

import { useCallback, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/layout/Header';
import { useFetch } from '@/lib/hooks';
import { api } from '@/lib/api';
import {
  ArrowLeft, Upload, Trash2, ImageIcon, X, CheckCircle2,
  AlertCircle, RefreshCw, ZoomIn, ChevronLeft, ChevronRight,
} from 'lucide-react';

// ─── Types ──────────────────────────────────────────────────

interface GalleryImage {
  id:         number;
  album:      number;
  image_url:  string | null;
  image_key:  string;
  caption:    string;
  order:      number;
  created_at: string;
}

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
}

interface UploadItem {
  file:     File;
  preview:  string;
  progress: 'idle' | 'uploading' | 'done' | 'error';
  caption:  string;
  error?:   string;
}

// ─── Lightbox ───────────────────────────────────────────────

function Lightbox({
  images, index, onClose,
}: {
  images: GalleryImage[]; index: number; onClose: () => void;
}) {
  const [cur, setCur] = useState(index);
  const img = images[cur];

  function prev() { setCur((c) => (c - 1 + images.length) % images.length); }
  function next() { setCur((c) => (c + 1) % images.length); }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(5,12,22,0.92)' }}
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 p-2 rounded-full"
        style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}
        onClick={onClose}
      >
        <X className="w-5 h-5" />
      </button>

      {images.length > 1 && (
        <>
          <button
            className="absolute left-4 p-3 rounded-full"
            style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}
            onClick={(e) => { e.stopPropagation(); prev(); }}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            className="absolute right-4 p-3 rounded-full"
            style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}
            onClick={(e) => { e.stopPropagation(); next(); }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div className="max-w-4xl max-h-[85vh] flex flex-col items-center gap-3 px-16"
           onClick={(e) => e.stopPropagation()}>
        {img.image_url && (
          <img
            src={img.image_url}
            alt={img.caption || ''}
            className="max-h-[78vh] max-w-full rounded-xl object-contain"
            style={{ boxShadow: '0 8px 48px rgba(0,0,0,0.6)' }}
          />
        )}
        {img.caption && (
          <p className="text-sm text-white/70 text-center">{img.caption}</p>
        )}
        <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.3)' }}>
          {cur + 1} / {images.length}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Upload Drop Zone ────────────────────────────────────────

function UploadPanel({
  albumId, onUploaded, onClose,
}: {
  albumId: number; onUploaded: () => void; onClose: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<UploadItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(false);

  function addFiles(files: FileList | File[]) {
    const arr = Array.from(files).filter((f) => f.type.startsWith('image/'));
    setItems((prev) => [
      ...prev,
      ...arr.map((f) => ({
        file:     f,
        preview:  URL.createObjectURL(f),
        progress: 'idle' as const,
        caption:  '',
      })),
    ]);
  }

  function removeItem(i: number) {
    setItems((prev) => prev.filter((_, idx) => idx !== i));
  }

  function updateCaption(i: number, caption: string) {
    setItems((prev) => prev.map((it, idx) => idx === i ? { ...it, caption } : it));
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    addFiles(e.dataTransfer.files);
  }

  async function uploadAll() {
    if (!items.length) return;
    setUploading(true);

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (it.progress === 'done') continue;

      setItems((prev) => prev.map((x, idx) => idx === i ? { ...x, progress: 'uploading' } : x));

      try {
        // 1. Get presigned URL
        const { data: presign } = await api.post('/api/v1/cms/admin/gallery/presign/', {
          filename:     it.file.name,
          content_type: it.file.type,
        });

        // 2. Upload to S3 directly
        await fetch(presign.upload_url, {
          method:  'PUT',
          body:    it.file,
          headers: { 'Content-Type': it.file.type },
        });

        // 3. Confirm with backend
        await api.post(`/api/v1/cms/admin/gallery/albums/${albumId}/images/`, {
          image_key: presign.key,
          caption:   it.caption,
        });

        setItems((prev) => prev.map((x, idx) => idx === i ? { ...x, progress: 'done' } : x));
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Upload failed';
        setItems((prev) => prev.map((x, idx) => idx === i ? { ...x, progress: 'error', error: message } : x));
      }
    }

    setUploading(false);
    setDone(true);
    onUploaded();
  }

  const allDone = items.length > 0 && items.every((it) => it.progress === 'done');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="card mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-admin-text font-semibold text-sm">Upload Photos</h3>
        <button onClick={onClose} className="btn-ghost p-1.5"><X className="w-4 h-4" /></button>
      </div>

      {/* Drop zone */}
      <div
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center gap-3 cursor-pointer transition-colors mb-4"
        style={{ borderColor: '#CBD8E8', background: '#F8FAFC' }}
      >
        <div className="w-12 h-12 rounded-xl flex items-center justify-center"
             style={{ background: 'linear-gradient(135deg,#E4F0FA,#F0EAF9)' }}>
          <Upload className="w-6 h-6" style={{ color: '#4A9FD4' }} />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-admin-text">Drop photos here or click to browse</p>
          <p className="text-xs mt-0.5" style={{ color: '#94A8BE' }}>JPG, PNG, WebP — multiple files supported</p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && addFiles(e.target.files)}
        />
      </div>

      {/* Selected files */}
      {items.length > 0 && (
        <div className="space-y-2 mb-4 max-h-72 overflow-y-auto pr-1">
          {items.map((it, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-admin-border">
              <img src={it.preview} alt="" className="w-12 h-12 object-cover rounded-lg shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-admin-text truncate">{it.file.name}</p>
                <input
                  value={it.caption}
                  onChange={(e) => updateCaption(i, e.target.value)}
                  placeholder="Caption (optional)"
                  className="input-field text-[11px] py-1 mt-1 w-full"
                  disabled={it.progress === 'uploading' || it.progress === 'done'}
                />
              </div>
              <div className="shrink-0">
                {it.progress === 'idle'      && <button onClick={() => removeItem(i)} className="btn-ghost p-1"><X className="w-3.5 h-3.5" /></button>}
                {it.progress === 'uploading' && <div className="w-5 h-5 border-2 border-admin-teal border-t-transparent rounded-full animate-spin" />}
                {it.progress === 'done'      && <CheckCircle2 className="w-5 h-5 text-admin-green" />}
                {it.progress === 'error'     && (
                  <div title={it.error}><AlertCircle className="w-5 h-5 text-admin-red" /></div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-3">
        <button onClick={onClose} className="btn-ghost flex-1">
          {allDone ? 'Close' : 'Cancel'}
        </button>
        {!allDone && (
          <button
            onClick={uploadAll}
            disabled={uploading || !items.length}
            className="btn-primary flex-1 gap-2"
          >
            {uploading
              ? <><div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Uploading…</>
              : <><Upload className="w-4 h-4" /> Upload {items.length || ''} Photo{items.length !== 1 ? 's' : ''}</>}
          </button>
        )}
      </div>
    </motion.div>
  );
}

// ─── Main Page ──────────────────────────────────────────────

export default function AlbumDetailPage() {
  const params = useParams<{ id: string }>();
  const albumId = Number(params.id);
  const router  = useRouter();

  const { data: album,  loading: aLoading, refetch: refetchAlbum } =
    useFetch<Album>(`/api/v1/cms/admin/gallery/albums/${albumId}/`);

  const { data: images, loading: iLoading, refetch: refetchImages } =
    useFetch<GalleryImage[]>(`/api/v1/cms/admin/gallery/albums/${albumId}/images/`);

  const [showUpload,  setShowUpload]  = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [selected,    setSelected]    = useState<Set<number>>(new Set());
  const [deleting,    setDeleting]    = useState(false);

  const refetch = useCallback(() => { refetchAlbum(); refetchImages(); }, [refetchAlbum, refetchImages]);

  function toggleSelect(id: number) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  async function deleteSelected() {
    if (!selected.size) return;
    if (!confirm(`Delete ${selected.size} photo${selected.size !== 1 ? 's' : ''}?`)) return;
    setDeleting(true);
    try {
      await Promise.all(
        Array.from(selected).map((id) => api.delete(`/api/v1/cms/admin/gallery/images/${id}/`))
      );
      setSelected(new Set());
      refetch();
    } finally {
      setDeleting(false);
    }
  }

  async function deleteSingle(id: number) {
    if (!confirm('Delete this photo?')) return;
    await api.delete(`/api/v1/cms/admin/gallery/images/${id}/`);
    refetch();
  }

  async function setCover(img: GalleryImage) {
    await api.patch(`/api/v1/cms/admin/gallery/albums/${albumId}/`, { cover_key: img.image_key });
    refetchAlbum();
  }

  const loading = aLoading || iLoading;
  const imgs    = images || [];

  return (
    <div className="flex flex-col flex-1">
      <Header
        title={album?.title ?? 'Album'}
        subtitle={album ? `${album.category} · ${album.photo_count ?? imgs.length} photos` : 'Loading…'}
      />

      <main className="flex-1 p-6 overflow-y-auto">

        {/* Top bar */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <button
            onClick={() => router.push('/cms/gallery')}
            className="btn-ghost gap-1.5 text-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Albums
          </button>
          <div className="flex-1" />
          {selected.size > 0 && (
            <button
              onClick={deleteSelected}
              disabled={deleting}
              className="btn-ghost gap-1.5 text-admin-red text-sm border-admin-red/20 hover:bg-admin-red/5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete {selected.size} selected
            </button>
          )}
          <button onClick={refetch} className="btn-ghost p-2" title="Refresh">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowUpload((v) => !v)}
            className="btn-primary gap-1.5"
          >
            <Upload className="w-4 h-4" /> Upload Photos
          </button>
        </div>

        {/* Upload panel */}
        <AnimatePresence>
          {showUpload && (
            <UploadPanel
              albumId={albumId}
              onUploaded={refetch}
              onClose={() => setShowUpload(false)}
            />
          )}
        </AnimatePresence>

        {/* Photo grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="aspect-square bg-admin-border/30 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : imgs.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg,#E4F0FA,#F0EAF9)' }}>
              <ImageIcon className="w-8 h-8" style={{ color: '#7C9CBF' }} />
            </div>
            <div>
              <p className="font-semibold text-admin-text">No photos yet</p>
              <p className="text-xs mt-1" style={{ color: '#94A8BE' }}>Upload photos to this album.</p>
            </div>
            <button onClick={() => setShowUpload(true)} className="btn-primary gap-1.5 mt-2">
              <Upload className="w-4 h-4" /> Upload Photos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {imgs.map((img, idx) => {
              const sel = selected.has(img.id);
              return (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, delay: idx * 0.02 }}
                  className="relative aspect-square rounded-xl overflow-hidden group"
                  style={{
                    outline: sel ? '2.5px solid #4A9FD4' : 'none',
                    outlineOffset: '2px',
                  }}
                >
                  {img.image_url ? (
                    <img
                      src={img.image_url}
                      alt={img.caption}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-admin-border/30 flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 text-admin-text/20" />
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                       style={{ background: 'linear-gradient(to top, rgba(10,20,35,0.7) 0%, transparent 50%)' }}>
                    <div className="absolute bottom-2 left-2 right-2 flex items-center gap-1.5">
                      <button
                        onClick={() => setLightboxIdx(idx)}
                        className="p-1.5 rounded-lg transition-colors"
                        style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}
                        title="View"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setCover(img)}
                        className="flex-1 text-[9px] font-bold py-1 rounded-lg transition-colors"
                        style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}
                        title="Set as album cover"
                      >
                        Set Cover
                      </button>
                      <button
                        onClick={() => deleteSingle(img.id)}
                        className="p-1.5 rounded-lg transition-colors"
                        style={{ background: 'rgba(216,92,80,0.5)', color: '#fff' }}
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Select checkbox */}
                  <button
                    onClick={() => toggleSelect(img.id)}
                    className="absolute top-2 left-2 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all"
                    style={{
                      background:   sel ? '#4A9FD4' : 'rgba(255,255,255,0.85)',
                      borderColor:  sel ? '#4A9FD4' : 'rgba(200,215,230,0.8)',
                    }}
                  >
                    {sel && <span style={{ color: '#fff', fontSize: 10, fontWeight: 900 }}>✓</span>}
                  </button>

                  {/* Cover indicator */}
                  {album?.cover_key && img.image_key === album.cover_key && (
                    <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-md text-[8px] font-bold"
                         style={{ background: '#F0A428', color: '#fff' }}>
                      Cover
                    </div>
                  )}

                  {img.caption && (
                    <div className="absolute bottom-0 left-0 right-0 px-2 py-1 text-[10px] text-white/90 truncate"
                         style={{ background: 'linear-gradient(to top, rgba(10,20,35,0.7), transparent)' }}>
                      {img.caption}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox
            images={imgs}
            index={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
