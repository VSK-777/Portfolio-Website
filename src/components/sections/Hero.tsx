"use client";
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Database, Terminal, Sparkles, Layout, Download, Mail, MapPin } from 'lucide-react';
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
    location?: string;
    github?: string;
    linkedin?: string;
  }> | null;
}) {
  const prefersReducedMotion = useReducedMotion();
  const data = personalInfo?.data ?? {};
  const name = data.name || 'VAJJHA SAI KRISHNA';
  const title =
    data.title ||
    'Java Full Stack & AI Application Developer | B.Tech Computer Science Engineering Student';
  const tagline =
    data.tagline ||
    'I build secure, scalable full-stack applications using Java and Spring Boot, develop modern React interfaces, and integrate Generative AI into practical software solutions.';
  const availability =
    data.availability || 'Open to Java Full Stack Internships';
  const location = data.location || 'Mangalagiri, Andhra Pradesh, India';
  const githubUrl = data.github || 'https://github.com/VSK-777';
  const linkedinUrl = data.linkedin || 'https://www.linkedin.com/in/vajjha-sai-krishna';
  const titleParts = title.split(/\s*\|\s*/);
  const primaryRole = titleParts[0] || 'Java Full Stack & AI Application Developer';
  const academicSubtitle =
    titleParts.slice(1).join(' · ') || 'B.Tech Computer Science Engineering Student';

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
              className="inline-flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] text-xs font-semibold tracking-wide mb-5 sm:mb-6 transition-colors relative z-20 max-w-full"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="leading-snug text-foreground">{availability}</span>
            </motion.div>

            <motion.h1
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-[3.25rem] xl:text-[3.85rem] font-bold mb-3.5 sm:mb-4 tracking-tighter leading-[1.08] text-foreground break-words w-full"
            >
              {name}
            </motion.h1>

            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 sm:mb-5 flex items-start gap-3"
            >
              <Terminal className="text-blue-400 shrink-0 mt-1" size={20} aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <p className="text-lg sm:text-xl md:text-[1.35rem] text-blue-400 font-semibold leading-snug tracking-tight">
                  {primaryRole}
                </p>
                <p className="text-sm sm:text-base text-slate-300 font-medium leading-snug">
                  {academicSubtitle}
                </p>
              </div>
            </motion.div>

            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="text-base md:text-[1.0625rem] mb-6 text-slate-300 leading-relaxed max-w-[60ch] font-normal"
            >
              {tagline}
            </motion.p>

            {/* Primary Tech Stack */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              aria-label="Primary technologies"
              className="flex flex-wrap gap-2 mb-7 sm:mb-8 max-w-xl w-full"
            >
              {PRIMARY_TECH.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/15 text-xs font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Accessible Hero CTA Hierarchy */}
            <div className="flex flex-col items-start gap-4 w-full">
              <motion.div
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center gap-3 relative w-full"
              >
                <Link
                  href="#projects"
                  className="h-12 px-6 sm:px-7 bg-primary text-primary-foreground rounded-2xl font-bold hover:bg-blue-500 transition-all duration-300 shadow-[0_8px_28px_rgba(37,99,235,0.4)] hover:shadow-[0_12px_36px_rgba(37,99,235,0.55)] text-center inline-flex items-center justify-center gap-2 text-sm md:text-base"
                >
                  <Sparkles size={17} aria-hidden="true" /> View Projects
                </Link>
                <a
                  href="/portfolio-assets/VSK%20Resume.pdf"
                  download="Vajjha_Sai_Krishna_Resume.pdf"
                  className="h-11 sm:h-12 px-5 bg-white/[0.04] hover:bg-white/[0.09] rounded-2xl font-semibold transition-all duration-300 border border-secondary/40 text-secondary inline-flex items-center justify-center gap-2 text-sm md:text-base"
                >
                  <Download size={17} aria-hidden="true" /> Download Resume
                </a>
                <Link
                  href="#contact"
                  className="h-11 sm:h-12 px-5 bg-white/[0.04] hover:bg-white/[0.09] rounded-2xl font-semibold transition-all duration-300 border border-white/15 inline-flex items-center justify-center gap-2 text-sm md:text-base text-foreground"
                >
                  <Mail size={17} aria-hidden="true" /> Contact Me
                </Link>
              </motion.div>

              <motion.div
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-muted-foreground"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-primary shrink-0" aria-hidden="true" />
                  <span>{location}</span>
                </span>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </motion.div>
            </div>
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
