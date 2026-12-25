"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Eye, Briefcase, GraduationCap, Award, MapPin } from 'lucide-react';
import Image from 'next/image';
import { SectionIntro } from '@/components/ui/SectionIntro';
import type { ProfileStats } from '@/lib/content';

export function ResumePreview({ stats }: { stats: ProfileStats }) {
  return (
    <section id="resume" className="py-28 lg:py-32 relative bg-card/50 border-y border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      <div className="section-container relative z-10">
        <SectionIntro
          label="Resume"
          title="Resume"
          subtitle="Review or download my verified academic timeline, full-stack & AI projects, and technical qualifications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Digital PDF Preview */}
          <motion.div
            initial={{ opacity: 0, x: -20, rotateY: 10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative max-w-md mx-auto w-full lg:max-w-none"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary blur-3xl opacity-20 -z-10 rounded-full" />

            <div className="aspect-[1/1.414] bg-white rounded-lg shadow-2xl overflow-hidden relative border-8 border-white/10 group">
              <Image
                src="/portfolio-assets/VSK%20Resume%20Preview.png"
                alt="Vajjha Sai Krishna Resume Preview"
                width={1240}
                height={1754}
                quality={50}
                className="w-full h-full object-cover object-top transition-all duration-500 blur-[2.5px] group-hover:blur-[4px]"
                sizes="(max-width: 1024px) 92vw, 568px"
              />
              <div className="absolute inset-0 bg-slate-950/15 group-hover:bg-slate-950/35 transition-colors z-10 duration-500" />

              {/* Accessible overlay CTA */}
              <a
                href="/portfolio-assets/VSK%20Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open full resume PDF in a new tab"
                className="absolute inset-0 z-20 flex flex-col items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 transition-opacity duration-300 backdrop-blur-[1.5px]"
              >
                <span className="bg-primary text-white p-4 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                  <Eye size={24} aria-hidden="true" />
                </span>
                <span className="mt-3 px-4 py-1.5 rounded-full bg-black/85 text-white text-sm font-bold tracking-wide backdrop-blur-md">
                  View Full PDF
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right side: Quick Facts & Download */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-bold tracking-wide uppercase mb-6 w-fit border border-secondary/20">
              <FileText size={14} aria-hidden="true" /> Quick Overview
            </div>

            <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
              Fast Facts &amp; <br /> <span className="gradient-text">At a Glance</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 auto-rows-fr">
              <div className="glass-panel p-4 rounded-2xl flex items-start gap-4 border border-white/5 h-full">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Briefcase size={18} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Internships</h4>
                  <p className="text-sm text-muted-foreground">InternSpark (A+ / LOR) &amp; TechnoHacks, 2026</p>
                </div>
              </div>
              <div className="glass-panel p-4 rounded-2xl flex items-start gap-4 border border-white/5 h-full">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <GraduationCap size={18} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">B.Tech CSE (3-2)</h4>
                  <p className="text-sm text-muted-foreground">VVIT · CGPA: 8.86 (2024 – 2028)</p>
                </div>
              </div>
              <div className="glass-panel p-4 rounded-2xl flex items-start gap-4 border border-white/5 h-full">
                <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500 shrink-0">
                  <Award size={18} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">DSA Practice</h4>
                  <p className="text-sm text-muted-foreground">
                    {stats.codechefSolved} CodeChef · {stats.leetcodeSolved} LeetCode
                  </p>
                </div>
              </div>
              <div className="glass-panel p-4 rounded-2xl flex items-start gap-4 border border-white/5 h-full">
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 shrink-0">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Location</h4>
                  <p className="text-sm text-muted-foreground">Mangalagiri, A.P., India</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/portfolio-assets/VSK%20Resume.pdf"
                download="Vajjha_Sai_Krishna_Resume.pdf"
                aria-label="Download Vajjha Sai Krishna resume as PDF"
                className="flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] hover:-translate-y-1 group"
              >
                <Download size={20} className="group-hover:translate-y-1 transition-transform" aria-hidden="true" />
                Download Resume
              </a>
              <a
                href="/portfolio-assets/VSK%20Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View full resume PDF in a new tab"
                className="flex items-center justify-center gap-3 px-8 py-4 glass-panel rounded-2xl font-bold hover:bg-white/10 transition-all hover:-translate-y-1 border border-white/10"
              >
                <Eye size={20} aria-hidden="true" />
                View Full PDF
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
