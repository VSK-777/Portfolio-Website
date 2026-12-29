"use client";
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import Link from 'next/link';
import type { MarkdownDocument } from '@/lib/content';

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
      className="relative min-h-[92vh] lg:min-h-screen pt-24 sm:pt-28 pb-10 lg:pb-0 flex items-center lg:items-end justify-center overflow-hidden bg-background"
    >
      {/* Subtle Ambient Radial Glows */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-24 left-[8%] w-[340px] h-[340px] sm:w-[640px] sm:h-[640px] bg-blue-600/12 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-[8%] w-[360px] h-[360px] sm:w-[680px] sm:h-[680px] bg-cyan-500/10 rounded-full blur-[130px]" />
      </div>

      {/* Giant PORTFOLIO Watermark Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-[9%] sm:top-[8.5%] lg:top-[9%] z-0 flex justify-center px-2 overflow-hidden opacity-80 lg:opacity-100"
      >
        <span
          className="font-normal uppercase tracking-normal leading-[0.86] text-center whitespace-nowrap bg-gradient-to-b from-cyan-300/40 via-blue-500/28 to-blue-950/5 bg-clip-text text-transparent"
          style={{
            fontFamily: 'var(--font-display), sans-serif',
            fontSize: 'clamp(4.75rem, 17.8vw, 18.5rem)',
          }}
        >
          PORTFOLIO
        </span>
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center lg:items-end">
          {/* Left Column: Intro, Display Name, Role & CTAs */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
            }
            className="flex flex-col items-start text-left lg:col-span-7 w-full lg:pb-14 xl:pb-16 min-w-0"
          >
            {/* Handwritten Greeting */}
            <p
              className="text-2xl sm:text-3xl md:text-[2rem] text-white font-semibold leading-none mb-1.5 sm:mb-2 -rotate-1 origin-left"
              style={{ fontFamily: 'var(--font-script), cursive' }}
            >
              Hi I am
            </p>

            {/* Bold Gradient Display Name */}
            <h1
              className="uppercase tracking-[0.01em] leading-[0.95] mb-4 sm:mb-5 bg-gradient-to-b from-cyan-300 via-blue-400 to-blue-600 bg-clip-text text-transparent break-words w-full"
              style={{
                fontFamily: 'var(--font-display), sans-serif',
                fontSize: 'clamp(3rem, 6.2vw, 5.1rem)',
              }}
            >
              {name}
            </h1>

            {/* Role & Academic Line */}
            <p className="text-base sm:text-lg md:text-xl font-bold text-white tracking-tight leading-snug mb-1">
              {primaryRole}
            </p>
            <p className="text-xs sm:text-sm font-medium text-cyan-300/85 mb-4 sm:mb-5">
              {academicSubtitle}
            </p>

            {/* Concise Recruiter Bio */}
            <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-[54ch] mb-7 sm:mb-8">
              {tagline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-7 w-full">
              <Link
                href="#projects"
                className="h-11 sm:h-12 px-6 sm:px-7 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 shadow-[0_8px_28px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_34px_rgba(6,182,212,0.5)] inline-flex items-center justify-center gap-2"
              >
                <span>Explore My Work</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>

              <a
                href="/portfolio-assets/VSK%20Resume.pdf"
                download="Vajjha_Sai_Krishna_Resume.pdf"
                className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl font-semibold text-sm sm:text-base text-slate-100 bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 hover:border-cyan-400/50 transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <Link
                href="#contact"
                className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl font-semibold text-sm sm:text-base text-slate-200 bg-transparent hover:bg-white/[0.06] border border-white/15 hover:border-white/30 transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Social Icons & Location */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400">
              <div className="flex items-center gap-2.5">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/15 hover:border-cyan-400/60 hover:text-white flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/15 hover:border-cyan-400/60 hover:text-white flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href="mailto:vajjhasaikrishna@gmail.com"
                  aria-label="Send email"
                  className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/15 hover:border-cyan-400/60 hover:text-white flex items-center justify-center transition-colors"
                >
                  <Mail size={16} aria-hidden="true" />
                </a>
              </div>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-cyan-400 shrink-0" aria-hidden="true" />
                <span>{location}</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Portrait Cutout + Floating Pill Badge */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }
            }
            className="relative lg:col-span-5 flex items-end justify-center lg:justify-end w-full pt-4 lg:pt-0"
          >
            {/* Wide Soft Studio Backlight (no harsh circular blob) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] rounded-full opacity-45"
              style={{
                background:
                  'radial-gradient(circle at 50% 55%, rgba(29, 78, 216, 0.36) 0%, rgba(15, 52, 130, 0.18) 42%, transparent 72%)',
              }}
            />

            {/* Portrait Image grounded at Hero bottom with tight electric-blue silhouette rim */}
            <div
              className="relative z-10 w-[290px] sm:w-[380px] md:w-[420px] lg:w-[470px] xl:w-[510px] max-w-full flex items-end justify-center"
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 93%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, black 0%, black 93%, transparent 100%)',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/portfolio-assets/Profile/profile-cutout.png"
                alt="Vajjha Sai Krishna — Java Full Stack & AI Application Developer"
                width={1024}
                height={1024}
                fetchPriority="high"
                className="w-full h-auto object-contain object-bottom select-none"
                style={{
                  filter:
                    'drop-shadow(0 0 1.5px rgba(96, 165, 250, 0.54)) drop-shadow(0 0 5px rgba(37, 99, 235, 0.42)) drop-shadow(0 0 12px rgba(37, 99, 235, 0.23))',
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
