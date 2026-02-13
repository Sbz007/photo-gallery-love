import HeroSection from "@/components/HeroSection";
import PhrasesSection from "@/components/PhrasesSection";
import MessageCard from "@/components/MessageCard";
import PhrasesCarousel from "@/components/PhrasesCarousel";
import PhotoGallery from "@/components/PhotoGallery";
import SpecialLetter from "@/components/SpecialLetter";
import MusicPlayer from "@/components/MusicPlayer";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <MusicPlayer />
      <HeroSection />
      <PhrasesSection />
      <MessageCard />
      <PhotoGallery />
      <PhrasesCarousel />
      <SpecialLetter />
      <Footer />
    </main>
  );
};

export default Index;
