import Hero from "@/components/home/Hero";
import { ConcernGrid, Experience, FinalCta, Introduction, Process } from "@/components/home/Sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <Introduction />
      <Experience />
      <ConcernGrid />
      <Process />
      <FinalCta />
    </main>
  );
}
