
import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import summerBanner from '../../assets/images/hero-feshion-banner.png'
import winterBanner from '../../assets/images/hero-feshion-banner-2.png'
import trendingBanner from '../../assets/images/hero-feshion-banner-3.png'

import './HeroSection.css'

const slides = [
  {
    id: 1,
    theme: 'summer',
    image: summerBanner,
    eyebrow: 'THE SUMMER EDIT',
    title: 'Summer Fashion Edit',
    description:
      'Breezy styles, bold looks, and everyday comfort — all in one collection.',
    offer: '60% OFF',
    offerLabel: 'SUMMER SPECIAL',
    button: 'Shop Summer',
    link: '/products',
    secondaryButton: 'Explore Collection',
    secondaryLink: '/collections/summer',
  },
  {
    id: 2,
    theme: 'winter',
    image: winterBanner,
    eyebrow: 'THE WINTER EDIT',
    title: 'Winter Style Essentials',
    description:
      'Discover cozy layers, timeless jackets and effortless winter fashion.',
    offer: '50% OFF',
    offerLabel: 'WINTER SPECIAL',
    button: 'Shop Winter',
    link: '/collections/winter',
    secondaryButton: 'Explore Looks',
    secondaryLink: '/collections/winter',
  },
  {
    id: 3,
    theme: 'trending',
    image: trendingBanner,
    eyebrow: 'TRENDING NOW',
    title: 'Trending Styles',
    description:
      "Discover the season's most-loved looks — modern, versatile and always in style.",
    offer: '40% OFF',
    offerLabel: 'TRENDING DEAL',
    button: 'Shop Trending',
    link: '/collections/trending',
    secondaryButton: 'Explore Looks',
    secondaryLink: '/collections/trending',
  },
]

function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const currentSlide = slides[activeSlide]

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length)
  }

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + slides.length) % slides.length,
    )
  }

  useEffect(() => {
    if (isPaused) return

    const interval = window.setInterval(() => {
        setActiveSlide((current) => (current + 1) % slides.length)
        }, 6000)

    return () => window.clearInterval(interval)
  }, [isPaused])

  return (
    <section
      className={`hero-section hero-theme-${currentSlide.theme}`}
      aria-label="Featured fashion collections"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero-image-layer" key={`image-${currentSlide.id}`}>
        <img
          src={currentSlide.image}
          alt={`${currentSlide.title} fashion campaign`}
          className="hero-image"
        />
      </div>

      <div className="hero-content" key={`content-${currentSlide.id}`}>
        <span className="hero-eyebrow">{currentSlide.eyebrow}</span>

        <h1>{currentSlide.title}</h1>

        <p>{currentSlide.description}</p>

        <div className="hero-buttons">
          <a href={currentSlide.link} className="hero-primary-button">
            {currentSlide.button}
            <ArrowRight size={18} />
          </a>

          <a
            href={currentSlide.secondaryLink}
            className="hero-secondary-button"
          >
            {currentSlide.secondaryButton}
          </a>
        </div>
      </div>

      <div className="hero-offer" key={`offer-${currentSlide.id}`}>
        <span className="hero-offer-label">{currentSlide.offerLabel}</span>
        <strong>{currentSlide.offer}</strong>
      </div>

      <button
        type="button"
        className="hero-arrow hero-arrow-left"
        onClick={previousSlide}
        aria-label="Previous banner"
      >
        <ArrowLeft size={20} />
      </button>

      <button
        type="button"
        className="hero-arrow hero-arrow-right"
        onClick={nextSlide}
        aria-label="Next banner"
      >
        <ArrowRight size={20} />
      </button>

      <div className="hero-dots" aria-label="Choose banner">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={`hero-dot ${activeSlide === index ? 'active' : ''}`}
            onClick={() => setActiveSlide(index)}
            aria-label={`Show ${slide.title}`}
            aria-current={activeSlide === index ? 'true' : undefined}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroSection
