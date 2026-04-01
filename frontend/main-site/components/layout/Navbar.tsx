'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Language Training', href: '/services#language' },
      { label: 'IT Staffing',       href: '/services#staffing' },
      { label: 'Tech Consulting',   href: '/services#consulting' },
      { label: 'Digital Solutions', href: '/services#digital' },
    ],
  },
  { label: 'Academy',        href: 'http://localhost:3001', external: true },
  { label: 'R&D',            href: '/rnd' },
  { label: 'Blog',           href: '/blog' },
  { label: 'Careers',        href: '/career' },
  { label: 'Partner With Us',href: '/partner' },
  { label: 'Contact',        href: '/contact' },
];

export default function Navbar() {
  const [scrolled,         setScrolled]         = useState(false);
  const [mobileOpen,       setMobileOpen]       = useState(false);
  const [activeDropdown,   setActiveDropdown]   = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-brand-border shadow-card'
          : 'bg-white/80 backdrop-blur-sm',
      )}
    >
      <nav className="container-site flex items-center justify-between h-16 lg:h-[4.5rem]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-2xl font-display font-bold">
            <span className="mosaic-gradient-text">Mosaique</span>
            <span className="text-brand-coral">.</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="relative">
              {link.children ? (
                <button
                  className={cn(
                    'flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    pathname.startsWith(link.href)
                      ? 'text-brand-red bg-brand-red/8'
                      : 'text-brand-muted hover:text-brand-text hover:bg-brand-border/60',
                  )}
                  onMouseEnter={() => setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {link.label}
                  <ChevronDown className="w-3 h-3" />
                </button>
              ) : link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors text-brand-blue hover:text-white hover:bg-brand-blue"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  href={link.href}
                  className={cn(
                    'flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    pathname === link.href
                      ? 'text-brand-red bg-brand-red/8'
                      : 'text-brand-muted hover:text-brand-text hover:bg-brand-border/60',
                  )}
                >
                  {link.label}
                </Link>
              )}

              {/* Dropdown */}
              {link.children && (
                <AnimatePresence>
                  {activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1 w-52 bg-white border border-brand-border rounded-xl shadow-card-hover overflow-hidden"
                      onMouseEnter={() => setActiveDropdown(link.label)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-3 text-sm text-brand-muted hover:text-brand-red hover:bg-brand-red/5 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/contact" className="btn-primary text-sm py-2.5 px-5">
            Get Started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-brand-text"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-brand-border overflow-hidden"
          >
            <div className="container-site py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <div key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-brand-blue hover:bg-brand-blue/10"
                    >
                      {link.label}
                    </a>
                  ) : (
                  <Link
                    href={link.href}
                    className={cn(
                      'block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                      pathname === link.href
                        ? 'text-brand-red bg-brand-red/8'
                        : 'text-brand-muted hover:text-brand-text hover:bg-brand-border/50',
                    )}
                  >
                    {link.label}
                  </Link>
                  )}
                  {link.children?.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block pl-6 pr-3 py-2 text-sm text-brand-subtle hover:text-brand-red transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ))}
              <div className="pt-2 border-t border-brand-border mt-2">
                <Link href="/contact" className="btn-primary text-sm w-full justify-center">
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
