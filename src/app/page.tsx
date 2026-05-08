import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { AIStylistTeaser } from "@/components/home/AIStylistTeaser";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background flex flex-col">
        <Hero />
        <FeaturedCategories />
        <FeaturedProducts />
        <AIStylistTeaser />
      </main>
      <Footer />
    </>
  );
}
