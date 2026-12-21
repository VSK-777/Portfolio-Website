"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { PremiumMarkdown } from '@/lib/markdown';
import { Code2, Terminal, Quote } from 'lucide-react';
import { SectionIntro } from '@/components/ui/SectionIntro';
import type { MarkdownDocument } from '@/lib/content';

export function About({ aboutData }: { aboutData: MarkdownDocument | null }) {
  if (!aboutData) return null;

  return (
    <section id="about" className="py-32 relative">
      <div className="section-container">
        <SectionIntro 
          label="About Me"
          title="The Engineer Behind the Code"
          subtitle="Building scalable software through clean architecture, continuous learning, and thoughtful engineering."
          alignment="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Premium Profile Card */}
            <div className="glass-panel p-2 rounded-[2rem] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="aspect-[4/5] bg-muted rounded-[1.5rem] overflow-hidden relative border border-white/5">
                <Image 
                  src="/portfolio-assets/Profile/profile.jpeg" 
                  alt="Vajjha Sai Krishna" 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105" 
                  sizes="(max-width: 1024px) 92vw, 460px"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <a 
                 href="https://www.codechef.com/users/v_sai_krishna" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="glass-panel p-6 rounded-2xl flex flex-col justify-center items-center text-center group hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 relative overflow-hidden"
               >
                 <Code2 size={28} className="text-primary mb-3 group-hover:scale-110 transition-transform" />
                 <span className="text-3xl font-bold mb-1">2000+</span>
                 <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold mb-4">CodeChef Problems</span>
                 <div className="flex items-center gap-1 text-[10px] font-bold text-primary opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all uppercase tracking-widest absolute bottom-4">
                   <span>View Profile</span>
                   <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
                 </div>
               </a>
               <a 
                 href="https://leetcode.com/u/VAJJHA_SAI_KRISHNA/" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="glass-panel p-6 rounded-2xl flex flex-col justify-center items-center text-center group hover:border-secondary/50 hover:bg-secondary/5 transition-all duration-300 relative overflow-hidden"
               >
                 <Terminal size={28} className="text-secondary mb-3 group-hover:scale-110 transition-transform" />
                 <span className="text-3xl font-bold mb-1">250+</span>
                 <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold mb-4">LeetCode Problems</span>
                 <div className="flex items-center gap-1 text-[10px] font-bold text-secondary opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all uppercase tracking-widest absolute bottom-4">
                   <span>View Profile</span>
                   <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
                 </div>
               </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-7 flex flex-col h-full"
          >
            {/* Engineering Philosophy Quote */}
            <div className="mb-12 relative">
               <Quote className="absolute -top-4 -left-6 text-primary/20 w-16 h-16 rotate-180 -z-10" />
               <p className="text-2xl md:text-3xl font-medium leading-relaxed tracking-tight">
                 &ldquo;I believe the future is built by those who transform ideas into intelligent, impactful solutions through continuous learning and innovation.&rdquo;
               </p>
            </div>
            
            {/* Structured Content replacing raw Markdown where possible */}
            <div className="glass-panel p-8 md:p-10 rounded-[2.5rem] bg-gradient-to-b from-white/5 to-transparent border-white/10">
               <PremiumMarkdown content={aboutData.content} />
            </div>
            
            {/* Tech Chips */}
            <div className="mt-12">
               <h4 className="text-sm tracking-widest text-muted-foreground uppercase font-bold mb-6">Core Technologies</h4>
               <div className="flex flex-wrap gap-3">
                  {['Java', 'Spring Boot', 'Spring AI', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'Python'].map(tech => (
                     <span key={tech} className="px-4 py-2 bg-background border border-white/10 rounded-full text-sm font-medium hover:border-primary/50 hover:bg-primary/5 transition-colors cursor-default">
                        {tech}
                     </span>
                  ))}
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
