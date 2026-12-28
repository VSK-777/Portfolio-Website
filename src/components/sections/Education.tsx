"use client";
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PremiumMarkdown, highlightKeywords } from '@/lib/markdown';
import { GraduationCap, Calendar, Award } from 'lucide-react';

import { SectionIntro } from '@/components/ui/SectionIntro';
import type { MarkdownDocument } from '@/lib/content';

export function Education({ eduData }: { eduData: MarkdownDocument | null }) {
  const prefersReducedMotion = useReducedMotion();

  if (!eduData) return null;

  // Robust Markdown Parser for Education
  const parseEducation = (content: string) => {
    const schools = [];
    const blocks = content.split(/^##\s+/m).filter(Boolean);
    
    let introText = "";
    if (!content.trim().startsWith("##") && blocks.length > 0) {
       introText = blocks.shift() || "";
    }

    let allParsedSuccessfully = true;

    for (const block of blocks) {
      const lines = block.trim().split('\n');
      const degree = lines[0].trim();
      
      const metaLineIdx = lines.findIndex(l => l.includes('**') && l.includes('|') && l.includes('*'));
      
      if (metaLineIdx !== -1) {
        const metaLine = lines[metaLineIdx];
        const instMatch = metaLine.match(/\*\*(.*?)\*\*/);
        const dateMatch = metaLine.match(/\*(.*?)\*(?!\*)/);
        
        const institution = instMatch ? instMatch[1].trim() : "Unknown Institution";
        
        let date = "";
        const parts = metaLine.split('|');
        if (parts.length > 1) {
            date = parts[1].replace(/\*/g, '').trim();
        } else if (dateMatch) {
            date = dateMatch[1].trim();
        }

        const bulletLines = lines.slice(metaLineIdx + 1).filter(l => l.trim().startsWith('-') || l.trim().startsWith('*'));
        const bullets = bulletLines.map(l => l.replace(/^[-*]\s*/, '').trim());
        
        const otherContent = lines.slice(metaLineIdx + 1).filter(l => !l.trim().startsWith('-') && !l.trim().startsWith('*')).join('\n');

        // Try to extract CGPA/Percentage for special highlight
        let score = "";
        const remainingBullets = [];
        const semesterPerformances: {sem: string, sgpa: string}[] = [];

        for (const b of bullets) {
           if (
             b.toLowerCase().includes('cgpa') ||
             b.toLowerCase().includes('secured') ||
             b.toLowerCase().includes('percentage') ||
             b.toLowerCase().startsWith('**status') ||
             b.toLowerCase().startsWith('status:')
           ) {
             score = b.replace(/\*\*(.*?)\*\*/g, '$1').trim();
           } else if (b.toLowerCase().includes('semester performance')) {
             const text = b.replace(/\*\*(.*?)\*\*/g, '').replace(':', '').trim();
             const sems = text.split(',');
             for (const s of sems) {
               const match = s.match(/(.*?)\s*\((.*?)\)/);
               if (match) {
                 semesterPerformances.push({ sem: match[1].trim(), sgpa: match[2].trim() });
               }
             }
           } else {
             remainingBullets.push(b.replace(/\*\*/g, ''));
           }
        }

        schools.push({ degree, institution, date, score, semesterPerformances, bullets: remainingBullets, otherContent });
      } else {
        allParsedSuccessfully = false;
        break;
      }
    }

    return { introText, schools, isSuccess: allParsedSuccessfully && schools.length > 0 };
  };

  const { introText, schools, isSuccess } = parseEducation(eduData.content);

  return (
    <section id="education" className="py-28 lg:py-32 relative bg-card/30">
      <div className="section-container">
        <SectionIntro 
          label="Academic Foundation"
          title="Education"
          subtitle="Formal academic training and degrees that provide the theoretical foundation for my engineering work."
        />

        {isSuccess ? (
          <div className="max-w-5xl mx-auto">
            {introText && (
               <PremiumMarkdown content={introText} className="mb-12 text-left" />
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 auto-rows-fr">
              {schools.map((school, index) => (
                <motion.div 
                  key={index}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={prefersReducedMotion ? { duration: 0 } : { delay: index * 0.1 }}
                  className={`glass-panel p-6 sm:p-8 rounded-[2rem] hover:border-secondary/30 transition-all duration-500 relative overflow-hidden group h-full flex flex-col justify-center ${
                    index === 0 || school.degree.toLowerCase().includes('minor') ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl group-hover:bg-secondary/20 transition-colors duration-500"></div>
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                    <div className="min-w-0">
                      <div className="flex items-start sm:items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-background/50 rounded-xl flex items-center justify-center text-secondary border border-white/5 shrink-0">
                          <GraduationCap size={20} aria-hidden="true" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                          {school.degree.includes('(Class ') ? (
                            <>
                              {school.degree.slice(0, school.degree.indexOf(' (Class '))}
                              <span className="block whitespace-nowrap">
                                {school.degree.slice(school.degree.indexOf('(Class '))}
                              </span>
                            </>
                          ) : (
                            school.degree
                          )}
                        </h3>
                      </div>
                      
                      <div className="text-primary font-medium text-base sm:text-lg mb-2">{school.institution}</div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-6">
                         <Calendar size={14} aria-hidden="true" />
                         {school.date}
                      </div>
                      
                      {school.bullets.length > 0 && (
                        <ul className="space-y-3">
                          {school.bullets.map((bullet, i) => (
                            <li key={i} className="flex gap-3 text-muted-foreground text-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-secondary/50 mt-1.5 shrink-0" />
                              <span className="flex-1 leading-relaxed">{highlightKeywords(bullet)}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {school.semesterPerformances.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2" aria-label="Semester SGPA performance">
                          {school.semesterPerformances.map((item, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-muted-foreground"
                            >
                              <span className="font-medium text-foreground/85">{item.sem}:</span>
                              <span>{item.sgpa}</span>
                            </span>
                          ))}
                        </div>
                      )}
                      
                      {school.otherContent && (
                         <div className="mt-4 text-muted-foreground text-sm">
                           <PremiumMarkdown content={school.otherContent} />
                         </div>
                      )}
                    </div>
                    
                    {school.score && (
                      <div className="shrink-0 glass-panel px-6 py-6 rounded-2xl border-secondary/20 bg-secondary/5 flex flex-col items-center justify-center gap-1 md:w-[190px] md:min-h-[126px] text-center">
                        <Award size={24} className="text-secondary mb-2" aria-hidden="true" />
                        <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Achievement</span>
                        <span className="text-xl font-bold text-foreground">{highlightKeywords(school.score)}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <motion.div 
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5, delay: 0.2 }}
            className="glass-panel p-6 sm:p-10 rounded-[2.5rem] border-r-4 border-r-secondary"
          >
            <PremiumMarkdown content={eduData.content} />
          </motion.div>
        )}
      </div>
    </section>
  );
}
