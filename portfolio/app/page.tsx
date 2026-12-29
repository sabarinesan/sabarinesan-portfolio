import { AboutSnapshot } from "@/components/sections/AboutSnapshot";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { WritingList } from "@/components/sections/WritingList";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <AboutSnapshot />
      <CertificationsSection />
      <WritingList />
    </>
  );
}
