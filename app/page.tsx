import { candidate } from "@/config/candidate";
import Navigation from "@/components/layout/Navigation/Navigation";
import Footer from "@/components/layout/Footer/Footer";
import HeroSection from "@/components/sections/HeroSection/HeroSection";
import BiographySection from "@/components/sections/BiographySection/BiographySection";
import StorytellingSection from "@/components/sections/StorytellingSection/StorytellingSection";
import ProposalsSection from "@/components/sections/ProposalsSection/ProposalsSection";
import TeamSection from "@/components/sections/TeamSection/TeamSection";
import ContactSection from "@/components/sections/ContactSection/ContactSection";
import ShareSection from "@/components/sections/ShareSection/ShareSection";

export default function HomePage() {
  return (
    <main>
      <Navigation candidate={candidate} />
      <HeroSection candidate={candidate} />
      <BiographySection candidate={candidate} />
      <StorytellingSection candidate={candidate} />
      <ProposalsSection candidate={candidate} />
      <TeamSection candidate={candidate} />
      <ContactSection candidate={candidate} />
      <ShareSection candidate={candidate} />
      <Footer candidate={candidate} />
    </main>
  );
}
