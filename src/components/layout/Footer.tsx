"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <Link href="/" className="flex flex-col items-start mb-8">
              <span className="font-serif text-3xl tracking-[0.2em] text-foreground">
                VELORÉ
              </span>
              <span className="text-[10px] tracking-widest uppercase text-gold mt-1">
                Engineered Elegance
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed mb-8">
              Redefining modern luxury through algorithmic precision and uncompromising craftsmanship.
            </p>
            <form className="flex border-b border-muted-foreground/30 focus-within:border-gold transition-colors pb-2 max-w-sm">
              <input 
                type="email" 
                placeholder="Subscribe to the Atelier" 
                className="bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground w-full"
              />
              <button type="submit" className="text-gold hover:text-foreground transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase text-foreground mb-6">Explore</h4>
            <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
              <li><Link href="/shop" className="hover:text-gold transition-colors">Collection</Link></li>
              <li><Link href="/stylist" className="hover:text-gold transition-colors">AI Stylist</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">The Brand</Link></li>
              <li><Link href="/stores" className="hover:text-gold transition-colors">Boutiques</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase text-foreground mb-6">Assistance</h4>
            <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
              <li><Link href="/contact" className="hover:text-gold transition-colors">Client Services</Link></li>
              <li><Link href="/shipping" className="hover:text-gold transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/care" className="hover:text-gold transition-colors">Product Care</Link></li>
              <li><Link href="/faq" className="hover:text-gold transition-colors">FAQ</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} VELORÉ. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
