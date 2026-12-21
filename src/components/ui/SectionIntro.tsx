import React from 'react';
import { motion } from 'framer-motion';

interface SectionIntroProps {
  label: string;
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
}

export function SectionIntro({ label, title, subtitle, alignment = 'center' }: SectionIntroProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-24 flex flex-col ${alignment === 'center' ? 'items-center text-center' : 'items-start text-left'} max-w-5xl ${alignment === 'center' ? 'mx-auto' : ''}`}
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-[0.2em] uppercase mb-6 border border-primary/20">
        {label}
      </div>
      
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight leading-tight">
        {title}
      </h2>
      
      {subtitle && (
        <p className={`text-muted-foreground text-lg md:text-xl leading-relaxed max-w-3xl ${alignment === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
