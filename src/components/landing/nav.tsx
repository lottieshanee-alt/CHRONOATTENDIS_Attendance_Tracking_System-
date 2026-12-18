'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { BrandMark } from '@/components/brand/brand-mark';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useActiveSection } from './use-active-section';
import { useReducedMotion } from './motion/use-reduced-motion';

const NAV_LINKS = [
  { href: '#staff', id: 'staff', headingId: 'staff-heading', label: 'How staff use it' },
  { href: '#features', id: 'features', headingId: 'features-heading', label: 'Features' },
  { href: '#how-it-works', id: 'how-it-works', headingId: 'how-heading', label: 'How it works' },
  { href: '#faq', id: 'faq', headingId: 'faq-heading', label: 'FAQ' },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Nav() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const { activeId: activeSection, setActiveId: setActiveSection } = useActiveSection(SECTION_IDS);

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  // Fixed 64px header: track scroll state & progress via rAF
  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Close mobile menu on resize past md (768px)
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768 && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [isOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsOpen(false));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  // Body scroll lock, focus trap, Escape key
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
      const timer = setTimeout(() => {
        const firstFocusable = menuEl.querySelector<HTMLElement>(focusableSelectors);
        firstFocusable?.focus();
      }, 60);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setIsOpen(false);
          toggleBtnRef.current?.focus();
          return;
        }

        if (e.key === 'Tab') {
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
        clearTimeout(timer);
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const scrollToSection = useCallback(
    (href: string, headingId: string, fromMobile: boolean) => {
      const targetId = href.replace('#', '');
      const target = document.getElementById(targetId);
      if (!target) return;

      setActiveSection(targetId);

      const performScroll = () => {
        if (window.location.hash !== href) {
          window.history.pushState(null, '', href);
        }
        target.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });

        const heading = document.getElementById(headingId) ?? target;
        if (!heading.hasAttribute('tabindex')) {
          heading.setAttribute('tabindex', '-1');
        }
        heading.focus({ preventScroll: true });
      };

      if (fromMobile) {
        setIsOpen(false);
        document.body.style.overflow = '';
        setTimeout(performScroll, reducedMotion ? 0 : 250);
      } else {
        performScroll();
      }
    },
    [reducedMotion, setActiveSection]
  );

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    headingId: string,
    fromMobile: boolean
  ) => {
    if (pathname !== '/') return;
    e.preventDefault();
    scrollToSection(href, headingId, fromMobile);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== '/') return;
    e.preventDefault();
    if (window.location.hash) {
      window.history.replaceState(null, '', '/');
    }
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full h-16 transition-[background-color,border-color,box-shadow] duration-240 ease-institutional',
        scrolled
          ? 'bg-white border-b border-slate-200 shadow-floating'
          : 'bg-white border-b border-slate-100'
      )}
    >
      <Container className="h-full flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={handleLogoClick}
          className="min-h-[44px] flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b5820a] focus-visible:ring-offset-2 rounded-[8px] px-1"
        >
          <BrandMark size="sm" />
          <span className="font-bold text-base tracking-tight text-[#0a1c33]">
            ChronoAttendis
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            const href = pathname === '/' ? link.href : `/${link.href}`;
            return (
              <a
                key={link.href}
                href={href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleAnchorClick(e, link.href, link.headingId, false)}
                className={cn(
                  'relative min-h-[44px] px-3 inline-flex items-center text-sm font-medium rounded-[8px] transition-colors duration-240 ease-institutional',
                  isActive
                    ? 'text-[#0a1c33] font-semibold'
                    : 'text-slate-700 hover:text-[#0a1c33]'
                )}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-3 right-3 bottom-1.5 h-0.5 bg-[#b5820a] origin-left transition-transform duration-240 ease-institutional',
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <Button href="/login" variant="primary" size="md">
            Sign in
          </Button>
        </div>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-drawer"
          className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[8px] text-[#0a1c33] hover:bg-slate-100"
        >
          <span
            className={cn(
              'inline-flex transition-transform duration-240 ease-institutional',
              isOpen && 'rotate-90'
            )}
          >
            {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </span>
        </button>
      </Container>

      {/* Scroll progress bar (hidden under reduced motion) */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#b5820a] origin-left pointer-events-none"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      )}

      {/* Mounted Mobile Menu Drawer for smooth enter/exit transitions */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!isOpen}
        inert={!isOpen ? true : undefined}
        className={cn(
          'fixed inset-0 z-50 md:hidden',
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        {/* Backdrop */}
        <div
          onClick={() => {
            setIsOpen(false);
            toggleBtnRef.current?.focus();
          }}
          className={cn(
            'fixed inset-0 bg-[#061220]/55 transition-opacity duration-240 ease-institutional',
            isOpen ? 'opacity-100' : 'opacity-0'
          )}
          aria-hidden="true"
        />

        {/* Slide-in Panel */}
        <div
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={cn(
            'fixed inset-y-0 right-0 w-full max-w-sm bg-white flex flex-col p-6 shadow-floating transition-transform duration-400 ease-institutional',
            isOpen ? 'translate-x-0' : 'translate-x-full'
          )}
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
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeSection === link.id;
              const href = pathname === '/' ? link.href : `/${link.href}`;
              return (
                <a
                  key={link.href}
                  href={href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleAnchorClick(e, link.href, link.headingId, true)}
                  style={{
                    transitionDelay: isOpen && !reducedMotion ? `${idx * 40}ms` : '0ms',
                  }}
                  className={cn(
                    'min-h-[48px] px-3 flex items-center justify-between text-lg font-medium rounded-[8px] transition-[opacity,transform,background-color] duration-240 ease-institutional',
                    isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-3',
                    isActive
                      ? 'bg-[#f1f6fc] text-[#0a1c33] font-semibold border-l-4 border-[#b5820a]'
                      : 'text-[#0a1c33] hover:bg-slate-50'
                  )}
                >
                  <span>{link.label}</span>
                </a>
              );
            })}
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
      </div>
    </header>
  );
}
