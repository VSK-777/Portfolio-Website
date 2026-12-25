"use client";
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  ExternalLink,
  BookOpen,
  FileCode2,
  Info,
  Wrench,
  Cpu,
  Layers,
  ShieldCheck,
  Maximize2,
} from 'lucide-react';
import { PremiumMarkdown } from '@/lib/markdown';
import type { ProjectEvidenceItem, ProjectItem } from '@/lib/content';
import { ProjectArchitecture } from './ProjectArchitecture';

function GithubMark({ size = 16 }: { size?: number }) {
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

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  techList: string[];
  onClose: () => void;
  onExpandImage: (src: string, alt: string) => void;
}

export function ProjectDetailModal({
  project,
  techList,
  onClose,
  onExpandImage,
}: ProjectDetailModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [shotState, setShotState] = useState<{ projectName: string; idx: number }>({
    projectName: '',
    idx: 0,
  });
  const modalShotIdx = project && shotState.projectName === project.name ? shotState.idx : 0;
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frameId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const getFocusableElements = () => {
      if (!modalRef.current) return [];
      const selector =
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
      return Array.from(modalRef.current.querySelectorAll<HTMLElement>(selector)).filter(
        (el) => el.getClientRects().length > 0
      );
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        const focusable = getFocusableElements();
        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !modalRef.current?.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !modalRef.current?.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
      previousFocusRef.current = null;
    };
  }, [project, onClose]);

  const meta = project?.description.data;
  const activeShot =
    project?.screenshots && project.screenshots.length > 0
      ? project.screenshots[modalShotIdx % project.screenshots.length]
      : null;

  return (
    <AnimatePresence>
      {project && meta && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }}
            className="absolute inset-0 bg-[#020617]/85 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            ref={modalRef}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0B1120] border border-white/15 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 z-10 shadow-2xl"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details modal"
              className="sticky top-0 float-right p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors border border-white/15 text-foreground cursor-pointer z-20"
            >
              <X size={18} aria-hidden="true" />
            </button>

            {/* Header Metadata */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {meta.category && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-300 text-xs font-semibold border border-blue-500/20">
                  <Layers size={12} aria-hidden="true" />
                  {String(meta.category)}
                </span>
              )}
              {meta.status && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 text-xs font-medium border border-cyan-500/20">
                  <ShieldCheck size={12} aria-hidden="true" />
                  {String(meta.status)}
                </span>
              )}
            </div>

            <h2 id="project-modal-title" className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2.5 pr-10 text-foreground tracking-tight">
              {String(meta.title || project.name)}
            </h2>

            <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">
              {String(meta.short_description || '')}
            </p>

            {/* Preview & Architecture Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
              {activeShot ? (
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onExpandImage(
                        activeShot.src,
                        `${String(meta.title || project.name)} — ${activeShot.label}`
                      )
                    }
                    aria-label={`Enlarge screenshot for ${String(meta.title || project.name)}`}
                    className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/10 bg-[#060A13] group cursor-zoom-in text-left"
                  >
                    <Image
                      src={activeShot.src}
                      alt={`${String(meta.title || project.name)} — ${activeShot.label}`}
                      fill
                      className="object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 92vw, 420px"
                    />
                    <span className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/65 text-white/90 border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={13} aria-hidden="true" />
                    </span>
                  </button>
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="truncate font-medium">{activeShot.label}</span>
                    {project.screenshots.length > 1 && (
                      <div className="flex gap-1.5 shrink-0">
                        {project.screenshots.map((s, idx) => (
                          <button
                            key={s.name}
                            type="button"
                            onClick={() => setShotState({ projectName: project.name, idx })}
                            className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${
                              idx === modalShotIdx
                                ? 'bg-blue-500 text-white'
                                : 'bg-white/5 text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {idx + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
                    <Cpu size={14} aria-hidden="true" /> Preview Note
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Inspectable source repositories and architecture modules are linked below.
                  </p>
                </div>
              )}

              {Array.isArray(meta.architecture) && (
                <ProjectArchitecture
                  layers={meta.architecture}
                  projectName={String(meta.title || project.name)}
                />
              )}
            </div>

            {/* Problem, Objective & My Engineering Contribution */}
            {(Boolean(meta.problem) || Boolean(meta.objective) || Boolean(meta.contribution)) && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6 text-xs">
                {Boolean(meta.problem) && (
                  <div className="p-4 rounded-xl bg-white/[0.025] border border-white/10">
                    <span className="font-semibold text-foreground uppercase tracking-wider text-[10px] block mb-1.5">
                      Problem Statement
                    </span>
                    <p className="text-muted-foreground leading-relaxed">{String(meta.problem)}</p>
                  </div>
                )}
                {Boolean(meta.objective) && (
                  <div className="p-4 rounded-xl bg-cyan-500/[0.04] border border-cyan-500/20">
                    <span className="font-semibold text-cyan-300 uppercase tracking-wider text-[10px] block mb-1.5">
                      Project Objective
                    </span>
                    <p className="text-muted-foreground leading-relaxed">{String(meta.objective)}</p>
                  </div>
                )}
                {Boolean(meta.contribution) && (
                  <div className="p-4 rounded-xl bg-blue-500/[0.05] border border-blue-500/20">
                    <span className="font-semibold text-blue-300 uppercase tracking-wider text-[10px] block mb-1.5">
                      My Engineering Contribution
                    </span>
                    <p className="text-muted-foreground leading-relaxed">{String(meta.contribution)}</p>
                  </div>
                )}
              </div>
            )}

            {/* Team / Scope Clarification */}
            {meta.team_context && (
              <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3 text-xs sm:text-sm text-amber-200/90">
                <Info size={17} className="text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="font-semibold block text-amber-300 text-[11px] uppercase tracking-wider mb-1">
                    Attribution &amp; Scope
                  </strong>
                  <span>{String(meta.team_context)}</span>
                </div>
              </div>
            )}

            {/* Engineering Breakdown (Security, Database, Backend, Testing, Deployment) */}
            <div className="mb-7">
              <PremiumMarkdown compact content={project.description.content} className="max-w-none" />
            </div>

            {project.features?.content && (
              <div className="mb-7">
                <h3 className="text-lg font-bold mb-3 text-foreground flex items-center gap-2">
                  <Wrench size={17} className="text-blue-400" aria-hidden="true" /> Key Implemented Capabilities
                </h3>
                <PremiumMarkdown compact content={project.features.content} className="max-w-none" />
              </div>
            )}

            {techList.length > 0 && (
              <div className="mb-7">
                <h3 className="text-lg font-bold mb-3 text-foreground">Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {techList.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-medium text-foreground/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(meta.evidence) && meta.evidence.length > 0 && (
              <div className="mb-7">
                <h3 className="text-lg font-bold mb-3 text-foreground flex items-center gap-2">
                  <FileCode2 size={17} className="text-cyan-400" aria-hidden="true" /> Inspectable Code Evidence
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(meta.evidence as ProjectEvidenceItem[]).map((ev) => (
                    <a
                      key={ev.fileLabel}
                      href={ev.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl bg-white/[0.03] hover:bg-blue-500/10 border border-white/10 hover:border-blue-500/35 transition-colors flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-foreground">{ev.capability}</span>
                        <ExternalLink size={13} className="text-blue-400 shrink-0" aria-hidden="true" />
                      </div>
                      <span className="text-xs text-muted-foreground">{ev.detail}</span>
                      <span className="text-[11px] font-mono text-cyan-400 mt-0.5">{ev.fileLabel}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Action Links */}
            <div className="flex flex-wrap gap-3 pt-5 border-t border-white/10">
              {meta.demo && (
                <a
                  href={String(meta.demo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  {String(meta.demo_label || 'Live Demo')}
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
              {meta.github && (
                <a
                  href={String(meta.github)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl text-sm font-semibold text-foreground transition-colors"
                >
                  <GithubMark size={16} /> View GitHub Source
                </a>
              )}
              {meta.docs && (
                <a
                  href={String(meta.docs)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
                >
                  <BookOpen size={15} aria-hidden="true" /> Documentation
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
