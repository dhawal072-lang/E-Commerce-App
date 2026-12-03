
import Header from '../components/layout/header/Header'
import HeroSection from '../features/home/HeroSection'
import BenefitsSection from '../features/home/BenefitsSection'
import CategorySection from '../features/categories/CategorySection'
import TrendingProducts from '../features/home/TrendingProducts'

function App() {
  return (
    <>
      <Header />

      <main>
        <HeroSection />
        <BenefitsSection />
        <CategorySection />
        <TrendingProducts />
      </main>
    </>
  )
}

export default App
