"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background flex flex-col items-center justify-center min-h-[70vh] pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl px-6"
        >
          <h1 className="text-4xl font-serif text-foreground mb-6">The Atelier</h1>
          <p className="text-muted-foreground leading-relaxed font-light mb-8">
            VELORÉ represents the intersection of algorithmic precision and uncompromising craftsmanship. 
            We engineer elegance for the modern vanguard.
          </p>
          <div className="h-[1px] w-24 bg-gold mx-auto" />
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
