"use client";
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionIntroProps {
  label: string;
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
}

export function SectionIntro({ label, title, subtitle, alignment = 'center' }: SectionIntroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5 }}
      className={`mb-12 sm:mb-16 lg:mb-24 flex flex-col ${alignment === 'center' ? 'items-center text-center' : 'items-start text-left'} max-w-5xl ${alignment === 'center' ? 'mx-auto' : ''}`}
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-[0.2em] uppercase mb-5 sm:mb-6 border border-primary/20">
        {label}
      </div>

      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-5 sm:mb-6 tracking-tight leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className={`text-muted-foreground text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl ${alignment === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
