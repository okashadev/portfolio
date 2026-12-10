import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { About } from "@/components/sections/About";
import { Stack } from "@/components/sections/Stack";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { Marquee } from "@/components/ui/Marquee";
import { marquee } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={marquee} />
      <Work />
      <About />
      <Stack />
      <Experience />
      <Contact />
    </>
  );
}
