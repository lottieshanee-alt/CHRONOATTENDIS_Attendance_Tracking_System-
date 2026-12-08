'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { BrandMark } from '@/components/brand/brand-mark';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const focusableSelectors =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const menuEl = menuRef.current;
    if (menuEl) {
      const firstFocusable = menuEl.querySelector<HTMLElement>(focusableSelectors);
      firstFocusable?.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && menuEl) {
        const focusables = Array.from(
          menuEl.querySelectorAll<HTMLElement>(focusableSelectors)
        );
        if (focusables.length === 0) return;
        const firstElement = focusables[0];
        const lastElement = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = [
    { href: '#staff', label: 'Workflow' },
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How it works' },
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-240 ease-institutional',
        scrolled
          ? 'h-16 bg-white border-b border-slate-200 shadow-raised'
          : 'h-[72px] bg-white border-b border-slate-100'
      )}
    >
      <Container className="h-full flex items-center justify-between gap-4">
        <Link
          href="/"
          className="min-h-[44px] flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b5820a] rounded-[8px] px-1"
        >
          <BrandMark size="sm" />
          <span className="font-bold text-base tracking-tight text-[#0a1c33]">
            ChronoAttendis
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="min-h-[44px] px-3 inline-flex items-center text-sm font-medium text-slate-700 hover:text-[#0a1c33] link-underline rounded-[8px]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <Button href="/login" variant="primary" size="md">
            Sign in
          </Button>
        </div>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isOpen}
          className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[8px] text-[#0a1c33] hover:bg-slate-100"
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </Container>

      {isOpen && (
        <div
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-white flex flex-col p-6 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2.5">
              <BrandMark size="sm" />
              <span className="font-bold text-base text-[#0a1c33]">
                ChronoAttendis
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                toggleBtnRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[8px] text-[#0a1c33] hover:bg-slate-100"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col gap-2 py-6 flex-1" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="min-h-[48px] px-3 flex items-center text-lg font-medium text-[#0a1c33] hover:bg-slate-50 rounded-[8px]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-slate-200 pb-[max(16px,env(safe-area-inset-bottom))]">
            <Button
              href="/login"
              variant="primary"
              size="lg"
              className="w-full justify-center"
              onClick={() => setIsOpen(false)}
            >
              Sign in
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
