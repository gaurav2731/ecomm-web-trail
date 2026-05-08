"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    title: "Outerwear",
    image: "/images/coat.png",
    link: "/shop?category=outerwear",
  },
  {
    title: "Leather Goods",
    image: "/images/bag.png",
    link: "/shop?category=bags",
  },
  {
    title: "Footwear",
    image: "/images/shoes.png",
    link: "/shop?category=shoes",
  },
];

export function FeaturedCategories() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Link href={category.link} className="block group relative aspect-[3/4] overflow-hidden bg-surface">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="text-2xl font-serif text-foreground tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {category.title}
                  </h3>
                  <div className="h-[1px] w-0 group-hover:w-12 bg-gold mt-4 transition-all duration-500 ease-out" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
