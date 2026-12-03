import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import PickupSection from "@/components/PickupSection";
import AgeSection from "@/components/AgeSection";
import RankingNewSection from "@/components/RankingNewSection";
import AboutCta from "@/components/AboutCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-light-surface">
      <Header />
      <main className="flex-1">
        <Hero />
        <CategorySection />
        <PickupSection />
        <AgeSection />
        <RankingNewSection />
        <AboutCta />
      </main>
      <Footer />
    </div>
  );
}
