"use client";
import React from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-background border-t border-white/5 pt-16 sm:pt-20 pb-10 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-[100%] blur-[120px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12 sm:mb-16">
          <div className="text-center md:text-left">
            <p className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 text-foreground">
              VAJJHA SAI KRISHNA
            </p>
            <p className="text-muted-foreground font-medium text-base sm:text-lg">
              Java Full Stack &amp; AI Application Developer
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="w-12 h-12 sm:w-14 sm:h-14 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full flex items-center justify-center text-foreground transition-all duration-300 hover:-translate-y-1 group shrink-0"
            aria-label="Scroll to top"
          >
            <ArrowUp size={22} className="group-hover:text-primary transition-colors" aria-hidden="true" />
          </button>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8 sm:mb-10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground text-center md:text-left">
          <p suppressHydrationWarning>&copy; {new Date().getFullYear()} Vajjha Sai Krishna. All rights reserved.</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-6">
            <Link href="#about" className="hover:text-foreground transition-colors font-medium">
              About
            </Link>
            <Link href="#projects" className="hover:text-foreground transition-colors font-medium">
              Projects
            </Link>
            <Link href="#resume" className="hover:text-foreground transition-colors font-medium">
              Resume
            </Link>
            <Link href="#contact" className="hover:text-foreground transition-colors font-medium">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
