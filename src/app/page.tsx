import { Cursor } from "@/components/ui/Cursor";
import { ScrollSnapper } from "@/components/ui/ScrollSnapper";
import { QuantumScene } from "@/components/three/QuantumScene";
import { Nav } from "@/components/layout/Nav";
import { EntrySection } from "@/components/sections/EntrySection";
import { AboutSection } from "@/components/sections/AboutSection";
import { DomainsSection } from "@/components/sections/DomainsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { TransmissionSection } from "@/components/sections/TransmissionSection";

export default function Home() {
  return (
    <>
      <Cursor />
      <ScrollSnapper />
      <QuantumScene />
      <Nav />
      <main>
        <EntrySection />
        <AboutSection />
        <DomainsSection />
        <ProjectsSection />
        <ResearchSection />
        <EducationSection />
        <TransmissionSection />
      </main>
    </>
  );
}
