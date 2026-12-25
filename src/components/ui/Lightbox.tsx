"use client";
import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ExternalLink, Download, FileText } from 'lucide-react';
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
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the modal dialog
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocusRef.current && previousFocusRef.current.isConnected) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];
  const pdfTitle = currentImage.caption ? `${currentImage.caption} PDF` : 'Certificate PDF preview';

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={currentImage.caption || 'Achievement preview'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors z-10 bg-black/60 p-2.5 rounded-full border border-white/15 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Close lightbox"
        >
          <X size={26} aria-hidden="true" />
        </button>

        {images.length > 1 && (
          <button
            type="button"
            className="absolute left-6 text-white/70 hover:text-white transition-colors z-10 bg-black/50 p-3 rounded-full hidden md:block cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={32} aria-hidden="true" />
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
            <div className="w-full h-full flex flex-col gap-3">
              <div className="w-full flex-1 bg-slate-900 rounded-xl overflow-hidden relative border border-white/15">
                <object
                  data={`${currentImage.src}#toolbar=0`}
                  type="application/pdf"
                  title={pdfTitle}
                  aria-label={pdfTitle}
                  className="w-full h-full rounded-xl"
                >
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white gap-4">
                    <FileText size={40} className="text-primary" aria-hidden="true" />
                    <p className="text-sm sm:text-base text-white/85 max-w-md">
                      Inline PDF preview is not supported in this browser. Use the options below to view or download the certificate.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={currentImage.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
                      >
                        <ExternalLink size={16} aria-hidden="true" /> Open PDF
                      </a>
                      <a
                        href={currentImage.src}
                        download
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-semibold hover:bg-white/20 border border-white/15 transition-colors"
                      >
                        <Download size={16} aria-hidden="true" /> Download PDF
                      </a>
                    </div>
                  </div>
                </object>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <a
                  href={currentImage.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/20 hover:bg-primary/35 text-white text-xs sm:text-sm font-semibold border border-primary/35 transition-colors"
                >
                  <ExternalLink size={14} aria-hidden="true" /> Open PDF
                </a>
                <a
                  href={currentImage.src}
                  download
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/15 transition-colors"
                >
                  <Download size={14} aria-hidden="true" /> Download
                </a>
              </div>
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
            <div className="mt-4 text-white text-center text-base sm:text-lg max-w-2xl bg-black/50 px-6 py-2 rounded-full backdrop-blur-md shrink-0">
              {currentImage.caption}
            </div>
          )}
        </motion.div>

        {images.length > 1 && (
          <button
            type="button"
            className="absolute right-6 text-white/70 hover:text-white transition-colors z-10 bg-black/50 p-3 rounded-full hidden md:block cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next image"
          >
            <ChevronRight size={32} aria-hidden="true" />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
