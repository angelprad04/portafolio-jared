import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Carousel from './components/Carousel'
import Work from './components/Work'
import SocialShowcase from './components/SocialShowcase'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Carousel />
        <Work />
        <SocialShowcase />
      </main>
      <Footer />
    </>
  )
}
