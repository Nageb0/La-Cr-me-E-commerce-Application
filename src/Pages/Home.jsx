import BannerSection from "../components/BannerSection/BannerSection";
import CollectionSectionUi from "../components/CollectionSection/CollectionSectionUi";
import HeroSection from "../components/HeroSection/HeroSection";
import ServicesSection from "../components/servicesSection/ServicesSection";
import SpecialOrderSection from "../components/SpecialOrder/SpecialOrderSection";
import SwiperBs from "../components/BestSellerSection/SwiperBs"
import ReviewsSection from "../components/ReviewsSection/ReviewsSection";


export default function Home() {
  return (
    <div>
      <HeroSection />
      <CollectionSectionUi />
      <SwiperBs />
      <SpecialOrderSection />
      <BannerSection />
      <ServicesSection />
      <ReviewsSection />
    </div>
  );
}
