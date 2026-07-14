import BirthdayExperience from "@/components/experience/BirthdayExperience";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import Timeline from "@/components/Timeline";
import Gallery from "@/components/Gallery";
import Poem from "@/components/Poem";
import VideoMessage from "@/components/VideoMessage";
import NotesWall from "@/components/NotesWall";
import Footer from "@/components/Footer";

/**
 * Single-page birthday site. This stays a Server Component; every section
 * that needs state or animation declares "use client" itself.
 *
 * BirthdayExperience wraps everything: it owns the shared video player
 * (floating mini-player ↔ theater modes) and — on the birthday itself —
 * the welcome overlay whose tap unlocks autoplay.
 *
 * All content is edited in src/config.ts.
 */
export default function Home() {
  return (
    <BirthdayExperience>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Countdown />
        <Timeline />
        <Gallery />
        <Poem />
        <VideoMessage />
        <NotesWall />
        <Footer />
      </main>
    </BirthdayExperience>
  );
}
