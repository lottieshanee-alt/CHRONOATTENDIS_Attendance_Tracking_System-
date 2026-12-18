import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { BrandMark } from '@/components/brand/brand-mark';

export function Footer() {
  return (
    <footer className="bg-[#0a1c33] text-slate-300 border-t border-[#143765]">
      <div className="py-8 md:py-16">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center gap-3">
                <BrandMark size="sm" />
                <span className="font-bold text-white text-base tracking-wide">
                  ChronoAttendis
                </span>
              </div>
              <p className="text-[15px] text-slate-300 max-w-[34ch]">
                Barcode attendance tracking for John B. Lacson Colleges Foundation, Bacolod.
              </p>
              <p className="text-sm text-slate-300">
                Alijis Road, Bacolod City, Negros Occidental
              </p>
              <p className="text-sm text-slate-300">
                Hours: Mon–Fri, 7:30 AM – 5:00 PM PHT
              </p>
            </div>

            <div className="lg:col-span-3 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-2">
                Product
              </h3>
              <ul className="space-y-2 text-[15px]">
                <li>
                  <a href="#staff" className="min-h-[44px] inline-flex items-center hover:text-white">
                    How staff use it
                  </a>
                </li>
                <li>
                  <a href="#features" className="min-h-[44px] inline-flex items-center hover:text-white">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="min-h-[44px] inline-flex items-center hover:text-white">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#faq" className="min-w-[44px] min-h-[44px] inline-flex items-center hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <Link href="/login" className="min-h-[44px] inline-flex items-center hover:text-white">
                    Station sign in
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-2">
                Legal
              </h3>
              <ul className="space-y-2 text-[15px]">
                <li>
                  <Link href="/about" className="min-h-[44px] inline-flex items-center hover:text-white">
                    About ChronoAttendis
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="min-h-[44px] inline-flex items-center hover:text-white">
                    Data privacy policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="min-h-[44px] inline-flex items-center hover:text-white">
                    Terms of service
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-2">
                Contact
              </h3>
              <p className="text-[15px] text-slate-300">
                Registrar &amp; MIS Office
              </p>
              <p className="text-sm text-slate-300">
                Ground Floor Admin Building, JBLCF-Bacolod Campus
              </p>
              <p className="text-sm text-slate-300">
                Visit in person for terminal credentials or ID barcode re-issuance.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#143765] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-300 gap-3">
            <span>
              © 2026 John B. Lacson Colleges Foundation, Bacolod.
            </span>
            <span className="font-mono">
              ChronoAttendis • PHT UTC+8
            </span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
