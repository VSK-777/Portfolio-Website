"use client";
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Database, Terminal, Sparkles, Layout, Download, Mail } from 'lucide-react';
import Link from 'next/link';
import type { MarkdownDocument } from '@/lib/content';

const PRIMARY_TECH = [
  'Java',
  'Spring Boot',
  'Spring Security',
  'Spring Data JPA / Hibernate',
  'REST APIs',
  'React',
  'TypeScript',
  'PostgreSQL',
  'Docker',
  'Generative AI',
];

export function Hero({
  personalInfo,
}: {
  personalInfo: MarkdownDocument<{
    name?: string;
    title?: string;
    tagline?: string;
    availability?: string;
    github?: string;
  }> | null;
}) {
  const prefersReducedMotion = useReducedMotion();
  const data = personalInfo?.data ?? {};
  const name = data.name || 'VAJJHA SAI KRISHNA';
  const title =
    data.title ||
    'B.Tech Computer Science Engineering Student | Java Full Stack & AI Application Developer';
  const tagline =
    data.tagline ||
    'Building secure Java & Spring Boot REST APIs, React & TypeScript interfaces, PostgreSQL-backed systems, and practical Generative AI applications.';
  const availability =
    data.availability || 'Open to Java Full Stack Internships';
  const titleParts = title.split(/\s*\|\s*/);
  const primaryRole = titleParts[0] || 'B.Tech Computer Science Engineering Student';
  const secondaryRole = titleParts.slice(1).join(' · ') || 'Java Full Stack & AI Application Developer';

  return (
    <section
      id="home"
      className="relative min-h-[90vh] lg:min-h-[95vh] py-16 sm:py-20 pt-20 sm:pt-24 flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Noise Overlay for Gradient Banding Fix (desktop only for mobile GPU performance) */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-0 z-0 opacity-30 pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
        }}
      />

      {/* Background Animated Elements - Bolder Glows */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none opacity-80">
        <div className="absolute top-[-10%] left-[10%] w-[320px] h-[320px] blur-[80px] sm:w-[800px] sm:h-[800px] sm:blur-[140px] bg-primary/10 rounded-full" />
        <div className="absolute bottom-[-10%] right-[10%] w-[320px] h-[320px] blur-[80px] sm:w-[800px] sm:h-[800px] sm:blur-[140px] bg-secondary/10 rounded-full" />
      </div>

      <div className="section-container relative z-10 w-full flex flex-col justify-center h-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
          {/* Left Column: Text & CTA */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start text-left lg:col-span-7 xl:col-span-7 w-full lg:pr-2 min-w-0"
          >
            <motion.div
              id="availability-badge"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] text-xs font-semibold tracking-wide mb-7 sm:mb-9 lg:-mt-4 lg:-translate-x-[1px] lg:-translate-y-[13px] hover:bg-white/20 transition-colors relative z-20 max-w-full"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="leading-snug">{availability}</span>
            </motion.div>

            <motion.h1
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-[3.2rem] xl:text-[4rem] font-bold mb-4 sm:mb-5 tracking-tighter leading-[1.08] text-foreground break-words w-full"
            >
              {name}
            </motion.h1>

            <motion.h2
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="text-base md:text-lg xl:text-xl text-blue-400 font-medium mb-5 flex items-start gap-3 tracking-wide"
            >
              <Terminal className="text-blue-400/80 shrink-0 mt-1" size={20} aria-hidden="true" />
              <span className="flex flex-col leading-snug">
                <span>{primaryRole}</span>
                <span>{secondaryRole}</span>
              </span>
            </motion.h2>

            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="text-base md:text-lg mb-6 text-muted-foreground leading-relaxed max-w-2xl font-light"
            >
              {tagline}
            </motion.p>

            {/* Primary Tech Stack */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              aria-label="Primary technologies"
              className="flex flex-wrap gap-2 mb-10 sm:mb-14 w-full"
            >
              {PRIMARY_TECH.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-foreground/85"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Accessible Hero CTA Hierarchy */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center gap-3 relative w-full lg:translate-x-[12px] lg:translate-y-[40px]"
            >
              <Link
                href="#projects"
                className="h-11 sm:h-12 px-5 sm:px-6 bg-primary text-primary-foreground rounded-2xl font-bold hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_12px_40px_rgba(59,130,246,0.35)] text-center inline-flex items-center justify-center gap-2 text-sm md:text-base"
              >
                <Sparkles size={17} aria-hidden="true" /> View Projects
              </Link>
              <a
                href="/portfolio-assets/VSK%20Resume.pdf"
                download="VSK-Resume.pdf"
                className="h-11 sm:h-12 px-5 sm:px-6 glass-panel rounded-2xl font-bold hover:bg-white/10 transition-all duration-300 border border-secondary/35 text-secondary inline-flex items-center justify-center gap-2 text-sm md:text-base"
              >
                <Download size={17} aria-hidden="true" /> Download Resume
              </a>
              <Link
                href="#contact"
                className="h-11 sm:h-12 px-5 sm:px-6 glass-panel rounded-2xl font-bold hover:bg-white/10 transition-all duration-300 border border-white/10 inline-flex items-center justify-center gap-2 text-sm md:text-base text-foreground"
              >
                <Mail size={17} aria-hidden="true" /> Contact Me
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column: Visual Signature (Floating Badges & Code Abstraction) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex relative h-[500px] lg:col-span-5 xl:col-span-5 w-full items-center justify-center lg:-ml-12"
            aria-hidden="true"
          >
            {/* Ambient Ecosystem Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-secondary/10 rounded-full blur-[50px] pointer-events-none z-0" />

            {/* Subtle Orbital Rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-white/[0.04] pointer-events-none z-0" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-white/[0.02] border-dashed pointer-events-none z-0" />

            {/* Center Anchor element (ENGINEER) */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
              transition={prefersReducedMotion ? undefined : { duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-48 h-48 rounded-full flex flex-col items-center justify-center bg-white/[0.02] border border-white/10 shadow-[0_0_40px_rgba(59,130,246,0.1),inset_0_0_20px_rgba(255,255,255,0.02)] z-10 backdrop-blur-md relative"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
              <Code2 size={40} className="text-primary mb-3 relative z-10 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
              <span className="font-bold tracking-widest text-[11px] text-foreground/90 relative z-10 uppercase">
                ENGINEER
              </span>
            </motion.div>

            {/* AI (Top-Left Orbit) */}
            <motion.div
              initial={{ x: -154, y: -183 }}
              animate={prefersReducedMotion ? { x: -154, y: -183 } : { x: -154, y: [-183, -188, -183] }}
              transition={prefersReducedMotion ? undefined : { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
              className="absolute top-1/2 left-1/2 hidden md:flex glass-panel p-3.5 rounded-2xl border-purple-500/20 items-center gap-4 shadow-[0_8px_30px_rgba(0,0,0,0.1)] backdrop-blur-xl hover:border-purple-500/40 hover:bg-white/5 transition-colors duration-300 cursor-default z-20"
              style={{ marginLeft: '-100px', marginTop: '-35px' }}
            >
              <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20 shrink-0">
                <Sparkles size={18} />
              </div>
              <div className="pr-3">
                <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider mb-0.5">AI</div>
                <div className="text-xs font-bold text-foreground">Intelligent Systems</div>
              </div>
            </motion.div>

            {/* Backend Architecture (Middle-Right Orbit) */}
            <motion.div
              initial={{ x: 227, y: -29 }}
              animate={prefersReducedMotion ? { x: 227, y: -29 } : { x: 227, y: [-29, -34, -29] }}
              transition={prefersReducedMotion ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              className="absolute top-1/2 left-1/2 hidden md:flex glass-panel p-3.5 rounded-2xl border-secondary/25 items-center gap-4 shadow-[0_8px_30px_rgba(0,0,0,0.1)] backdrop-blur-xl hover:border-secondary/40 hover:bg-white/5 transition-colors duration-300 cursor-default z-20"
              style={{ marginLeft: '-100px', marginTop: '-35px' }}
            >
              <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20 shrink-0">
                <Database size={18} />
              </div>
              <div className="pr-3">
                <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider mb-0.5">
                  Backend
                </div>
                <div className="text-xs font-bold text-foreground">Architecture</div>
              </div>
            </motion.div>

            {/* Frontend Ecosystems (Bottom-Left Orbit) */}
            <motion.div
              initial={{ x: -67, y: 215 }}
              animate={prefersReducedMotion ? { x: -67, y: 215 } : { x: -67, y: [215, 210, 215] }}
              transition={prefersReducedMotion ? undefined : { duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
              className="absolute top-1/2 left-1/2 hidden md:flex glass-panel p-3.5 rounded-2xl border-primary/25 items-center gap-4 shadow-[0_8px_30px_rgba(0,0,0,0.1)] backdrop-blur-xl hover:border-primary/40 hover:bg-white/5 transition-colors duration-300 cursor-default z-20"
              style={{ marginLeft: '-100px', marginTop: '-35px' }}
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shrink-0">
                <Layout size={18} />
              </div>
              <div className="pr-3">
                <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider mb-0.5">
                  Frontend
                </div>
                <div className="text-xs font-bold text-foreground">User Experiences</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
