"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Server, Wrench, Binary, Layers, Sparkles, ShieldCheck, Cloud } from 'lucide-react';
import { SectionIntro } from '@/components/ui/SectionIntro';
import type { MarkdownDocument } from '@/lib/content';

type SkillTier = 'Projects' | 'Working' | 'Tools';

interface ParsedSkill {
  label: string;
  tier: SkillTier;
}

const getCategoryIcon = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes('language') || t.includes('computer science')) return <Code2 size={24} aria-hidden="true" />;
  if (t.includes('backend')) return <Server size={24} aria-hidden="true" />;
  if (t.includes('frontend')) return <Layout size={24} aria-hidden="true" />;
  if (t.includes('database') || t.includes('infrastructure')) return <Database size={24} aria-hidden="true" />;
  if (t.includes('devops') || t.includes('cloud')) return <Cloud size={24} aria-hidden="true" />;
  if (t.includes('generative') || t.includes('ai')) return <Sparkles size={24} aria-hidden="true" />;
  if (t.includes('testing') || t.includes('monitoring')) return <ShieldCheck size={24} aria-hidden="true" />;
  if (t.includes('tool')) return <Wrench size={24} aria-hidden="true" />;
  if (t.includes('core')) return <Binary size={24} aria-hidden="true" />;
  return <Layers size={24} aria-hidden="true" />;
};

function parseSkillItem(raw: string): ParsedSkill {
  const match = raw.match(/^(.*?)\s*\[(Projects|Working|Tools)\]\s*$/i);
  if (match) {
    const rawTier = match[2].toLowerCase();
    const tier: SkillTier =
      rawTier === 'projects' ? 'Projects' : rawTier === 'working' ? 'Working' : 'Tools';
    return { label: match[1].trim(), tier };
  }
  return { label: raw.trim(), tier: 'Projects' };
}

const TIER_STYLES: Record<SkillTier, string> = {
  Projects:
    'bg-primary/15 text-foreground border-primary/30 hover:bg-primary hover:text-white',
  Working:
    'bg-secondary/10 text-secondary border-secondary/25 hover:bg-secondary/20',
  Tools:
    'bg-muted/80 text-muted-foreground border-white/10 hover:text-foreground hover:border-white/25',
};

export function Skills({ skillsData }: { skillsData: MarkdownDocument | null }) {
  if (!skillsData) return null;

  const lines = skillsData.content.split('\n');
  const categories: { title: string; skills: ParsedSkill[] }[] = [];
  let currentCategory: { title: string; skills: ParsedSkill[] } | null = null;

  lines.forEach((line: string) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('#')) {
      currentCategory = { title: trimmed.replace(/^#+\s*/, ''), skills: [] };
      categories.push(currentCategory);
    } else if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
      const parsed = parseSkillItem(trimmed.replace(/^[-*]\s*/, ''));
      if (currentCategory) {
        currentCategory.skills.push(parsed);
      } else {
        currentCategory = { title: 'General Skills', skills: [parsed] };
        categories.push(currentCategory);
      }
    }
  });

  if (categories.length === 0) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section id="skills" className="py-28 lg:py-32 relative bg-card/30">
      <div className="section-container">
        <SectionIntro
          label="Technical Stack"
          title="Engineering Skills & Technologies"
          subtitle="Technologies I have applied across personal projects, internship deliverables, and hands-on development."
        />

        {/* Credibility Tier Legend (replaces artificial proficiency bars) */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12 text-xs font-semibold">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/15 text-foreground border border-primary/30">
            <span className="w-2 h-2 rounded-full bg-primary" /> Used in Projects
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 text-secondary border border-secondary/25">
            <span className="w-2 h-2 rounded-full bg-secondary" /> Working Knowledge
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/80 text-muted-foreground border border-white/10">
            <span className="w-2 h-2 rounded-full bg-muted-foreground" /> Tools &amp; Platforms
          </span>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {categories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-panel p-6 sm:p-7 rounded-[1.75rem] group hover:border-primary/50 transition-all duration-500 hover:-translate-y-1.5 relative overflow-hidden h-full flex flex-col"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-500" />

              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-10 h-10 bg-background/50 rounded-xl flex items-center justify-center text-primary border border-white/10 shrink-0">
                  {getCategoryIcon(category.title)}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-foreground leading-snug">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2 relative z-10 content-start">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1.5 rounded-xl text-xs sm:text-[13px] font-medium transition-colors cursor-default border ${TIER_STYLES[skill.tier]}`}
                  >
                    {skill.label}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Concise Project-Evidence Traceability */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 text-xs text-muted-foreground">
          <span className="font-semibold text-foreground/90">Verified Source Evidence:</span>
          <a
            href="https://github.com/VSK-777/ArogyaMitra"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-foreground/90 transition-colors"
          >
            ArogyaMitra
          </a>
          <a
            href="https://github.com/VSK-777/AIAlgoCoach"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-foreground/90 transition-colors"
          >
            AIAlgoCoach
          </a>
          <a
            href="https://github.com/VSK-777/TechnoHacks-Internship"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-foreground/90 transition-colors"
          >
            TechnoHacks / VSK AI Connect
          </a>
          <a
            href="https://github.com/VSK-777/InternSpark-Internship"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-foreground/90 transition-colors"
          >
            InternSpark
          </a>
        </div>
      </div>
    </section>
  );
}
