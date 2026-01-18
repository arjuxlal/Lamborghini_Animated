
"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import LamborginiScrollCanvas from "@/components/LamborginiScrollCanvas";
import LamborghiniExperience from "@/components/LamborghiniExperience";
import { SpecsGrid, Features, Footer } from "@/components/Sections";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Create the master scroll handler for the 600vh sequence
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-lamborghini-black">
      <Navbar />

      {/* SCROLL SEQUENCE (Locked for 600vh) */}
      <section ref={containerRef} className="h-[600vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <LamborginiScrollCanvas
            scrollYProgress={scrollYProgress}
            imageFolderPath="/images/lamborghini_frames"
          />
          <LamborghiniExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* REST OF SITE (Scrolls naturally after sequence) */}
      <div className="relative z-20 bg-lamborghini-black shadow-[0_-20px_50px_rgba(0,0,0,0.8)]">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}
