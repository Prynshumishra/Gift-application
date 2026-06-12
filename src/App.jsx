import TopHeader from './components/TopHeader'
import MainNav from './components/MainNav'
import CategoryCircles from './components/CategoryCircles'
import HeroSection from './components/HeroSection'
import USPSection from './components/USPSection'
import PremiumGifts from './components/PremiumGifts'
import PromoBanners from './components/PromoBanners'
import TrendingItems from './components/TrendingItems'
import VideoSection from './components/VideoSection'
import PopularItems from './components/PopularItems'
import MegaSale from './components/MegaSale'
import FunFacts from './components/FunFacts'
import WeeklyDeals from './components/WeeklyDeals'
import AboutSection from './components/AboutSection'
import Gallery from './components/Gallery'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-white text-gray-800 antialiased">
      <TopHeader />
      <MainNav />
      <CategoryCircles />
      <HeroSection />
      <USPSection />
      <PremiumGifts />
      <PromoBanners />
      <TrendingItems />
      <VideoSection />
      <PopularItems />
      <MegaSale />
      <FunFacts />
      <WeeklyDeals />
      <AboutSection />
      <Gallery />
      <Footer />
    </div>
  )
}
