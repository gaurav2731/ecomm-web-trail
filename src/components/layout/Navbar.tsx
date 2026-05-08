"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Search, Menu, X, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "glass py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground hover:text-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Desktop Links Left */}
          <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest text-muted-foreground">
            <Link href="/shop" className="hover:text-gold transition-colors">
              Collection
            </Link>
            <Link href="/stylist" className="hover:text-gold transition-colors">
              AI Stylist
            </Link>
            <Link href="/about" className="hover:text-gold transition-colors">
              Atelier
            </Link>
          </nav>

          {/* Logo */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
            <span className="font-serif text-2xl md:text-3xl tracking-[0.2em] text-foreground">
              VELORÉ
            </span>
            <span className="text-[9px] md:text-[10px] tracking-widest uppercase text-gold mt-1">
              Engineered Elegance
            </span>
          </Link>

          {/* Right Icons */}
          <div className="flex items-center gap-6">
            <button className="hidden md:block text-foreground hover:text-gold transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/account" className="hidden md:block text-foreground hover:text-gold transition-colors">
              <User className="w-5 h-5" />
            </Link>
            <Link href="/checkout" className="text-foreground hover:text-gold transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-2 bg-gold text-background text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                1
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-background border-r border-border md:hidden"
          >
            <div className="p-6 flex flex-col h-full">
              <div className="flex justify-between items-center mb-12">
                <span className="font-serif text-2xl tracking-[0.2em] text-foreground">
                  VELORÉ
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-8 text-xl font-serif tracking-wide">
                <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold transition-colors">
                  Collection
                </Link>
                <Link href="/stylist" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold transition-colors">
                  AI Stylist
                </Link>
                <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold transition-colors">
                  Atelier
                </Link>
                <Link href="/account" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold transition-colors">
                  Account
                </Link>
              </nav>

              <div className="mt-auto pb-8">
                <p className="text-xs tracking-widest text-muted-foreground uppercase mb-4">
                  Customer Care
                </p>
                <div className="flex flex-col gap-2 text-sm">
                  <Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link>
                  <Link href="/shipping" className="hover:text-gold transition-colors">Shipping & Returns</Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
