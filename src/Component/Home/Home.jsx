import HeroSection from "./HeroSection"
import CuratedCategories from "./CuratedCategories"
import TrendingNow from "./TrendingNow"
import Review from "./Review"
import "./Home.css"
import AIBenfit from "./AIBenfit"

const Home = () => {
  return (
    <div className="home">
      <HeroSection/>
      <CuratedCategories/>
      <TrendingNow/>
      <AIBenfit/>
      <Review/>
    </div>
  )
}

export default Home