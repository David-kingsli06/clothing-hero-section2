import { HeroSection } from "./components/HeroSection";
import { LookbookSection } from "./components/LookbookSection";
import { CollectionSection } from "./components/CollectionSection";
import { AboutSection } from "./components/AboutSection";

export default function Home() {
  return (
    <main className="w-full overflow-x-clip bg-[#0b0d0a]">
      <HeroSection />
      <LookbookSection />
      <CollectionSection />
      <AboutSection />
    </main>
  );
}
