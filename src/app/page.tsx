import Hero from "@/components/sections/Hero";
import TechStrip from "@/components/sections/TechStrip";
import Pillars from "@/components/sections/Pillars";
import Numbers from "@/components/sections/Numbers";
import Story from "@/components/sections/Story";
import Projects from "@/components/sections/Projects";
import Stack from "@/components/sections/Stack";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <TechStrip />
      <Pillars />
      <Numbers />
      <Story />
      <Projects />
      <Stack />
      <Contact />
    </main>
  );
}
