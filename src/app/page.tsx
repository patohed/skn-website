import Hero from "@/components/sections/hero";
import FeaturedProjects from "@/components/featured-projects";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturedProjects />
    </main>
  );
}
