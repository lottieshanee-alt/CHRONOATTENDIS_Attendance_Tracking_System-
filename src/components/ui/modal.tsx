'use client';

import React, { useEffect, useRef, useId, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  variant?: 'dialog' | 'drawer';
  showCloseButton?: boolean;
  closeOnBackdropClick?: boolean;
  className?: string;
  footer?: React.ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  maxWidth = '2xl',
  variant = 'dialog',
  showCloseButton = true,
  closeOnBackdropClick = true,
  className,
  footer,
}: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '3xl': 'max-w-3xl',
    '4xl': 'max-w-4xl',
  }[maxWidth];

  // Save previous active element on open and restore on close
  useEffect(() => {
    if (isOpen) {
      previousActiveElementRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';

      // Focus first focusable element or modal container
      const timer = setTimeout(() => {
        if (!modalRef.current) return;
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length > 0) {
          focusable[0].focus();
        } else {
          modalRef.current.focus();
        }
      }, 50);

      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
        if (previousActiveElementRef.current && typeof previousActiveElementRef.current.focus === 'function') {
          previousActiveElementRef.current.focus();
        }
      };
    }
  }, [isOpen]);

  // Handle Escape key and Tab focus trapping
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        if (!modalRef.current) return;
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null); // visible elements only

        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !modalRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !modalRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    },
    [onClose]
  );

  if (!isOpen) return null;

  const isDrawer = variant === 'drawer';

  const content = (
    <div
      className={cn(
        'fixed inset-0 z-50 flex bg-slate-900/60',
        isDrawer
          ? 'justify-end items-stretch p-0'
          : 'items-end sm:items-center justify-center p-0 sm:p-4'
      )}
      onClick={(e) => {
        if (closeOnBackdropClick && e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        onFocus={(e) => {
          const target = e.target as HTMLElement;
          if (
            typeof window !== 'undefined' &&
            window.innerWidth < 640 &&
            (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')
          ) {
            target.scrollIntoView({ block: 'center', behavior: 'smooth' });
          }
        }}
        className={cn(
          'bg-white border border-slate-300 shadow-2xl w-full overflow-hidden flex flex-col focus:outline-none overscroll-contain',
          isDrawer
            ? 'h-dvh max-w-md rounded-none sm:rounded-l-[12px] border-l'
            : 'rounded-t-[20px] sm:rounded-[12px] max-h-[calc(100dvh-16px)] sm:max-h-[90dvh] max-lg:landscape:h-dvh max-lg:landscape:max-h-dvh max-lg:landscape:rounded-none',
          !isDrawer && maxWidthClasses,
          className
        )}
      >
        {/* Sticky Modal Header */}
        <div className="bg-[#0A1C33] text-white px-4 py-3 sm:p-4 flex items-center justify-between gap-3 border-b border-[#143765] shrink-0">
          <div className="min-w-0">
            <h2 id={titleId} className="text-base font-bold tracking-tight text-white truncate">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="text-xs text-slate-300 mt-0.5 line-clamp-2">
                {description}
              </p>
            )}
          </div>

          {showCloseButton && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[8px] text-slate-300 hover:text-white hover:bg-[#143765] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DEB033]"
            >
              <X size={20} aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 overscroll-contain">{children}</div>

        {/* Sticky Footer with Safe-Area Padding */}
        {footer && (
          <div className="px-4 pt-3 pb-[max(16px,env(safe-area-inset-bottom))] sm:p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-end gap-2 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  // Render to document.body when mounted in browser
  if (typeof document === 'undefined') return null;
  return createPortal(content, document.body);
}

