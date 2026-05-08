"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Eye, ShoppingBag } from "lucide-react";

const products = [
  {
    id: "1",
    name: "The Cashmere Wrap Coat",
    price: "$2,450",
    image: "/images/coat.png",
  },
  {
    id: "2",
    name: "Obsidian Leather Tote",
    price: "$1,890",
    image: "/images/bag.png",
  },
  {
    id: "3",
    name: "Signature Loafer",
    price: "$950",
    image: "/images/shoes.png",
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-24 bg-surface/30">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-sm uppercase tracking-[0.2em] text-gold mb-4">Curated Selection</h2>
            <h3 className="text-4xl font-serif text-foreground">Featured Pieces</h3>
          </div>
          <Link href="/shop" className="hidden md:inline-block text-sm uppercase tracking-widest text-muted-foreground hover:text-gold transition-colors pb-1 border-b border-transparent hover:border-gold">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-surface">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                
                {/* Hover Actions */}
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
    </section>
  );
}
