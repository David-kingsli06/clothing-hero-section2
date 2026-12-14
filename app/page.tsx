import { HeroSection } from "./components/HeroSection";
import { CollectionSection } from "./components/CollectionSection";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { FooterSection } from "./components/FooterSection";

export default function Home() {
  return (
    <main className="w-full overflow-x-clip bg-[#0b0d0a]">
      <HeroSection />
      <CollectionSection />
      <AboutSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
