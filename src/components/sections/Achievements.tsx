"use client";
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AchievementCard } from '../ui/AchievementCard';
import { Lightbox } from '../ui/Lightbox';
import { LayoutGrid, List, ChevronLeft, ChevronRight } from 'lucide-react';
import { PremiumMarkdown } from '@/lib/markdown';

import { SectionIntro } from '@/components/ui/SectionIntro';
import type { AchievementItem } from '@/lib/content';

const ORDERED_CATEGORIES = [
  'Professional Certifications',
  'Internship Certificates',
  'Awards & Medals',
  'Badges',
  'Competitive Programming'
];

export function Achievements({ achievements }: { achievements: AchievementItem[] }) {
  const [filter, setFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'gallery' | 'timeline'>('gallery');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxImages, setLightboxImages] = useState<{src: string, caption?: string, isPdf?: boolean}[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);

  // Get unique categories and sort them according to desired order
  const sortedCategories = useMemo(() => {
    const cats = new Set(achievements.map(a => a.category));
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

  const activeFilter = categories.includes(filter) ? filter : (categories[0] || '');

  const filteredAchievements = useMemo(() => {
    return achievements.filter(a => a.category === activeFilter);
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

  // Statistics
  const stats = useMemo(() => {
    return {
      total: achievements.length,
      certs: achievements.filter(a => a.category === 'Professional Certifications').length,
      badges: achievements.filter(a => a.category === 'Badges').length,
      awards: achievements.filter(a => a.category === 'Awards & Medals').length,
    };
  }, [achievements]);

  if (!achievements || achievements.length === 0) return null;

  return (
    <section id="achievements" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="section-container relative z-10">
        <SectionIntro 
          label="Trophy Gallery"
          title="Certifications & Milestones"
          subtitle="A chronological showcase of my professional certifications, competitive programming milestones, and awards."
        />

        <div className="flex justify-end mb-8">
          {/* View Toggle */}
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
            <button 
              onClick={() => setViewMode('gallery')}
              className={`p-3 rounded-lg flex items-center gap-2 text-sm font-bold transition-all duration-300 ${viewMode === 'gallery' ? 'bg-primary text-white shadow-lg' : 'text-muted-foreground hover:text-white hover:bg-white/5'}`}
            >
              <LayoutGrid size={18} /> Gallery
            </button>
            <button 
              onClick={() => setViewMode('timeline')}
              className={`p-3 rounded-lg flex items-center gap-2 text-sm font-bold transition-all duration-300 ${viewMode === 'timeline' ? 'bg-primary text-white shadow-lg' : 'text-muted-foreground hover:text-white hover:bg-white/5'}`}
            >
              <List size={18} /> Timeline
            </button>
          </div>
        </div>

        {/* Statistics Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 auto-rows-fr"
        >
          <div className="glass-panel p-6 rounded-3xl text-center flex flex-col justify-center items-center group hover:border-primary/50 transition-colors">
            <h4 className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">{stats.total}</h4>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Total</p>
          </div>
          <div className="glass-panel p-6 rounded-3xl text-center flex flex-col justify-center items-center group hover:border-primary/50 transition-colors">
            <h4 className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">{stats.certs}</h4>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Certificates</p>
          </div>
          <div className="glass-panel p-6 rounded-3xl text-center flex flex-col justify-center items-center group hover:border-primary/50 transition-colors">
            <h4 className="text-4xl md:text-5xl font-bold text-secondary mb-2 group-hover:scale-110 transition-transform">{stats.badges}</h4>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Badges</p>
          </div>
          <div className="glass-panel p-6 rounded-3xl text-center flex flex-col justify-center items-center group hover:border-primary/50 transition-colors">
            <h4 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform">{stats.awards}</h4>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Awards</p>
          </div>
        </motion.div>

        {/* Filter Bar + Sideways Scroll Controls */}
        {viewMode === 'gallery' && categories.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${activeFilter === cat ? 'bg-primary text-white shadow-lg shadow-primary/25' : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white border border-white/5'}`}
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
                  className="p-2.5 rounded-full bg-white/5 hover:bg-primary/20 border border-white/10 text-foreground transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack('right')}
                  aria-label="Scroll certifications right"
                  className="p-2.5 rounded-full bg-white/5 hover:bg-primary/20 border border-white/10 text-foreground transition-colors"
                >
                  <ChevronRight size={18} />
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
              {filteredAchievements.map(achievement => (
                <AchievementCard key={achievement.id} achievement={achievement} onClickImage={handleImageClick} />
              ))}
            </div>
          </div>
        )}

        {/* Timeline View */}
        {viewMode === 'timeline' && (
          <div className="relative border-l-2 border-white/10 ml-4 md:ml-8 pl-8 py-4 space-y-16">
            <AnimatePresence>
              {achievements.map((achievement, idx) => (
                <motion.div 
                  key={achievement.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative"
                >
                  <div className="absolute -left-[41px] top-6 w-5 h-5 rounded-full bg-primary ring-4 ring-background" />
                  <div className="glass-panel p-8 rounded-[2rem] group hover:border-primary/50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                      <span className="text-primary font-bold text-sm tracking-wider uppercase mb-2 md:mb-0">{achievement.category}</span>
                      {achievement.data.date && (
                        <span className="text-muted-foreground font-medium text-sm bg-background/50 px-3 py-1 rounded-full border border-white/5">
                          {new Date(achievement.data.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                        </span>
                      )}
                    </div>
                    <h3 className="text-3xl font-bold mb-4 tracking-tight">{achievement.data.title}</h3>
                    {achievement.data.organization && <p className="text-white/80 font-bold mb-6 text-lg">{achievement.data.organization}</p>}
                    <div className="text-muted-foreground text-sm">
                       <PremiumMarkdown content={achievement.data.description || achievement.content} />
                    </div>
                  </div>
                </motion.div>
              ))}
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
