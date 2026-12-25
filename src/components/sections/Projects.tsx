"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import { SectionIntro } from '@/components/ui/SectionIntro';
import type { ProjectItem } from '@/lib/content';
import { ProjectArchitecture } from '@/components/projects/ProjectArchitecture';

const Lightbox = dynamic(
  () => import('@/components/ui/Lightbox').then((mod) => mod.Lightbox),
  { ssr: false }
);

const ProjectDetailModal = dynamic(
  () => import('@/components/projects/ProjectDetailModal').then((mod) => mod.ProjectDetailModal),
  { ssr: false }
);

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function parseFeatureBullets(content?: string) {
  if (!content) return [];
  const lines = content.split('\n');
  const features: { title: string; desc: string }[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const clean = trimmed.replace(/^[-*]\s*/, '');
      const boldMatch = clean.match(/^\*\*(.*?)\*\*[:\s]*(.*)/);
      if (boldMatch) {
        features.push({
          title: boldMatch[1].replace(/:$/, '').trim(),
          desc: boldMatch[2].trim(),
        });
      } else {
        const colonIdx = clean.indexOf(':');
        if (colonIdx !== -1) {
          features.push({
            title: clean.slice(0, colonIdx).trim(),
            desc: clean.slice(colonIdx + 1).trim(),
          });
        } else {
          features.push({ title: 'Capability', desc: clean });
        }
      }
    }
  }
  return features;
}

function parseTechList(content?: string) {
  if (!content) return [];
  return content
    .split('\n')
    .filter((l) => l.trim().startsWith('- ') || l.trim().startsWith('* '))
    .map((l) => l.replace(/^[-*]\s*/, '').replace(/\*\*/g, '').trim())
    .filter(Boolean);
}

const PRIORITY_PROJECT_ORDER = ['ArogyaMitra', 'AI Algo Coach', 'VSK AI Connect'];

