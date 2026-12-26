import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Category from "@/components/Category";
import FeaturedMenu from "@/components/FeaturedMenu";
import RecipeSection from "@/components/RecipeSection";


export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};
export default function Home() {
  return (
    <main>
      <Hero />
      <Category />
      <FeaturedMenu />
      <RecipeSection />
    </main>
  );
}