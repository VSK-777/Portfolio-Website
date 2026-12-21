"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Eye, Briefcase, GraduationCap, Award, MapPin } from 'lucide-react';
import Image from 'next/image';

import { SectionIntro } from '@/components/ui/SectionIntro';

export function ResumePreview() {
  return (
    <section id="resume" className="py-32 relative bg-card/50 border-y border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none"></div>
      <div className="section-container relative z-10">
        
        <SectionIntro 
          label="Resume"
          title="Resume"
          subtitle="A high-level overview of my professional timeline, education, and technical competencies."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           {/* Left side: Digital PDF Preview */}
           <motion.div 
             initial={{ opacity: 0, x: -20, rotateY: 10 }}
             whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.7 }}
             className="relative"
           >
             <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary blur-3xl opacity-20 -z-10 rounded-full"></div>
             
             <div className="aspect-[1/1.414] bg-white rounded-lg shadow-2xl overflow-hidden relative border-8 border-white/10 group">
                <Image
                  src="/portfolio-assets/VSK Resume Preview.png"
                  alt="Vajjha Sai Krishna Resume Preview"
                  fill
                  quality={50}
                  className="object-cover object-top transition-all duration-500 blur-[2.5px] group-hover:blur-[4px]"
                  sizes="(max-width: 1024px) 92vw, 568px"
                />
                <div className="absolute inset-0 bg-slate-950/15 group-hover:bg-slate-950/35 transition-colors z-10 duration-500"></div>

                {/* Hover CTA overlay */}
                <a
                  href="/portfolio-assets/VSK Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]"
                >
                   <span className="bg-primary text-white p-4 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                     <Eye size={24} />
                   </span>
                   <span className="mt-3 px-4 py-1.5 rounded-full bg-black/80 text-white text-sm font-bold tracking-wide backdrop-blur-md">View Full PDF</span>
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
               <FileText size={14} /> Resume
             </div>
             
             <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">Fast Facts & <br/> <span className="gradient-text">Quick Overview</span></h2>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 auto-rows-fr">
                <div className="glass-panel p-4 rounded-2xl flex items-start gap-4 border border-white/5 h-full">
                   <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Briefcase size={18} />
                   </div>
                   <div>
                     <h4 className="font-bold text-foreground">Internships</h4>
                     <p className="text-sm text-muted-foreground">InternSpark &amp; TechnoHacks, 2026</p>
                   </div>
                </div>
                <div className="glass-panel p-4 rounded-2xl flex items-start gap-4 border border-white/5 h-full">
                   <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                      <GraduationCap size={18} />
                   </div>
                   <div>
                     <h4 className="font-bold text-foreground">B.Tech CSE</h4>
                     <p className="text-sm text-muted-foreground">CGPA: 8.86 (2024 - 2028)</p>
                   </div>
                </div>
                <div className="glass-panel p-4 rounded-2xl flex items-start gap-4 border border-white/5 h-full">
                   <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500 shrink-0">
                      <Award size={18} />
                   </div>
                   <div>
                     <h4 className="font-bold text-foreground">DSA Practice</h4>
                     <p className="text-sm text-muted-foreground">2,000+ CodeChef · 250+ LeetCode</p>
                   </div>
                </div>
                <div className="glass-panel p-4 rounded-2xl flex items-start gap-4 border border-white/5 h-full">
                   <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 shrink-0">
                      <MapPin size={18} />
                   </div>
                   <div>
                     <h4 className="font-bold text-foreground">Location</h4>
                     <p className="text-sm text-muted-foreground">Mangalagiri, A.P., India</p>
                   </div>
                </div>
             </div>

             <div className="flex flex-col sm:flex-row gap-4">
                <a href="/portfolio-assets/VSK Resume.pdf" download className="flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] hover:-translate-y-1 group">
                   <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                   Download Resume
                </a>
                <a href="/portfolio-assets/VSK Resume.pdf" target="_blank" className="flex items-center justify-center gap-3 px-8 py-4 glass-panel rounded-2xl font-bold hover:bg-white/10 transition-all hover:-translate-y-1 border border-white/10">
                   <Eye size={20} />
                   View PDF
                </a>
             </div>
           </motion.div>
        </div>
      </div>
    </section>
  );
}
