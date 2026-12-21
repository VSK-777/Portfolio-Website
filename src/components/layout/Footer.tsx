"use client";
import React from 'react';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-[100%] blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight mb-2">VAJJHA SAI KRISHNA</h2>
            <p className="text-muted-foreground font-medium text-lg">Building the future, one line of code at a time.</p>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="w-14 h-14 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full flex items-center justify-center text-foreground transition-all duration-300 hover:-translate-y-2 group"
            aria-label="Scroll to top"
          >
            <ArrowUp size={24} className="group-hover:text-primary transition-colors" />
          </button>
        </div>
        
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Vajjha Sai Krishna. All rights reserved.</p>
          <div className="flex gap-6">
             <a href="#about" className="hover:text-foreground transition-colors font-medium">About</a>
             <a href="#projects" className="hover:text-foreground transition-colors font-medium">Projects</a>
             <a href="#contact" className="hover:text-foreground transition-colors font-medium">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
