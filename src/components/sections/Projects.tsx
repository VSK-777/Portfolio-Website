"use client";
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  ExternalLink,
  X,
  Layers,
  Server,
  ShieldCheck,
  Database,
  Globe,
  Cpu,
  FileCode2,
  BookOpen,
  Wrench,
  CheckCircle2,
  Info,
  ArrowRight,
  BarChart3,
} from 'lucide-react';
import { PremiumMarkdown, highlightKeywords } from '@/lib/markdown';
import { SectionIntro } from '@/components/ui/SectionIntro';
import type { ProjectItem, ProjectEvidenceItem } from '@/lib/content';

const GithubIcon = ({ size = 20, className = '' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

function parseFeatureBullets(content: string) {
  if (!content) return [];
  const features: { title: string; desc: string }[] = [];
  for (const rawLine of content.split('\n')) {
    const line = rawLine.trim();
    const boldMatch = line.match(/^-\s*\*\*(.*?)\*\*\s*(.*)$/);
    if (boldMatch) {
      features.push({
        title: boldMatch[1].replace(/:$/, '').trim(),
        desc: boldMatch[2].replace(/^:\s*/, '').trim(),
      });
    }
  }
  return features;
}

function parseTechList(content: string) {
  if (!content) return [];
  return content
    .split('\n')
    .filter((l) => l.trim().startsWith('- ') || l.trim().startsWith('* '))
    .map((l) => l.replace(/^[-*]\s*/, '').replace(/\*\*/g, '').trim())
    .filter(Boolean);
}

function ArchitectureDiagram({
  layers,
  projectName,
}: {
  layers: string[];
  projectName: string;
}) {
  const icons = [Globe, ShieldCheck, Server, Database];
  const layerLabels = ['Client / Edge Layer', 'Security & API Edge', 'Application Core', 'Data & AI Infrastructure'];

  return (
    <div
      className="w-full h-full rounded-2xl bg-[#070B14] border border-white/10 p-3 flex flex-col justify-between gap-1.5 overflow-y-auto"
      aria-label={`${projectName} source-verified system architecture diagram`}
    >
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground pb-1 border-b border-white/5">
        <span>Verified System Architecture</span>
        <span className="text-secondary font-mono">{layers.length} Layers</span>
      </div>
      <div className="flex flex-col gap-1 flex-1 justify-center">
        {layers.slice(0, 4).map((layer, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <React.Fragment key={idx}>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/10">
                <span className="w-6 h-6 rounded-lg bg-primary/15 text-primary flex items-center justify-center shrink-0">
                  <Icon size={13} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[9px] uppercase tracking-wider text-muted-foreground font-semibold">
                    {layerLabels[idx] || `Layer ${idx + 1}`}
                  </div>
                  <div className="text-[11px] font-semibold text-foreground leading-tight break-words">
                    {layer}
                  </div>
                </div>
              </div>
              {idx < Math.min(layers.length, 4) - 1 && (
                <div className="flex justify-center">
                  <div className="w-px h-1.5 bg-gradient-to-b from-primary/60 to-secondary/60" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  const hasScreenshots = project.screenshots && project.screenshots.length > 0;
  const [viewTab, setViewTab] = useState<'preview' | 'architecture'>(hasScreenshots ? 'preview' : 'architecture');
  const [shotIdx, setShotIdx] = useState(0);
  const architecture = Array.isArray(project.description.data.architecture)
    ? project.description.data.architecture
    : [];

  const activeShot = hasScreenshots ? project.screenshots[shotIdx % project.screenshots.length] : null;
  const isAiAlgoCoach = project.name === 'AI Algo Coach';

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setViewTab('preview')}
            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
              viewTab === 'preview' ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Preview
          </button>
          <button
            type="button"
            onClick={() => setViewTab('architecture')}
            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
              viewTab === 'architecture' ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Architecture Flow
          </button>
        </div>

        {hasScreenshots && viewTab === 'preview' && project.screenshots.length > 1 && (
          <div className="flex items-center gap-1.5">
            {project.screenshots.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                onClick={() => setShotIdx(idx)}
                aria-label={`View ${s.label}`}
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer ${
                  idx === shotIdx
                    ? 'bg-secondary/20 text-secondary border border-secondary/40'
                    : 'bg-white/5 text-muted-foreground hover:text-foreground border border-white/5'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative h-[220px] sm:h-[235px] shrink-0 w-full rounded-2xl overflow-hidden border border-white/10 bg-[#070B14]">
        {viewTab === 'preview' && activeShot ? (
          <>
            <Image
              src={activeShot.src}
              alt={`${project.description.data.title || project.name} — ${activeShot.label}`}
              fill
              className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 92vw, 400px"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 py-2.5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-white/95 truncate">{activeShot.label}</span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-secondary shrink-0">
                Real Capture
              </span>
            </div>
          </>
        ) : viewTab === 'preview' ? (
          <div className="w-full h-full flex items-center justify-center p-5 text-center text-xs text-muted-foreground">
            Preview image unavailable; switch to Architecture Flow to inspect system layers.
          </div>
        ) : (
          <ArchitectureDiagram
            layers={architecture}
            projectName={String(project.description.data.title || project.name)}
          />
        )}
      </div>

      {isAiAlgoCoach && (
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
          <BarChart3 size={13} className="text-secondary shrink-0" />
          <span className="font-semibold text-foreground/90">4 Recharts Views:</span>
          <span>Rating Curve · Topic Radar · Difficulty Donut · Activity Heatmap</span>
        </div>
      )}
    </div>
  );
}

const PRIORITY_PROJECT_ORDER = ['ArogyaMitra', 'AI Algo Coach', 'VSK AI Connect'];

export function Projects({ projects }: { projects: ProjectItem[] }) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalShotIdx, setModalShotIdx] = useState(0);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const orderedProjects = React.useMemo(() => {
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

  const openProjectModal = (project: ProjectItem) => {
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setModalShotIdx(0);
    setSelectedProject(project);
  };

  useEffect(() => {
    if (!selectedProject) return;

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
        setSelectedProject(null);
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
        } else {
          if (!active || active === last || !modalRef.current?.contains(active)) {
            e.preventDefault();
            first.focus();
          }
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
  }, [selectedProject]);

  if (!orderedProjects || orderedProjects.length === 0) return null;

  return (
    <section id="projects" className="py-28 lg:py-32 relative">
      <div className="section-container">
        <SectionIntro
          label="Featured Work"
          title="Products & Engineering"
          subtitle="Source-verified Java Full-Stack and AI-integrated applications, presented with genuine implementations, previews, and system architectures."
        />

        {/* Uniform Balanced Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 auto-rows-fr">
          {orderedProjects.map((project, index) => {
            const meta = project.description.data;
            const title = String(meta.title || project.name);
            const category = String(meta.category || 'Software Engineering');
            const status = meta.status ? String(meta.status) : '';
            const shortDesc = String(meta.short_description || '');
            const problem = meta.problem ? String(meta.problem) : '';
            const contribution = meta.contribution ? String(meta.contribution) : '';
            const techList = parseTechList(project.techStack?.content);
            const features = parseFeatureBullets(project.features?.content);

            return (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-panel p-6 rounded-[2rem] border border-white/10 hover:border-primary/40 transition-all duration-300 flex flex-col justify-between h-full group relative overflow-hidden"
              >
                <div className="space-y-4 flex-1 flex flex-col">
                  {/* A. Project Identity */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-blue-300 text-[11px] font-bold tracking-wide border border-primary/25">
                      <Layers size={12} aria-hidden="true" />
                      {category}
                    </span>
                    {status && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-[11px] font-semibold border border-secondary/20">
                        <CheckCircle2 size={12} aria-hidden="true" />
                        {status}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-foreground mb-1.5">{title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {highlightKeywords(shortDesc)}
                    </p>
                  </div>

                  {/* F & G. Preview & Architecture Flow */}
                  <ProjectVisualPreview project={project} />

                  {/* B & C. Problem & Individual Contribution */}
                  <div className="grid grid-cols-1 gap-2.5 text-xs">
                    {problem && (
                      <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
                        <span className="font-bold text-foreground uppercase tracking-wider text-[10px] block mb-1">
                          Problem Statement
                        </span>
                        <p className="text-muted-foreground leading-relaxed">{problem}</p>
                      </div>
                    )}
                    {contribution && (
                      <div className="p-3 rounded-2xl bg-primary/[0.05] border border-primary/15">
                        <span className="font-bold text-blue-300 uppercase tracking-wider text-[10px] block mb-1">
                          My Engineering Contribution
                        </span>
                        <p className="text-muted-foreground leading-relaxed">{contribution}</p>
                      </div>
                    )}
                  </div>

                  {/* E. Key Capabilities */}
                  {features.length > 0 && (
                    <div className="space-y-1.5">
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        Implemented Capabilities
                      </h4>
                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                        {features.slice(0, 3).map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 shrink-0" />
                            <span>
                              <strong className="text-foreground font-semibold">{feat.title}:</strong> {feat.desc}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* D. Compact Technology Tags */}
                  {techList.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {techList.slice(0, 7).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 bg-background/70 text-foreground/90 rounded-lg text-[11px] font-medium border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                      {techList.length > 7 && (
                        <span className="px-2.5 py-1 bg-white/5 text-muted-foreground rounded-lg text-[11px] font-semibold border border-white/5">
                          +{techList.length - 7} more
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* H. Verified Links & Explore Trigger */}
                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => openProjectModal(project)}
                    aria-label={`Explore architecture and engineering details for ${title}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-colors cursor-pointer"
                  >
                    Explore
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {meta.github && (
                      <a
                        href={String(meta.github)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${title} GitHub repository`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-foreground transition-colors"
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
                        aria-label={`${title} ${String(meta.demo_label || 'Live Demo')}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-secondary/10 hover:bg-secondary/20 border border-secondary/25 text-xs font-semibold text-secondary transition-colors"
                      >
                        <ExternalLink size={13} aria-hidden="true" />
                        <span>Live</span>
                      </a>
                    )}
                    {meta.docs && (
                      <a
                        href={String(meta.docs)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${title} README documentation`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <BookOpen size={13} aria-hidden="true" />
                        <span>Docs</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Explore Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/85 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel p-6 sm:p-10 rounded-[2rem] z-10 border border-white/15 shadow-2xl"
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details modal"
                className="sticky top-0 float-right p-2.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors border border-white/10 text-foreground cursor-pointer z-20"
              >
                <X size={20} aria-hidden="true" />
              </button>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                {selectedProject.description.data.category && (
                  <span className="px-3 py-1 rounded-full bg-primary/15 text-blue-300 text-xs font-bold border border-primary/25">
                    {String(selectedProject.description.data.category)}
                  </span>
                )}
                {selectedProject.description.data.status && (
                  <span className="px-3 py-1 rounded-full bg-secondary/15 text-secondary text-xs font-semibold border border-secondary/25">
                    {String(selectedProject.description.data.status)}
                  </span>
                )}
              </div>

              <h2 id="project-modal-title" className="text-3xl sm:text-4xl font-bold mb-3 pr-12 text-foreground">
                {String(selectedProject.description.data.title || selectedProject.name)}
              </h2>

              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                {String(selectedProject.description.data.short_description || '')}
              </p>

              {/* Screenshots & Architecture */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {selectedProject.screenshots && selectedProject.screenshots.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-[#070B14]">
                      <Image
                        src={selectedProject.screenshots[modalShotIdx % selectedProject.screenshots.length].src}
                        alt={selectedProject.screenshots[modalShotIdx % selectedProject.screenshots.length].label}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 768px) 92vw, 420px"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="truncate font-medium">
                        {selectedProject.screenshots[modalShotIdx % selectedProject.screenshots.length].label}
                      </span>
                      {selectedProject.screenshots.length > 1 && (
                        <div className="flex gap-1.5 shrink-0">
                          {selectedProject.screenshots.map((s, idx) => (
                            <button
                              key={s.name}
                              type="button"
                              onClick={() => setModalShotIdx(idx)}
                              className={`px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer ${
                                idx === modalShotIdx
                                  ? 'bg-primary text-white'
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
                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                      <Cpu size={14} aria-hidden="true" /> Public Preview Note
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Dashboard views sit behind JWT login protection in the live deployment; inspected React modules and Spring Boot services are verifiable directly via the source repository links below.
                    </p>
                  </div>
                )}

                {Array.isArray(selectedProject.description.data.architecture) && (
                  <ArchitectureDiagram
                    layers={selectedProject.description.data.architecture}
                    projectName={String(selectedProject.description.data.title || selectedProject.name)}
                  />
                )}
              </div>

              {/* Problem, Objective & My Contribution */}
              {(Boolean(selectedProject.description.data.problem) ||
                Boolean(selectedProject.description.data.objective) ||
                Boolean(selectedProject.description.data.contribution)) && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6 text-xs">
                  {Boolean(selectedProject.description.data.problem) && (
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                      <span className="font-bold text-foreground uppercase tracking-wider text-[10px] block mb-1.5">
                        Problem Statement
                      </span>
                      <p className="text-muted-foreground leading-relaxed">
                        {String(selectedProject.description.data.problem)}
                      </p>
                    </div>
                  )}
                  {Boolean(selectedProject.description.data.objective) && (
                    <div className="p-4 rounded-2xl bg-secondary/[0.05] border border-secondary/20">
                      <span className="font-bold text-secondary uppercase tracking-wider text-[10px] block mb-1.5">
                        Objective
                      </span>
                      <p className="text-muted-foreground leading-relaxed">
                        {String(selectedProject.description.data.objective)}
                      </p>
                    </div>
                  )}
                  {Boolean(selectedProject.description.data.contribution) && (
                    <div className="p-4 rounded-2xl bg-primary/[0.05] border border-primary/20">
                      <span className="font-bold text-blue-300 uppercase tracking-wider text-[10px] block mb-1.5">
                        My Contribution
                      </span>
                      <p className="text-muted-foreground leading-relaxed">
                        {String(selectedProject.description.data.contribution)}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Team / Scope Clarification */}
              {selectedProject.description.data.team_context && (
                <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3 text-sm text-amber-200/95">
                  <Info size={18} className="text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="font-bold block text-amber-300 text-xs uppercase tracking-wider mb-1">
                      Team Attribution &amp; Verification Scope
                    </strong>
                    <span>{String(selectedProject.description.data.team_context)}</span>
                  </div>
                </div>
              )}

              <div className="mb-8">
                <PremiumMarkdown compact content={selectedProject.description.content} className="max-w-none" />
              </div>

              {selectedProject.features?.content && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4 text-foreground flex items-center gap-2">
                    <Wrench size={18} className="text-primary" aria-hidden="true" /> Key Engineering Features
                  </h3>
                  <PremiumMarkdown compact content={selectedProject.features.content} className="max-w-none" />
                </div>
              )}

              {parseTechList(selectedProject.techStack?.content).length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-3 text-foreground">Verified Technology Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {parseTechList(selectedProject.techStack?.content).map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {Array.isArray(selectedProject.description.data.evidence) &&
                selectedProject.description.data.evidence.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-xl font-bold mb-4 text-foreground flex items-center gap-2">
                      <FileCode2 size={18} className="text-secondary" aria-hidden="true" /> Inspectable Code Evidence
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(selectedProject.description.data.evidence as ProjectEvidenceItem[]).map((ev) => (
                        <a
                          key={ev.fileLabel}
                          href={ev.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3.5 rounded-2xl bg-white/[0.04] hover:bg-primary/10 border border-white/10 hover:border-primary/40 transition-colors flex flex-col gap-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-foreground">{ev.capability}</span>
                            <ExternalLink size={13} className="text-primary shrink-0" aria-hidden="true" />
                          </div>
                          <span className="text-xs text-muted-foreground">{ev.detail}</span>
                          <span className="text-[11px] font-mono text-secondary mt-1">{ev.fileLabel}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

              <div className="flex flex-wrap gap-3 pt-6 border-t border-white/10">
                {selectedProject.description.data.demo && (
                  <a
                    href={String(selectedProject.description.data.demo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 transition-colors"
                  >
                    {String(selectedProject.description.data.demo_label || 'Live Demo')}
                    <ExternalLink size={17} aria-hidden="true" />
                  </a>
                )}
                {selectedProject.description.data.github && (
                  <a
                    href={String(selectedProject.description.data.github)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 glass-panel rounded-2xl font-bold hover:bg-white/10 transition-colors border border-white/10"
                  >
                    <GithubIcon size={17} /> View GitHub Source
                  </a>
                )}
                {selectedProject.description.data.docs && (
                  <a
                    href={String(selectedProject.description.data.docs)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 glass-panel rounded-2xl font-bold hover:bg-white/10 transition-colors border border-white/10"
                  >
                    <BookOpen size={17} aria-hidden="true" /> README Docs
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
