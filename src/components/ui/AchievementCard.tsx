"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Award, Shield, CheckCircle2, Trophy, Star, FileText, Eye } from 'lucide-react';
import Image from 'next/image';
import type { AchievementItem } from '@/lib/content';

interface AchievementCardProps {
  achievement: AchievementItem;
  onClickImage: (imageSrc: string, caption: string, isPdf?: boolean) => void;
}

function CategoryIcon({ category }: { category: string }) {
  switch (category) {
    case 'Professional Certifications': return <Shield size={16} className="text-primary" />;
    case 'Badges': return <Star size={16} className="text-secondary" />;
    case 'Awards & Medals': return <Trophy size={16} className="text-yellow-400" />;
    default: return <Award size={16} className="text-primary" />;
  }
}

export function AchievementCard({ achievement, onClickImage }: AchievementCardProps) {
  const { category, data, image, badgeImage, previewImage, pdf } = achievement;
  const isFeatured = data.featured === true || data.featured === "true";

  const cardImage = badgeImage || image || previewImage;
  const hasMedia = Boolean(cardImage || pdf);
  const lightboxTarget = pdf && !badgeImage && !image ? pdf : (badgeImage || image || pdf);
  const lightboxIsPdf = Boolean(pdf && !badgeImage && !image);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className={`relative flex-none w-[310px] sm:w-[350px] h-[490px] snap-start glass-panel rounded-3xl overflow-hidden group hover:border-primary/50 transition-all duration-300 flex flex-col ${isFeatured ? 'border-primary/30 ring-1 ring-primary/20' : 'border-white/10'}`}
    >
      {/* Featured Ribbon */}
      {isFeatured && (
        <div className="absolute top-3 right-3 z-30 bg-primary text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-primary/30 pointer-events-none">
          <Star size={11} fill="currentColor" /> Featured
        </div>
      )}

      {/* Image / Certificate Visual Preview Area */}
      {hasMedia && (
        <div 
          className={`relative w-full h-44 cursor-zoom-in overflow-hidden shrink-0 ${category === 'Badges' ? 'bg-primary/5 p-6 flex items-center justify-center' : ''}`}
          onClick={() => lightboxTarget && onClickImage(lightboxTarget, data.title, lightboxIsPdf)}
        >
          {cardImage ? (
            <div className="relative w-full h-full group-hover:scale-105 transition-transform duration-500 overflow-hidden bg-black/40">
               {/* Blurred ambient reflection behind certificate or medal */}
               <Image src={cardImage} alt="" fill className="object-cover blur-xl opacity-50 scale-125 pointer-events-none" aria-hidden="true" />
               {/* Crisp foreground certificate or medal preview */}
               <Image src={cardImage} alt={data.title} fill className="object-contain relative z-10 p-2 drop-shadow-xl" sizes="(max-width: 768px) 100vw, 350px" />
            </div>
          ) : (
            <div className="relative w-full h-full group-hover:scale-105 transition-transform duration-500 bg-gradient-to-br from-primary/20 via-[#0B1120] to-blue-900/20 flex items-end justify-center px-5 pb-4 pt-10 overflow-hidden">
              <div className="absolute -top-16 -left-16 w-40 h-40 bg-primary/25 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -right-16 w-40 h-40 bg-blue-500/25 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 w-full rounded-2xl border border-white/15 bg-black/50 backdrop-blur-md p-3.5 shadow-xl flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/15 border border-primary/30 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                    <FileText size={11} /> PDF Certificate
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/75 group-hover:text-white transition-colors whitespace-nowrap">
                    <Eye size={12} /> Preview
                  </span>
                </div>
                <div className="text-sm font-bold text-white/95 line-clamp-2 leading-snug">
                  {data.title}
                </div>
                {data.organization && (
                  <div className="text-xs text-muted-foreground truncate">
                    {data.organization}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-3 min-w-0">
          <span className="shrink-0"><CategoryIcon category={category} /></span>
          <span className="text-xs font-bold tracking-wider uppercase text-muted-foreground truncate">{category}</span>
          {data.date && (
            <span className="text-xs text-muted-foreground ml-auto bg-white/5 px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
              {new Date(data.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
            </span>
          )}
        </div>

        <h3 className="font-bold mb-2 text-lg leading-snug line-clamp-2">{data.title}</h3>
        
        {data.organization && (
          <p className="text-primary font-medium text-sm mb-4 flex items-center gap-1">
            {data.organization} {category === 'Professional Certifications' && <CheckCircle2 size={14} className="text-green-500" />}
          </p>
        )}

        <p className="text-muted-foreground text-sm mb-6 flex-grow line-clamp-3">
          {data.description || achievement.content}
        </p>

        {/* Footer/Actions */}
        <div className="mt-auto pt-4 border-t border-white/5 flex flex-wrap gap-3 items-center justify-between">
          {data.skills && (
            <div className="flex flex-wrap gap-2 flex-grow">
              {data.skills.split(',').slice(0, 2).map((skill: string, i: number) => (
                <span key={i} className="text-[10px] font-bold uppercase tracking-wider bg-white/5 text-muted-foreground px-2 py-1 rounded-md">
                  {skill.trim()}
                </span>
              ))}
              {data.skills.split(',').length > 2 && (
                <span className="text-[10px] font-bold text-muted-foreground px-1 py-1">
                  +{data.skills.split(',').length - 2}
                </span>
              )}
            </div>
          )}

          {data.verificationUrl && (
            <a 
              href={data.verificationUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-white bg-primary/20 hover:bg-primary/40 px-3 py-1.5 rounded-full transition-colors ml-auto"
            >
              Verify <ExternalLink size={12} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
