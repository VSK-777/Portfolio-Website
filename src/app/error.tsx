"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-10 rounded-3xl max-w-lg text-center"
      >
        <h2 className="text-3xl font-bold mb-4 text-destructive">Something went wrong!</h2>
        <p className="text-muted-foreground mb-8">An unexpected error occurred while rendering this page.</p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => reset()}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
          >
            Try again
          </button>
          <Link href="/" className="px-6 py-3 glass-panel rounded-full font-medium hover:bg-white/5 transition-colors">
            Go Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
