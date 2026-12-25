"use client";
import React, { useState, useMemo, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { AchievementCard } from '../ui/AchievementCard';
import { LayoutGrid, List, ChevronLeft, ChevronRight, Award, ExternalLink, Eye } from 'lucide-react';
import { PremiumMarkdown } from '@/lib/markdown';
import { SectionIntro } from '@/components/ui/SectionIntro';
import type { AchievementItem } from '@/lib/content';

const Lightbox = dynamic(
  () => import('../ui/Lightbox').then((mod) => mod.Lightbox),
  { ssr: false }
);

const ORDERED_CATEGORIES = [
  'Professional Certifications',
  'Internship Certificates',
  'Awards & Medals',
  'Badges',
  'Competitive Programming',
  'Workshops & Training',
];

const FEATURED_CREDENTIAL_ORDER = [
  'NPTEL Programming in Java',
  'IBM Generative AI for Java and Spring',
  'Board Infinity Java Spring Boot Backend',
  'Meta Front-End Developer',
];

const FEATURED_CREDENTIAL_TAGS: Record<string, string> = {
  'NPTEL Programming in Java': 'Top 1% · 99% Gold',
  'IBM Generative AI for Java and Spring': '4-Course Spec.',
  'Board Infinity Java Spring Boot Backend': '3-Course Spec.',
  'Meta Front-End Developer': '9-Course Cert.',
};

function formatAchievementDate(dateStr?: string, monthFormat: 'short' | 'long' = 'short'): string | null {
  if (!dateStr) return null;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: monthFormat,
  });
}

