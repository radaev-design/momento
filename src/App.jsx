import { CartProvider } from './context/CartContext.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import NewYearCountdown from './components/NewYearCountdown.jsx'
import Collection from './components/Collection.jsx'
import Bundles from './components/Bundles.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Reviews from './components/Reviews.jsx'
import Faq from './components/Faq.jsx'
import FinalCta from './components/FinalCta.jsx'
import Footer from './components/Footer.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import MobileCartBar from './components/MobileCartBar.jsx'
import FlyLayer from './components/FlyLayer.jsx'

export default function App() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <NewYearCountdown />
        <Collection />
        <Bundles />
        <HowItWorks />
        <Reviews />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileCartBar />
      <CartDrawer />
      <FlyLayer />
    </CartProvider>
  )
}
