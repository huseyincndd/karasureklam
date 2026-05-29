import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { SectorGrid } from "@/components/SectorGrid";
import { GlobalPresence } from "@/components/GlobalPresence";
import { Sustainability } from "@/components/Sustainability";
import { NewsFeed } from "@/components/NewsFeed";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <SectorGrid />
        <GlobalPresence />
        <Sustainability />
        <NewsFeed />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
