import { CartProvider } from './context/CartContext'
import { CatalogSection } from './components/CatalogSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { OptionalPromoSection } from './components/OptionalPromoSection'
import { ReviewsSection } from './components/ReviewsSection'
import { SocialProofSection } from './components/SocialProofSection'
import { WhyUsSection } from './components/WhyUsSection'

function App() {
  return (
    <CartProvider>
      <div className="min-h-dvh overflow-x-hidden">
        <Header />
        <main>
          <Hero />
          <SocialProofSection />
          <CatalogSection />
          <OptionalPromoSection />
          <WhyUsSection />
          <ReviewsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
