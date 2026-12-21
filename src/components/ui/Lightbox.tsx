"use client";
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface LightboxProps {
  isOpen: boolean;
  images: { src: string; caption?: string; isPdf?: boolean }[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function Lightbox({ isOpen, images, currentIndex, onClose, onNext, onPrev }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={currentImage.caption || 'Achievement preview'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      >
        <button 
          className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10 bg-black/50 p-2 rounded-full"
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          aria-label="Close lightbox"
        >
          <X size={28} />
        </button>

        {images.length > 1 && (
          <button 
            className="absolute left-6 text-white/70 hover:text-white transition-colors z-10 bg-black/50 p-3 rounded-full hidden md:block"
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            aria-label="Previous image"
          >
            <ChevronLeft size={32} />
          </button>
        )}

        <motion.div 
          className="relative max-w-[90vw] max-h-[90vh] flex flex-col items-center w-full h-[85vh] md:w-[70vw]"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {currentImage.isPdf ? (
            <div className="w-full h-full bg-white rounded-xl overflow-hidden relative">
              <object data={`${currentImage.src}#toolbar=0`} type="application/pdf" className="w-full h-full rounded-xl" />
            </div>
          ) : (
            <div className="relative w-full h-full">
              <Image
                src={currentImage.src}
                alt={currentImage.caption || 'Achievement image'}
                fill
                className="object-contain"
                sizes="90vw"
                priority
              />
            </div>
          )}
          {currentImage.caption && (
            <div className="mt-4 text-white text-center text-lg max-w-2xl bg-black/50 px-6 py-2 rounded-full backdrop-blur-md shrink-0">
              {currentImage.caption}
            </div>
          )}
        </motion.div>

        {images.length > 1 && (
          <button 
            className="absolute right-6 text-white/70 hover:text-white transition-colors z-10 bg-black/50 p-3 rounded-full hidden md:block"
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            aria-label="Next image"
          >
            <ChevronRight size={32} />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
