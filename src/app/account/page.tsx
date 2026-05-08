"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { User } from "lucide-react";

export default function AccountPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background flex flex-col items-center justify-center min-h-[70vh] pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md px-6 w-full"
        >
          <div className="w-16 h-16 mx-auto bg-surface rounded-full flex items-center justify-center mb-8 text-gold">
            <User className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-serif text-foreground mb-8">Client Portal</h1>
          
          <form className="flex flex-col gap-4 text-left">
            <div>
              <label className="text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Email Address</label>
              <input type="email" className="w-full bg-surface border border-border px-4 py-3 text-foreground focus:border-gold outline-none transition-colors" />
            </div>
            <div className="mb-4">
              <label className="text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Password</label>
              <input type="password" className="w-full bg-surface border border-border px-4 py-3 text-foreground focus:border-gold outline-none transition-colors" />
            </div>
            <button type="submit" className="w-full bg-foreground text-background py-4 tracking-widest uppercase text-sm hover:bg-gold transition-colors">
              Sign In
            </button>
          </form>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
