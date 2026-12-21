"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { PremiumMarkdown, highlightKeywords } from '@/lib/markdown';
import { Briefcase, Calendar } from 'lucide-react';
import { SectionIntro } from '@/components/ui/SectionIntro';
import type { MarkdownDocument } from '@/lib/content';

export function Experience({ expData }: { expData: MarkdownDocument | null }) {
  if (!expData) return null;

  // Robust Markdown Parser
  const parseExperience = (content: string) => {
    const jobs = [];
    const blocks = content.split(/^##\s+/m).filter(Boolean);
    
    // The first block might just be introductory text before any ## headings
    let introText = "";
    if (!content.trim().startsWith("##") && blocks.length > 0) {
       introText = blocks.shift() || "";
    }

    let allParsedSuccessfully = true;

    for (const block of blocks) {
      const lines = block.trim().split('\n');
      const title = lines[0].trim();
      
      // Look for **Company** | *Date* format
      const metaLineIdx = lines.findIndex(l => l.includes('**') && l.includes('|') && l.includes('*'));
      
      if (metaLineIdx !== -1) {
        const metaLine = lines[metaLineIdx];
        const companyMatch = metaLine.match(/\*\*(.*?)\*\*/);
        const dateMatch = metaLine.match(/\*(.*?)\*(?!\*)/); // match single asterisk
        
        const company = companyMatch ? companyMatch[1].trim() : "Unknown Company";
        
        // Find the date (it could be in italics, or just after the pipe)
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

        jobs.push({ title, company, date, bullets, otherContent });
      } else {
        // We failed to parse this block strictly. 
        allParsedSuccessfully = false;
        break;
      }
    }

    return { introText, jobs, isSuccess: allParsedSuccessfully && jobs.length > 0 };
  };

  const { introText, jobs, isSuccess } = parseExperience(expData.content);

  return (
    <section id="experience" className="py-32 relative">
      <div className="section-container">
        <SectionIntro 
          label="Career Path"
          title="Professional Experience"
          subtitle="A timeline of my roles, responsibilities, and the impact I've delivered across organizations."
          alignment="center"
        />

        {isSuccess ? (
          <div className="max-w-5xl mx-auto">
            {introText && (
               <PremiumMarkdown content={introText} className="mb-12" />
            )}
            
            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
              {jobs.map((job, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-background bg-muted text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110">
                    <Briefcase size={20} />
                  </div>
                  
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-panel p-8 rounded-[2rem] hover:border-primary/30 transition-colors md:min-h-[430px] flex flex-col justify-between">
                    <div className="flex flex-col mb-4">
                      <h3 className="text-2xl font-bold text-foreground">{job.title}</h3>
                      <div className="text-primary font-medium text-lg">{job.company}</div>
                      <div className="flex items-center gap-2 text-muted-foreground mt-2 text-sm">
                         <Calendar size={14} />
                         {job.date}
                      </div>
                    </div>
                    
                    {job.bullets.length > 0 && (
                      <ul className="space-y-3 mt-6">
                        {job.bullets.map((bullet, i) => (
                          <li key={i} className="flex gap-3 text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2.5 shrink-0" />
                            <span className="flex-1 leading-relaxed">{highlightKeywords(bullet)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    
                    {job.otherContent && (
                       <div className="mt-4 text-muted-foreground text-sm">
                         <PremiumMarkdown content={job.otherContent} />
                       </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel p-10 rounded-[2.5rem]"
          >
            <PremiumMarkdown content={expData.content} />
          </motion.div>
        )}
      </div>
    </section>
  );
}
