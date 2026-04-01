'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Home',        href: '/' },
  { label: 'All Courses', href: '/courses' },
  { label: 'About',       href: '/about' },
  { label: 'Our Trainers',href: '/trainers' },
  { label: 'Alumni',      href: '/alumni' },
  { label: 'Internship',  href: '/internship' },
  { label: 'Articles',    href: '/articles' },
  { label: 'Contact',     href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const pathname                = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className={cn(
      'sticky top-0 z-50 transition-all duration-300',
      scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-academy-border'
        : 'bg-white border-b border-academy-border',
    )}>
      <nav className="container-site flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span className="text-xl font-display font-black text-academy-text tracking-tight group-hover:text-academy-blue transition-colors">
            MOSAIQUE
          </span>
          <span className="text-xs font-bold tracking-[0.3em] text-academy-blue uppercase">
            ACADEMY
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-all relative',
                  pathname === link.href
                    ? 'text-academy-blue bg-academy-blue/8'
                    : 'text-academy-muted hover:text-academy-text hover:bg-academy-section',
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-academy-blue rounded-full"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:block">
          <Link href="/enroll" className="btn-teal text-sm py-2">
            ENROLL NOW
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-academy-muted p-2 hover:text-academy-blue transition-colors"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-academy-border bg-white"
          >
            <div className="container-site py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    pathname === link.href
                      ? 'text-academy-blue bg-academy-blue/8'
                      : 'text-academy-muted hover:text-academy-text hover:bg-academy-section',
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/enroll" className="btn-teal mt-2 justify-center">ENROLL NOW</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
