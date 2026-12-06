import { MotionConfig } from 'motion/react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import AboutSec from './Components/AboutSec'
import SkillSection from './Components/SkillSection'
import PortfolioSec from './Components/PortfolioSec'
import Expert from './Components/Expert'
import Contact from './Components/Contact'
import Footer from './Components/Footer'
import ScrollProgress from './Components/ScrollProgress'

const App = () => {
  return (
    // reducedMotion="user" turns animations off for visitors who ask their OS for less motion
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Navbar />
      {/* pt-16 keeps content from hiding under the fixed navbar */}
      <main className="pt-16">
        <Hero />
        <SkillSection />
        <PortfolioSec />
        <AboutSec />
        <Expert />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
