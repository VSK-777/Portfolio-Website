"use client";
import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Layers,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { Lightbox } from '@/components/ui/Lightbox';
import type { ProjectItem } from '@/lib/content';
import { ProjectArchitecture } from '@/components/projects/ProjectArchitecture';
import { ProjectDetailModal } from '@/components/projects/ProjectDetailModal';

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

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onExplore: (project: ProjectItem) => void;
  onPreviewImage: (src: string, alt: string) => void;
}

function ProjectCard({ project, index, onExplore, onPreviewImage }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasScreenshots = Boolean(project.screenshots && project.screenshots.length > 0);
  const [viewTab, setViewTab] = useState<'preview' | 'architecture'>(
    hasScreenshots ? 'preview' : 'architecture'
  );
  const [showAllTech, setShowAllTech] = useState(false);

  const meta = project.description.data;
  const title = String(meta.title || project.name);
  const category = String(meta.category || 'Software Engineering');
  const status = meta.status ? String(meta.status) : '';
  const shortDesc = String(meta.short_description || '');
  const architecture = Array.isArray(meta.architecture) ? meta.architecture : [];
  const activeShot = hasScreenshots ? project.screenshots[0] : null;
  const techList = useMemo(() => parseTechList(project.techStack?.content), [project.techStack?.content]);
  const features = useMemo(() => parseFeatureBullets(project.features?.content), [project.features?.content]);

  const visibleTechCount = 6;
  const displayedTech = showAllTech ? techList : techList.slice(0, visibleTechCount);
  const hiddenTechCount = Math.max(0, techList.length - visibleTechCount);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.4, delay: index * 0.08 }}
      className="group relative flex flex-col justify-between h-full rounded-2xl bg-[#0B1120]/90 border border-white/10 hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1 shadow-[0_8px_30px_rgba(2,6,23,0.45)] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 flex-1">
        {/* A. Project Identity */}
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-blue-400">
              <Layers size={12} aria-hidden="true" />
              {category}
            </span>
            {status && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 text-[11px] font-medium border border-cyan-500/20">
                <CheckCircle2 size={11} aria-hidden="true" />
                {status}
              </span>
            )}
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mb-1.5">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
              {shortDesc}
            </p>
          </div>
        </div>

        {/* B. Preview & Architecture Switcher */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <div
              className="inline-flex items-center gap-1 bg-white/[0.04] p-1 rounded-lg border border-white/10 text-[11px] font-semibold"
              role="tablist"
              aria-label={`${title} view mode`}
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewTab === 'preview'}
                onClick={() => setViewTab('preview')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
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
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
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
                onClick={() => onPreviewImage(activeShot.src, `${title} — ${activeShot.label}`)}
                aria-label={`Enlarge ${title} screenshot`}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-cyan-300 transition-colors cursor-pointer"
              >
                <Maximize2 size={12} aria-hidden="true" />
                <span>Zoom</span>
              </button>
            )}
          </div>

          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/10 bg-[#060A13]">
            {viewTab === 'preview' && activeShot ? (
              <button
                type="button"
                onClick={() => onPreviewImage(activeShot.src, `${title} — ${activeShot.label}`)}
                aria-label={`Open full preview for ${title}`}
                className="relative w-full h-full block group/shot cursor-zoom-in text-left"
              >
                <Image
                  src={activeShot.src}
                  alt={`${title} — ${activeShot.label}`}
                  fill
                  className="object-contain object-center transition-transform duration-300 group-hover/shot:scale-[1.02]"
                  sizes="(max-width: 768px) 92vw, (max-width: 1280px) 45vw, 380px"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3 py-2 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-white/90 truncate">
                    {activeShot.label}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 shrink-0">
                    Click to expand
                  </span>
                </div>
              </button>
            ) : (
              <ProjectArchitecture layers={architecture} projectName={title} compact />
            )}
          </div>
        </div>

        {/* C. Engineering Highlights (Top 3) */}
        {features.length > 0 && (
          <div className="space-y-2 pt-1">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Sparkles size={12} className="text-cyan-400" aria-hidden="true" />
              Engineering Highlights
            </h4>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {features.slice(0, 3).map((feat, fIdx) => (
                <li key={fIdx} className="flex items-start gap-2 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80 mt-1.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-foreground/95 font-semibold">{feat.title}:</strong>{' '}
                    {feat.desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* D. Compact Technology Stack */}
        {techList.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1 mt-auto">
            {displayedTech.map((tech, tIdx) => (
              <span
                key={tIdx}
                className="px-2.5 py-1 bg-white/[0.03] hover:bg-white/[0.07] text-foreground/90 rounded-md text-[11px] font-medium border border-white/10 transition-colors"
              >
                {tech}
              </span>
            ))}
            {hiddenTechCount > 0 && (
              <button
                type="button"
                onClick={() => setShowAllTech((prev) => !prev)}
                aria-expanded={showAllTech}
                className="px-2.5 py-1 bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 rounded-md text-[11px] font-semibold border border-blue-500/25 transition-colors cursor-pointer"
              >
                {showAllTech ? 'Show less' : `+${hiddenTechCount} more`}
              </button>
            )}
          </div>
        )}
      </div>

      {/* E. Project Actions */}
      <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onExplore(project)}
          aria-label={`Explore engineering details for ${title}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <span>Explore Project</span>
          <ArrowRight size={13} aria-hidden="true" />
        </button>

        <div className="flex flex-wrap items-center gap-1.5">
          {meta.github && (
            <a
              href={String(meta.github)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} GitHub repository`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-medium text-foreground transition-colors"
            >
              <GithubIcon size={13} />
              <span>GitHub</span>
            </a>
          )}
          {meta.demo && (
            <a
              href={String(meta.demo)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} Live Demo`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/25 text-xs font-medium text-cyan-300 transition-colors"
            >
              <ExternalLink size={12} aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
          {meta.docs && (
            <a
              href={String(meta.docs)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} Documentation`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <BookOpen size={12} aria-hidden="true" />
              <span>Docs</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

const PRIORITY_PROJECT_ORDER = ['ArogyaMitra', 'AI Algo Coach', 'VSK AI Connect'];

export function Projects({ projects }: { projects: ProjectItem[] }) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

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

  const selectedTechList = useMemo(
    () => parseTechList(selectedProject?.techStack?.content),
    [selectedProject]
  );

  if (!orderedProjects || orderedProjects.length === 0) return null;

  return (
    <section id="projects" className="py-24 lg:py-32 relative">
      <div className="section-container">
        <SectionIntro
          label="Featured Work"
          title="Products & Engineering"
          subtitle="Engineering real-world applications through Java Full-Stack development, backend architecture, real-time systems and practical AI integration."
        />

        <div
          aria-hidden="true"
          className="h-px w-full max-w-2xl mx-auto bg-gradient-to-r from-transparent via-blue-500/30 to-transparent -mt-6 mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
          {orderedProjects.map((project, index) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={index}
              onExplore={setSelectedProject}
              onPreviewImage={(src, alt) => setLightboxImage({ src, alt })}
            />
          ))}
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