export function Achievements({ achievements }: { achievements: AchievementItem[] }) {
  const [filter, setFilter] = useState('');
  const [viewMode, setViewMode] = useState<'gallery' | 'timeline'>('gallery');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxImages, setLightboxImages] = useState<{ src: string; caption?: string; isPdf?: boolean }[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);

  const featuredCredentials = useMemo(() => {
    return FEATURED_CREDENTIAL_ORDER.map((folder) =>
      achievements.find((a) => a.folderName === folder)
    ).filter((a): a is AchievementItem => Boolean(a));
  }, [achievements]);

  const sortedCategories = useMemo(() => {
    const cats = new Set(achievements.map((a) => a.category));
    return Array.from(cats).sort((a, b) => {
      const idxA = ORDERED_CATEGORIES.indexOf(a);
      const idxB = ORDERED_CATEGORIES.indexOf(b);
      if (idxA === -1 && idxB === -1) return a.localeCompare(b);
      if (idxA === -1) return 1;
      if (idxB === -1) return -1;
      return idxA - idxB;
    });
  }, [achievements]);

  const categories = sortedCategories;
  const activeFilter = categories.includes(filter) ? filter : categories[0] || '';

  const filteredAchievements = useMemo(() => {
    const items = achievements.filter((a) => a.category === activeFilter);
    if (activeFilter === 'Professional Certifications') {
      return [...items].sort((a, b) => {
        const idxA = FEATURED_CREDENTIAL_ORDER.indexOf(a.folderName);
        const idxB = FEATURED_CREDENTIAL_ORDER.indexOf(b.folderName);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return 0;
      });
    }
    return items;
  }, [achievements, activeFilter]);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeFilter]);

  const scrollTrack = (direction: 'left' | 'right') => {
    if (!trackRef.current) return;
    const distance = direction === 'left' ? -380 : 380;
    trackRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const handleImageClick = (imageSrc: string, caption: string, isPdf?: boolean) => {
    setLightboxImages([{ src: imageSrc, caption, isPdf }]);
    setLightboxIndex(0);
    setLightboxOpen(true);
  };

  const stats = useMemo(() => {
    return {
      total: achievements.length,
      certs: achievements.filter((a) => a.category === 'Professional Certifications').length,
      badges: achievements.filter((a) => a.category === 'Badges').length,
      awards: achievements.filter((a) => a.category === 'Awards & Medals').length,
    };
  }, [achievements]);

  if (!achievements || achievements.length === 0) return null;

  return (
    <section id="achievements" className="py-28 lg:py-32 relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionIntro
          label="Trophy Gallery"
          title="Certifications & Milestones"
          subtitle="Verified academic, Java, Spring Boot, Front-End, and Generative AI credentials alongside competitive programming awards."
        />

        {/* Key Highlighted Credentials Strip (4 Core Credentials) */}
        {featuredCredentials.length > 0 && (
          <div className="mb-14 glass-panel p-6 sm:p-8 rounded-[2rem] border border-primary/20">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5">
                <Award size={20} className="text-yellow-400 shrink-0" aria-hidden="true" />
                <h3 className="text-xl font-bold text-foreground">Key Highlighted Credentials</h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-foreground">
                  CodeChef 2,337 · LeetCode 263 Solved
                </span>
                <span className="text-xs font-semibold text-muted-foreground">
                  Verified · {featuredCredentials.length} Core Certifications
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
              {featuredCredentials.map((cred) => {
                const isNptelJava = cred.folderName === 'NPTEL Programming in Java';
                const lightboxTarget = cred.previewImage || cred.image || cred.pdf;
                const lightboxIsPdf = Boolean(!cred.previewImage && !cred.image && cred.pdf);
                const formattedDate = formatAchievementDate(cred.data.date, 'short');
                const verifyLink = cred.data.verificationUrl || cred.data.url;
                const credentialTag = FEATURED_CREDENTIAL_TAGS[cred.folderName] ?? 'Verified';
                return (
                  <div
                    key={cred.id}
                    className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 transition-colors ${
                      isNptelJava
                        ? 'bg-gradient-to-br from-yellow-500/15 via-primary/10 to-background border-yellow-500/40 lg:col-span-1'
                        : 'bg-white/[0.03] border-white/10 hover:border-primary/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            isNptelJava
                              ? 'bg-yellow-500/20 text-yellow-200 border border-yellow-500/35'
                              : 'bg-primary/20 text-blue-300 border border-primary/35'
                          }`}
                        >
                          {credentialTag}
                        </span>
                        {formattedDate && (
                          <span className="text-xs text-muted-foreground font-medium">
                            {formattedDate}
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-foreground leading-snug mb-1">{cred.data.title}</h4>
                      <p className="text-xs font-medium text-blue-400">{cred.data.organization}</p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                      {lightboxTarget && (
                        <button
                          type="button"
                          onClick={() =>
                            handleImageClick(lightboxTarget, cred.data.title, lightboxIsPdf)
                          }
                          aria-label={`Preview ${cred.data.title} certificate`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                        >
                          <Eye size={12} aria-hidden="true" /> Preview
                        </button>
                      )}
                      {verifyLink && (
                        <a
                          href={verifyLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${cred.data.title}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:underline ml-auto"
                        >
                          Verify <ExternalLink size={11} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex justify-end mb-8">
          <div role="group" aria-label="Achievements view mode" className="flex bg-white/5 p-1 rounded-xl border border-white/5">
            <button
              type="button"
              onClick={() => setViewMode('gallery')}
              aria-pressed={viewMode === 'gallery'}
              className={`p-3 rounded-lg flex items-center gap-2 text-sm font-bold transition-all duration-300 cursor-pointer ${
                viewMode === 'gallery'
                  ? 'bg-primary text-white shadow-lg'
                  : 'text-muted-foreground hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutGrid size={18} aria-hidden="true" /> Gallery
            </button>
            <button
              type="button"
              onClick={() => setViewMode('timeline')}
              aria-pressed={viewMode === 'timeline'}
              className={`p-3 rounded-lg flex items-center gap-2 text-sm font-bold transition-all duration-300 cursor-pointer ${
                viewMode === 'timeline'
                  ? 'bg-primary text-white shadow-lg'
                  : 'text-muted-foreground hover:text-white hover:bg-white/5'
              }`}
            >
              <List size={18} aria-hidden="true" /> Timeline
            </button>
          </div>
        </div>

        {/* Statistics Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14 auto-rows-fr"
        >
          <div className="glass-panel p-6 rounded-3xl text-center flex flex-col justify-center items-center group hover:border-primary/50 transition-colors">
            <p className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">
              {stats.total}
            </p>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Total Milestones</p>
          </div>
          <div className="glass-panel p-6 rounded-3xl text-center flex flex-col justify-center items-center group hover:border-primary/50 transition-colors">
            <p className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
              {stats.certs}
            </p>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Certificates</p>
          </div>
          <div className="glass-panel p-6 rounded-3xl text-center flex flex-col justify-center items-center group hover:border-primary/50 transition-colors">
            <p className="text-4xl md:text-5xl font-bold text-secondary mb-2 group-hover:scale-110 transition-transform">
              {stats.badges}
            </p>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Badges</p>
          </div>
          <div className="glass-panel p-6 rounded-3xl text-center flex flex-col justify-center items-center group hover:border-primary/50 transition-colors">
            <p className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform">
              {stats.awards}
            </p>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Awards</p>
          </div>
        </motion.div>

        {/* Filter Bar + Sideways Scroll Controls */}
        {viewMode === 'gallery' && categories.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div role="group" aria-label="Filter achievements by category" className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={activeFilter === cat}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                    activeFilter === cat
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white border border-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredAchievements.length > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollTrack('left')}
                  aria-label="Scroll certifications left"
                  className="p-2.5 rounded-full bg-white/5 hover:bg-primary/20 border border-white/10 text-foreground transition-colors cursor-pointer"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack('right')}
                  aria-label="Scroll certifications right"
                  className="p-2.5 rounded-full bg-white/5 hover:bg-primary/20 border border-white/10 text-foreground transition-colors cursor-pointer"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Sideways Horizontal Gallery Track */}
        {viewMode === 'gallery' && (
          <div className="relative">
            <div
              ref={trackRef}
              className="flex items-stretch gap-6 overflow-x-auto snap-x snap-mandatory pb-5 scroll-smooth"
            >
              {filteredAchievements.map((achievement) => (
                <AchievementCard
                  key={achievement.id}
                  achievement={achievement}
                  onClickImage={handleImageClick}
                />
              ))}
            </div>
          </div>
        )}

        {/* Timeline View */}
        {viewMode === 'timeline' && (
          <div className="relative border-l-2 border-white/10 ml-4 md:ml-8 pl-8 py-4 space-y-12">
            <AnimatePresence>
              {achievements.map((achievement, idx) => {
                const formattedTimelineDate = formatAchievementDate(achievement.data.date, 'long');
                return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="relative"
                >
                  <div className="absolute -left-[41px] top-6 w-5 h-5 rounded-full bg-primary ring-4 ring-background" />
                  <div className="glass-panel p-6 sm:p-8 rounded-[2rem] group hover:border-primary/50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                      <span className="text-primary font-bold text-sm tracking-wider uppercase">
                        {achievement.category}
                      </span>
                      {formattedTimelineDate && (
                        <span className="text-muted-foreground font-medium text-sm bg-background/50 px-3 py-1 rounded-full border border-white/5 w-fit">
                          {formattedTimelineDate}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-3 tracking-tight">{achievement.data.title}</h3>
                    {achievement.data.organization && (
                      <p className="text-white/80 font-bold mb-4 text-base sm:text-lg">
                        {achievement.data.organization}
                      </p>
                    )}
                    <div className="text-muted-foreground text-sm">
                      <PremiumMarkdown compact content={achievement.data.description || achievement.content} className="max-w-none" />
                    </div>
                  </div>
                </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      <Lightbox
        isOpen={lightboxOpen}
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setLightboxIndex((prev) => (prev + 1) % lightboxImages.length)}
        onPrev={() => setLightboxIndex((prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length)}
      />
    </section>
  );
}
