import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import PopularDestinations from "@/components/home/PopularDestinations";
import FeaturesSection from "@/components/home/FeaturesSection";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>GlobeTrotter - Personalized Travel Planning Made Easy</title>
        <meta name="description" content="Create personalized multi-city itineraries, track your budget, and share your adventures. GlobeTrotter makes travel planning as exciting as the trip itself." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <PopularDestinations />
          <FeaturesSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
