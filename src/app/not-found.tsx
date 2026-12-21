"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel p-12 rounded-3xl max-w-lg text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none"></div>
        <div className="relative z-10 flex flex-col items-center">
          <FileQuestion size={64} className="text-primary mb-6" />
          <h2 className="text-4xl font-bold mb-4">404 - Not Found</h2>
          <p className="text-muted-foreground mb-8 text-lg">We couldn&apos;t find the page you were looking for.</p>
          <Link href="/" className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25">
            Return Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
