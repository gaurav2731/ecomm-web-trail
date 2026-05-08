"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Sparkles } from "lucide-react";

export default function AIStylistPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background flex items-center justify-center min-h-screen pt-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-20 h-20 mx-auto mb-8 bg-surface border border-gold/20 rounded-full flex items-center justify-center text-gold shadow-[0_0_50px_rgba(212,175,119,0.1)]"
          >
            <Sparkles className="w-8 h-8" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl font-serif text-foreground mb-6"
          >
            Your AI <span className="italic text-gold">Stylist</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-muted-foreground text-lg mb-12 font-light leading-relaxed"
          >
            The stylist engine is currently calibrating. Soon, it will analyze your distinct profile to curate pieces that perfectly align with your aesthetic.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="inline-flex items-center gap-4 bg-surface border border-border px-8 py-4">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-gold"></span>
              </span>
              <span className="text-sm tracking-widest uppercase text-muted-foreground">System Initializing</span>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