export function Projects({ projects }: { projects: ProjectItem[] }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [viewTab, setViewTab] = useState<'preview' | 'architecture'>('preview');
  const [showAllTech, setShowAllTech] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const wheelLockRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const orderedProjects = useMemo(() => {
    if (!projects) return [];
    return [...projects].sort((a, b) => {
      const idxA = PRIORITY_PROJECT_ORDER.indexOf(a.name);
      const idxB = PRIORITY_PROJECT_ORDER.indexOf(b.name);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return 0;
    });
  }, [projects]);

  const safeIndex = orderedProjects.length > 0 ? activeIndex % orderedProjects.length : 0;
  const activeProject = orderedProjects[safeIndex] ?? null;

  const selectedTechList = useMemo(
    () => parseTechList(selectedProject?.techStack?.content),
    [selectedProject]
  );

  const activeTechList = useMemo(
    () => parseTechList(activeProject?.techStack?.content),
    [activeProject]
  );

  const activeFeatures = useMemo(
    () => parseFeatureBullets(activeProject?.features?.content),
    [activeProject]
  );

  const goToIndex = useCallback(
    (nextIdx: number, dir?: number) => {
      const total = orderedProjects.length;
      if (total === 0) return;
      const normalized = ((nextIdx % total) + total) % total;
      setDirection(dir ?? (normalized > safeIndex ? 1 : -1));
      setActiveIndex(normalized);
      setViewTab('preview');
      setShowAllTech(false);
    },
    [orderedProjects.length, safeIndex]
  );

  const handlePrev = useCallback(() => goToIndex(safeIndex - 1, -1), [goToIndex, safeIndex]);
  const handleNext = useCallback(() => goToIndex(safeIndex + 1, 1), [goToIndex, safeIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProject || lightboxImage) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;

      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.25;
      if (!isVisible) return;

      e.preventDefault();
      if (e.key === 'ArrowLeft') handlePrev();
      else handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, lightboxImage, selectedProject]);

  if (!orderedProjects || orderedProjects.length === 0 || !activeProject) return null;

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 30) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 450) return;
    wheelLockRef.current = now;
    if (e.deltaX > 0) handleNext();
    else handlePrev();
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 48) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const meta = activeProject.description.data;
  const title = String(meta.title || activeProject.name);
  const category = String(meta.category || 'Software Engineering');
  const status = meta.status ? String(meta.status) : '';
  const shortDesc = String(meta.short_description || '');
  const problem = meta.problem ? String(meta.problem) : '';
  const contribution = meta.contribution ? String(meta.contribution) : '';
  const architecture = Array.isArray(meta.architecture) ? meta.architecture : [];
  const hasScreenshots = Boolean(activeProject.screenshots && activeProject.screenshots.length > 0);
  const activeShot = hasScreenshots ? activeProject.screenshots[0] : null;

  const visibleTechCount = 8;
  const displayedTech = showAllTech ? activeTechList : activeTechList.slice(0, visibleTechCount);
  const hiddenTechCount = Math.max(0, activeTechList.length - visibleTechCount);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-20 lg:py-24 relative"
      aria-roledescription="carousel"
      aria-label="Featured engineering projects"
    >
      <div className="section-container">
        <SectionIntro
          label="Featured Work"
          title="Products & Engineering"
          subtitle="Engineering real-world applications through Java Full-Stack development, backend architecture, real-time systems and practical AI integration."
        />

        {/* Top Slide Selector */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 -mt-4 mb-6" role="tablist" aria-label="Select project slide">
          {orderedProjects.map((proj, idx) => {
            const projTitle = String(proj.description.data.title || proj.name);
            const isActive = idx === safeIndex;
            return (
              <button
                key={proj.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goToIndex(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border inline-flex items-center gap-2 ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-500 shadow-[0_6px_20px_rgba(37,99,235,0.3)]'
                    : 'bg-white/[0.03] text-muted-foreground hover:text-foreground border-white/10 hover:border-white/20'
                }`}
              >
                <span className={`font-mono text-xs ${isActive ? 'text-white/95' : 'text-slate-300'}`}>0{idx + 1}</span>
                <span>{projTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Full-Width Project Slide (supports side-scroll, touch swipe, and ArrowLeft/ArrowRight keys) */}
        <div
          className="relative"
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeProject.name}
              initial={prefersReducedMotion ? false : { opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: direction * -36 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl sm:rounded-3xl bg-[#0B1120]/95 border border-white/10 shadow-[0_16px_50px_rgba(2,6,23,0.55)] p-5 sm:p-7 lg:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left Column: Preview / Architecture Flow + Primary Actions */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="inline-flex items-center gap-1 bg-white/[0.04] p-1 rounded-lg border border-white/10 text-xs font-semibold"
                      role="tablist"
                      aria-label={`${title} view mode`}
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={viewTab === 'preview'}
                        onClick={() => setViewTab('preview')}
                        className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                          viewTab === 'preview'
                            ? 'bg-blue-600 text-white'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        Preview
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={viewTab === 'architecture'}
                        onClick={() => setViewTab('architecture')}
                        className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                          viewTab === 'architecture'
                            ? 'bg-blue-600 text-white'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        Architecture Flow
                      </button>
                    </div>

                    {viewTab === 'preview' && activeShot && (
                      <button
                        type="button"
                        onClick={() => onPreviewClick(activeShot.src, `${title} — ${activeShot.label}`, setLightboxImage)}
                        aria-label={`Zoom ${title} screenshot`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-cyan-300 transition-colors cursor-pointer"
                      >
                        <Maximize2 size={13} aria-hidden="true" />
                        <span>Zoom</span>
                      </button>
                    )}
                  </div>

                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/10 bg-[#060A13]">
                    {viewTab === 'preview' && activeShot ? (
                      <button
                        type="button"
                        onClick={() => setLightboxImage({ src: activeShot.src, alt: `${title} — ${activeShot.label}` })}
                        className="relative w-full h-full block group/shot cursor-zoom-in text-left"
                      >
                        <Image
                          src={activeShot.src}
                          alt={`${title} — ${activeShot.label}`}
                          fill
                          className="object-contain object-center transition-transform duration-300 group-hover/shot:scale-[1.02]"
                          sizes="(max-width: 1024px) 92vw, 480px"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3.5 py-2.5 flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-white/90 truncate">
                            {activeShot.label}
                          </span>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 shrink-0">
                            Click to expand
                          </span>
                        </div>
                      </button>
                    ) : (
                      <ProjectArchitecture layers={architecture} projectName={title} />
                    )}
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeProject)}
                      aria-label={`Explore Project: ${title}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>Explore Project</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>

                    {meta.github && (
                      <a
                        href={String(meta.github)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs sm:text-sm font-medium text-foreground transition-colors"
                      >
                        <GithubIcon size={14} />
                        <span>GitHub</span>
                      </a>
                    )}

                    {meta.demo && (
                      <a
                        href={String(meta.demo)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${title} Live Demo`}
                        className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/25 text-xs sm:text-sm font-medium text-cyan-300 transition-colors"
                      >
                        <ExternalLink size={13} aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {meta.docs && (
                      <a
                        href={String(meta.docs)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Docs for ${title}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <BookOpen size={13} aria-hidden="true" />
                        <span>Docs</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column: Detailed Engineering Overview */}
                <div className="lg:col-span-7 flex flex-col gap-4">
                  {/* Identity & Status */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-400">
                      <Layers size={13} aria-hidden="true" />
                      {category}
                    </span>
                    {status && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 text-xs font-medium border border-cyan-500/20">
                        <CheckCircle2 size={12} aria-hidden="true" />
                        {status}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-2">
                      {title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {shortDesc}
                    </p>
                  </div>

                  {/* Problem & My Engineering Contribution */}
                  {(problem || contribution) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      {problem && (
                        <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/10">
                          <span className="font-semibold text-foreground uppercase tracking-wider text-[10px] block mb-1">
                            Problem Statement
                          </span>
                          <p className="text-muted-foreground leading-relaxed">{problem}</p>
                        </div>
                      )}
                      {contribution && (
                        <div className="p-3.5 rounded-xl bg-blue-500/[0.05] border border-blue-500/20">
                          <span className="font-semibold text-blue-300 uppercase tracking-wider text-[10px] block mb-1">
                            My Engineering Contribution
                          </span>
                          <p className="text-muted-foreground leading-relaxed">{contribution}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Top 3 Engineering Highlights */}
                  {activeFeatures.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <Sparkles size={12} className="text-cyan-400" aria-hidden="true" />
                        Key Engineering Highlights
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-[13px] text-muted-foreground">
                        {activeFeatures.slice(0, 3).map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2 leading-relaxed">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-cyan-400/80 mt-2 shrink-0"
                              aria-hidden="true"
                            />
                            <span>
                              <strong className="text-foreground/95 font-semibold">{feat.title}:</strong>{' '}
                              {feat.desc}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technology Stack */}
                  {activeTechList.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {displayedTech.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 bg-white/[0.03] hover:bg-white/[0.07] text-foreground/90 rounded-md text-xs font-medium border border-white/10 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                      {hiddenTechCount > 0 && (
                        <button
                          type="button"
                          onClick={() => setShowAllTech((prev) => !prev)}
                          aria-expanded={showAllTech}
                          className="px-2.5 py-1 bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 rounded-md text-xs font-semibold border border-blue-500/25 transition-colors cursor-pointer"
                        >
                          {showAllTech ? 'Show less' : `+${hiddenTechCount} more`}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Bottom Slide Dots + < > Controls for Quick Navigation */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project slide"
            className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {orderedProjects.map((proj, idx) => {
              const projTitle = String(proj.description.data.title || proj.name);
              const isActive = idx === safeIndex;
              return (
                <button
                  key={proj.name}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`Go to ${projTitle}`}
                  className="min-w-[24px] min-h-[24px] p-2 flex items-center justify-center cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 rounded-full transition-all ${
                      isActive ? 'w-8 bg-blue-500' : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project slide"
            className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        techList={selectedTechList}
        onClose={() => setSelectedProject(null)}
        onExpandImage={(src, alt) => setLightboxImage({ src, alt })}
      />

      {lightboxImage && (
        <Lightbox
          isOpen={Boolean(lightboxImage)}
          images={[{ src: lightboxImage.src, caption: lightboxImage.alt }]}
          currentIndex={0}
          onClose={() => setLightboxImage(null)}
          onNext={() => {}}
          onPrev={() => {}}
        />
      )}
    </section>
  );
}

function onPreviewClick(
  src: string,
  alt: string,
  setLightboxImage: React.Dispatch<React.SetStateAction<{ src: string; alt: string } | null>>
) {
  setLightboxImage({ src, alt });
}
