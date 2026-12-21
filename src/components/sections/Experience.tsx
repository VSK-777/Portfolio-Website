"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { PremiumMarkdown, highlightKeywords } from '@/lib/markdown';
import { Briefcase, Calendar, ExternalLink } from 'lucide-react';
import { SectionIntro } from '@/components/ui/SectionIntro';
import type { MarkdownDocument } from '@/lib/content';

function parseMarkdownLinks(text: string): { label: string; url: string }[] {
  const results: { label: string; url: string }[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    results.push({ label: match[1].trim(), url: match[2].trim() });
  }
  return results;
}

export function Experience({ expData }: { expData: MarkdownDocument | null }) {
  if (!expData) return null;

  const parseExperience = (content: string) => {
    const jobs = [];
    const blocks = content.split(/^##\s+/m).filter(Boolean);

    let introText = '';
    if (!content.trim().startsWith('##') && blocks.length > 0) {
      introText = blocks.shift() || '';
    }

    let allParsedSuccessfully = true;

    for (const block of blocks) {
      const lines = block.trim().split('\n');
      const title = lines[0].trim();

      const metaLineIdx = lines.findIndex((l) => l.includes('**') && l.includes('|') && l.includes('*'));

      if (metaLineIdx !== -1) {
        const metaLine = lines[metaLineIdx];
        const companyMatch = metaLine.match(/\*\*(.*?)\*\*/);
        const dateMatch = metaLine.match(/\*(.*?)\*(?!\*)/);

        const company = companyMatch ? companyMatch[1].trim() : 'Organization';

        let date = '';
        const parts = metaLine.split('|');
        if (parts.length > 1) {
          date = parts[1].replace(/\*/g, '').trim();
        } else if (dateMatch) {
          date = dateMatch[1].trim();
        }

        const rawBullets = lines
          .slice(metaLineIdx + 1)
          .filter((l) => l.trim().startsWith('-') || l.trim().startsWith('*'))
          .map((l) => l.replace(/^[-*]\s*/, '').trim());

        const links: { label: string; url: string }[] = [];
        const structuredBullets: { heading?: string; body: string }[] = [];

        for (const bullet of rawBullets) {
          if (/^\*\*Links:\*\*/i.test(bullet)) {
            links.push(...parseMarkdownLinks(bullet));
            continue;
          }
          const headingMatch = bullet.match(/^\*\*(.*?):\*\*\s*(.*)$/);
          if (headingMatch) {
            structuredBullets.push({
              heading: headingMatch[1].trim(),
              body: headingMatch[2].replace(/\*\*/g, '').trim(),
            });
          } else {
            structuredBullets.push({ body: bullet.replace(/\*\*/g, '') });
          }
        }

        const otherContent = lines
          .slice(metaLineIdx + 1)
          .filter((l) => !l.trim().startsWith('-') && !l.trim().startsWith('*'))
          .join('\n');

        jobs.push({ title, company, date, bullets: structuredBullets, links, otherContent });
      } else {
        allParsedSuccessfully = false;
        break;
      }
    }

    return { introText, jobs, isSuccess: allParsedSuccessfully && jobs.length > 0 };
  };

  const { introText, jobs, isSuccess } = parseExperience(expData.content);

  return (
    <section id="experience" className="py-28 lg:py-32 relative">
      <div className="section-container">
        <SectionIntro
          label="Career Path"
          title="Professional Experience"
          subtitle="Verified remote internships covering task-based REST API engineering, schema migrations, AI integration, and verified deliverables."
          alignment="center"
        />

        {isSuccess ? (
          <div className="max-w-5xl mx-auto">
            {introText && <PremiumMarkdown content={introText} className="mb-12" />}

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
                    <Briefcase size={20} aria-hidden="true" />
                  </div>

                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-panel p-6 sm:p-8 rounded-[2rem] hover:border-primary/30 transition-colors flex flex-col justify-between">
                    <div className="flex flex-col mb-4">
                      <h3 className="text-2xl font-bold text-foreground">{job.title}</h3>
                      <div className="text-primary font-medium text-base sm:text-lg mt-0.5">{job.company}</div>
                      <div className="flex items-center gap-2 text-muted-foreground mt-2 text-sm">
                        <Calendar size={14} aria-hidden="true" />
                        {job.date}
                      </div>
                    </div>

                    {job.bullets.length > 0 && (
                      <ul className="space-y-3 mt-4 text-sm">
                        {job.bullets.map((bullet, i) => (
                          <li key={i} className="flex gap-3 text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                            <span className="flex-1 leading-relaxed">
                              {bullet.heading && (
                                <strong className="text-foreground font-semibold">{bullet.heading}: </strong>
                              )}
                              {highlightKeywords(bullet.body)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {job.links.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/10">
                        {job.links.map((lnk) => (
                          <a
                            key={lnk.label}
                            href={lnk.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/40 text-xs font-semibold text-foreground transition-colors"
                          >
                            <span>{lnk.label}</span>
                            <ExternalLink size={12} className="text-primary" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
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
