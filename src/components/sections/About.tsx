"use client";
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { PremiumMarkdown } from '@/lib/markdown';
import { Code2, Terminal, Quote, ExternalLink } from 'lucide-react';
import { SectionIntro } from '@/components/ui/SectionIntro';
import type { MarkdownDocument, ProfileStats } from '@/lib/content';

const CORE_TECHNOLOGIES = [
  'Java',
  'Spring Boot',
  'Spring Security',
  'Spring Data JPA',
  'React',
  'TypeScript',
  'PostgreSQL',
  'Docker',
  'Spring AI',
];

export function About({
  aboutData,
  stats,
}: {
  aboutData: MarkdownDocument | null;
  stats: ProfileStats;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (!aboutData) return null;

  return (
    <section id="about" className="py-28 lg:py-32 relative">
      <div className="section-container">
        <SectionIntro
          label="About Me"
          title="Engineering Focus"
          subtitle="Building reliable Java backends, responsive React interfaces, and practical AI integrations through consistent fundamentals."
          alignment="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 space-y-6 min-w-0"
          >
            {/* Profile Photo */}
            <div className="glass-panel p-2 rounded-[2rem] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="aspect-[4/5] bg-muted rounded-[1.5rem] overflow-hidden relative border border-white/5">
                <Image
                  src="/portfolio-assets/Profile/profile.jpeg"
                  alt="Vajjha Sai Krishna portrait"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  sizes="(max-width: 1024px) 92vw, 460px"
                />
              </div>
            </div>

            {/* Verified Competitive Programming Cards */}
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 sm:gap-4">
              <a
                href={stats.codechefUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`CodeChef profile (${stats.codechefSolved} problems solved, Rating ${stats.codechefRating})`}
                className="glass-panel p-4 sm:p-5 rounded-2xl flex flex-col justify-between items-center text-center group hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 relative overflow-hidden"
              >
                <Code2 size={26} className="text-primary mb-2 group-hover:scale-110 transition-transform" aria-hidden="true" />
                <span className="text-2xl sm:text-3xl font-bold text-foreground mb-1">{stats.codechefSolved}</span>
                <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-bold mb-1">
                  CodeChef Solved
                </span>
                <span className="text-[11px] text-primary font-semibold">
                  Rating {stats.codechefRating} · {stats.codechefStars} ({stats.codechefDivision})
                </span>
                <span className="text-[10px] text-muted-foreground mt-0.5 mb-2">
                  Peak: {stats.codechefHighestRating}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-primary uppercase tracking-wider">
                  Verify Profile <ExternalLink size={10} aria-hidden="true" />
                </span>
              </a>

              <a
                href={stats.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LeetCode profile (${stats.leetcodeSolved} problems solved)`}
                className="glass-panel p-4 sm:p-5 rounded-2xl flex flex-col justify-between items-center text-center group hover:border-secondary/50 hover:bg-secondary/5 transition-all duration-300 relative overflow-hidden"
              >
                <Terminal size={26} className="text-secondary mb-2 group-hover:scale-110 transition-transform" aria-hidden="true" />
                <span className="text-2xl sm:text-3xl font-bold text-foreground mb-1">{stats.leetcodeSolved}</span>
                <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-bold mb-1">
                  LeetCode Solved
                </span>
                <span className="text-[11px] text-secondary font-semibold mb-2">
                  {stats.leetcodeBreakdown}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-secondary uppercase tracking-wider mt-auto">
                  Verify Profile <ExternalLink size={10} aria-hidden="true" />
                </span>
              </a>
            </div>
            <p className="text-[11px] text-muted-foreground text-center">
              Competitive programming counts verified against live profiles ({stats.verifiedDate}) · {stats.combinedSolved} combined solved
            </p>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5, delay: 0.4 }}
            className="lg:col-span-7 flex flex-col h-full min-w-0"
          >
            <div className="mb-8 sm:mb-10 relative">
              <Quote className="absolute -top-4 -left-4 sm:-left-6 text-primary/20 w-12 h-12 sm:w-16 sm:h-16 rotate-180 -z-10" aria-hidden="true" />
              <p className="text-xl sm:text-2xl md:text-3xl font-medium leading-relaxed tracking-tight">
                &ldquo;I believe lasting software is built by pairing clean backend fundamentals with practical engineering discipline and verifiable results.&rdquo;
              </p>
            </div>

            <div className="glass-panel p-6 sm:p-8 md:p-10 rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-b from-white/5 to-transparent border-white/10">
              <PremiumMarkdown content={aboutData.content} />
            </div>

            <div className="mt-8 sm:mt-10">
              <h3 className="text-sm tracking-widest text-muted-foreground uppercase font-bold mb-5">
                Core Technologies
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {CORE_TECHNOLOGIES.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-background border border-white/10 rounded-full text-sm font-medium hover:border-primary/50 hover:bg-primary/5 transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
