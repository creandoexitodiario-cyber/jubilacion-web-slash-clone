import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Simulator from './components/Simulator'
import Plans from './components/Plans'
import Community from './components/Community'
import Blog from './components/Blog'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Simulator />
        <Plans />
        <Community />
        <Blog />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
