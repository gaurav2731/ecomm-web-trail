"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Filter, ChevronDown, Eye, ShoppingBag } from "lucide-react";
import { useState } from "react";

const allProducts = [
  { id: "1", name: "The Cashmere Wrap Coat", price: "$2,450", category: "Outerwear", image: "/images/coat.png" },
  { id: "2", name: "Obsidian Leather Tote", price: "$1,890", category: "Bags", image: "/images/bag.png" },
  { id: "3", name: "Signature Loafer", price: "$950", category: "Shoes", image: "/images/shoes.png" },
  { id: "4", name: "Silk Blend Blazer", price: "$1,250", category: "Outerwear", image: "/images/coat.png" },
  { id: "5", name: "Structured Mini Bag", price: "$1,450", category: "Bags", image: "/images/bag.png" },
  { id: "6", name: "Leather Chelsea Boot", price: "$1,100", category: "Shoes", image: "/images/shoes.png" },
];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? allProducts 
    : allProducts.filter(p => p.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background pt-32 pb-24">
        <div className="container mx-auto px-6">
          
          {/* Header */}
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-serif text-foreground mb-4"
            >
              The Collection
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground tracking-widest uppercase text-xs"
            >
              Fall / Winter 
            </motion.p>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-border pb-6">
            <div className="flex gap-8 overflow-x-auto w-full md:w-auto pb-4 md:pb-0 no-scrollbar">
              {["All", "Outerwear", "Bags", "Shoes"].map((cat) => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-sm tracking-widest uppercase whitespace-nowrap transition-colors ${
                    activeCategory === cat ? "text-gold border-b border-gold pb-1" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button className="hidden md:flex items-center gap-2 text-sm tracking-widest uppercase text-foreground hover:text-gold transition-colors">
              <Filter className="w-4 h-4" />
              Filter & Sort
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-surface">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <button className="w-12 h-12 rounded-full bg-background/90 text-foreground flex items-center justify-center hover:bg-gold hover:text-background transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300">
                      <Eye className="w-5 h-5" />
                    </button>
                    <button className="w-12 h-12 rounded-full bg-background/90 text-foreground flex items-center justify-center hover:bg-gold hover:text-background transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-serif text-foreground mb-2 group-hover:text-gold transition-colors">{product.name}</h4>
                    <p className="text-muted-foreground text-sm tracking-wider">{product.price}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
