'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, FileText, BookOpen, Briefcase, UserCog,
  GraduationCap, Image, Users, BarChart2, X,
} from 'lucide-react';

const ACTIONS = [
  { label: 'Add Blog Post',   href: '/cms/blog',         icon: FileText,      color: '#4A9FD4', bg: '#E4F0FA' },
  { label: 'Add Course',      href: '/cms/courses',      icon: BookOpen,      color: '#7C5CBF', bg: '#F0EAF9' },
  { label: 'Add Job Listing', href: '/cms/jobs',         icon: Briefcase,     color: '#7C5CBF', bg: '#F0EAF9' },
  { label: 'Add Trainer',     href: '/academy/trainers', icon: UserCog,       color: '#5AB86A', bg: '#E8F5EC' },
  { label: 'Add Alumni',      href: '/academy/alumni',   icon: GraduationCap, color: '#F0A428', bg: '#FEF3DC' },
  { label: 'Upload Gallery',  href: '/cms/gallery',      icon: Image,         color: '#F07030', bg: '#FEF0E4' },
  { label: 'Add Team Member', href: '/cms/team',         icon: Users,         color: '#D85C50', bg: '#FDECEA' },
  { label: 'View Analytics',  href: '/analytics',        icon: BarChart2,     color: '#4A9FD4', bg: '#E4F0FA' },
];

export default function QuickActionsFAB() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">

      {/* Action items — staggered upward */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="flex flex-col items-end gap-2 mb-1"
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {[...ACTIONS].reverse().map((action, i) => {
              const Icon = action.icon;
              const delay = (ACTIONS.length - 1 - i) * 0.045;
              return (
                <motion.div
                  key={action.href}
                  variants={{
                    hidden:  { opacity: 0, x: 20, scale: 0.85 },
                    visible: { opacity: 1, x: 0,  scale: 1     },
                  }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28, delay }}
                >
                  <Link
                    href={action.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 pl-3 pr-4 py-2.5 rounded-2xl shadow-md
                               transition-transform duration-150 hover:scale-105 active:scale-95"
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #DDE8F5',
                      boxShadow: '0 4px 16px rgba(26,45,66,0.10)',
                      minWidth: '180px',
                    }}
                  >
                    <div
                      className="w-7 h-7 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: action.bg }}
                    >
                      <Icon className="w-3.5 h-3.5" style={{ color: action.color }} />
                    </div>
                    <span className="text-sm font-medium" style={{ color: '#1A2D42' }}>
                      {action.label}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg
                   transition-shadow duration-200 hover:shadow-xl"
        style={{
          background: open
            ? 'linear-gradient(135deg, #D85C50, #F0A428)'
            : 'linear-gradient(135deg, #4A9FD4, #5AB86A)',
          boxShadow: open
            ? '0 8px 28px rgba(216,92,80,0.40)'
            : '0 8px 28px rgba(74,159,212,0.40)',
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        animate={{ rotate: open ? 45 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        aria-label="Quick actions"
      >
        {open
          ? <X     className="w-6 h-6" style={{ color: '#fff' }} />
          : <Zap   className="w-6 h-6" style={{ color: '#fff' }} />
        }
      </motion.button>

      {/* Label below button */}
      <AnimatePresence>
        {!open && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="text-[10px] font-semibold uppercase tracking-wider"
            style={{ color: '#94A8BE' }}
          >
            Quick
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
