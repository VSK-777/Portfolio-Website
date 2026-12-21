"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Server, Wrench, Binary, Layers, Sparkles, ShieldCheck } from 'lucide-react';
import { SectionIntro } from '@/components/ui/SectionIntro';
import type { MarkdownDocument } from '@/lib/content';

const getCategoryIcon = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes('language')) return <Code2 size={24} />;
  if (t.includes('backend') || t.includes('framework')) return <Server size={24} />;
  if (t.includes('frontend')) return <Layout size={24} />;
  if (t.includes('database')) return <Database size={24} />;
  if (t.includes('computer science') || t.includes('core')) return <Binary size={24} />;
  if (t.includes('ai') || t.includes('generative')) return <Sparkles size={24} />;
  if (t.includes('testing') || t.includes('observability')) return <ShieldCheck size={24} />;
  if (t.includes('tool')) return <Wrench size={24} />;
  return <Layers size={24} />;
};

export function Skills({ skillsData }: { skillsData: MarkdownDocument | null }) {
  if (!skillsData) return null;

  // Robust parser for skills markdown
  const lines = skillsData.content.split('\n');
  const categories: { title: string; skills: string[] }[] = [];
  let currentCategory: { title: string; skills: string[] } | null = null;

  lines.forEach((line: string) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('#')) {
      // Handle #, ##, ###
      currentCategory = { title: trimmed.replace(/^#+\s*/, ''), skills: [] };
      categories.push(currentCategory);
    } else if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
      const skill = trimmed.replace(/^[-*]\s*/, '');
      if (currentCategory) {
        currentCategory.skills.push(skill);
      } else {
        // Fallback if no heading was provided
        currentCategory = { title: 'General Skills', skills: [skill] };
        categories.push(currentCategory);
      }
    }
  });

  if (categories.length === 0) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section id="skills" className="py-32 relative bg-card/30">
      <div className="section-container">
        <SectionIntro 
          label="Arsenal"
          title="Technology Ecosystem"
          subtitle="A comprehensive toolkit of languages, frameworks, and architectural patterns used to solve complex engineering problems."
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr"
        >
          {categories.map((category, index) => (
            <motion.div key={index} variants={itemVariants} className="glass-panel p-8 rounded-[2rem] group hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-500"></div>
              
              <div className="w-14 h-14 bg-background/50 rounded-2xl flex items-center justify-center mb-6 text-foreground group-hover:text-primary transition-colors border border-white/5">
                {getCategoryIcon(category.title)}
              </div>
              
              <h3 className="text-2xl font-bold mb-6 text-foreground">{category.title}</h3>
              
              <div className="flex flex-wrap gap-3 relative z-10">
                {category.skills.map((skill, i) => (
                  <span key={i} className="px-4 py-2 bg-muted/80 text-muted-foreground rounded-xl text-sm font-medium hover:bg-primary hover:text-white transition-all cursor-default shadow-sm border border-white/5">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
