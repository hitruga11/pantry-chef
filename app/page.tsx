import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";

const HomePage = () => (
  <>
    <Navbar />
    <main className="min-h-screen bg-[var(--background)] pt-16">
      <HeroSection />
    </main>
  </>
);

export default HomePage;
